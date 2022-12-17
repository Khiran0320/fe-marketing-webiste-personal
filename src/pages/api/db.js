import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { unmarshall } from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({
  credentials: {
    accessKeyId: process.env.ACCESS_KEY,
    secretAccessKey: process.env.SECRET_KEY,
  },
  region: process.env.REGION,
});

export default async function handler(req, res) {
  let { Items } = await client.send(new ScanCommand({ TableName: process.env.TABLE_NAME }));
  // convert dynamo obj to js obj
  Items = Items.map((item) => unmarshall(item));
  return res.status(200).json(Items);
}
