// Runs hourly plus 1 minute on every day-of-week from Monday through Friday.
// Since on weekends there is no data to sync from FTSE.
import { v4 as uuidv4 } from "uuid";
const SftpClient = require("ssh2-sftp-client");
const CSV = require("csvtojson");
const AWS = require("aws-sdk");

function formatDate(date) {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are zero-based
  const year = date.getFullYear().toString();
  return `${day}/${month}/${year}`;
}

export default async function handler(req, res) {
  try {
    // setup dynamodb connection
    AWS.config.update({
      accessKeyId: process.env.ACCESS_KEY,
      secretAccessKey: process.env.SECRET_KEY,
      region: process.env.REGION,
    });
    const dynamoDB = new AWS.DynamoDB.DocumentClient();

    // setup sftp connection
    const sftp = new SftpClient();
    await sftp.connect({
      host: "data.ftse.com",
      port: "22",
      username: process.env.FTSE_USER,
      password: process.env.FTSE_PASS,
    });

    // list remote files
    const indexes = [];
    const files = await sftp.list("/data/FTSE_DA_Single_Asset/Cardano");
    const sortedFiles = files.sort((a, b) => b.modifyTime - a.modifyTime);

    // grab date
    let date;
    const data = await sftp.get(`/data/FTSE_DA_Single_Asset/Cardano/${sortedFiles[0].name}`);
    const json = await CSV().fromString(data.toString());

    // Regular expression to find the date pattern (dd/mm/yyyy)
    const datePattern = /(\d{2})\/(\d{2})\/(\d{4})/;

    // Extract the date components from the string using match() method
    const match = Object.keys(json[0])[0].match(datePattern);

    if (match) {
      date = `${match[1]}/${match[2]}/${match[3]}`;
    } else {
      throw new Error("Date not found in the string.");
    }

    // go through files in parallel
    await Promise.all(
      sortedFiles.map(async (file) => {
        if (file.name.includes("history")) {
          return;
        } else {
          const data = await sftp.get(`/data/FTSE_DA_Single_Asset/Cardano/${file.name}`);
          const json = await CSV().fromString(data.toString());

          // convert to record date and time to much table format
          const dateString = `${date} ${json[2].field3}`;
          const [day, month, year, hours, minutes, seconds] = dateString.match(/\d+/g);
          const dateObject = new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));
          const timestampInSeconds = Math.floor(dateObject.getTime() / 1000);

          // check first if the record already exists
          const params = {
            TableName: "FineqiaEtpIntegrations",
            IndexName: "EtpIntegrationsFile-RecordDateTime-index",
            KeyConditionExpression: "#EtpIntegrationsFile = :EtpIntegrationsFile and #RecordDateTime = :RecordDateTime",
            ExpressionAttributeNames: {
              "#EtpIntegrationsFile": "EtpIntegrationsFile",
              "#RecordDateTime": "RecordDateTime"
            },
            ExpressionAttributeValues: {
              ":EtpIntegrationsFile": file.name,
              ":RecordDateTime": timestampInSeconds
            }
          };

          const result = await dynamoDB.query(params).promise();

          // if the record does not exist, add it to the array
          if (result.Items.length === 0) {
            indexes.push({
              EtpIntegrationsId: uuidv4(),
              EtpIntegrationsName: 'Cardano',
              EtpIntegrationsFile: file.name,
              RecordDateTime: timestampInSeconds,
              EtpIntegrationsData: JSON.stringify({
                "Index Code": "FADAUSD",
                "Index Name": json[2].field2,
                "Settlement Date (UTC)": date,
                "Settlement Time (UTC)": json[2].field3,
                "Settlement Price": json[2].field4
              })
            });
          }
        }
      })
    );

    // Upload the data to DynamoDB
    const tableName = "FineqiaEtpIntegrations";
    const putRequests = indexes.map((item) => ({
      PutRequest: {
        Item: item
      },
    }));

    const params = {
      RequestItems: {
        [tableName]: putRequests,
      },
    };

    // Batch write to DynamoDB only if there are items to write
    if (putRequests.length > 0) {
      await dynamoDB.batchWrite(params).promise();
      res.status(200).json({ message: "Data uploaded successfully." });
    } else {
      res.status(200).json({ message: "No new items found. Skipping data upload." });
    }

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: error.message });
  }
}
