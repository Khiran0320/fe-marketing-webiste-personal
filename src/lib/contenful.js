import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
});

const previewClient = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN,
  host: process.env.CONTENTFUL_PREVIEW_HOST,
});

const getClient = (preview) => (preview ? previewClient : client);

export async function fetchContent(params) {
  const content = await Promise.all(
    params.components.map(async (type) => {
      return {
        data: await getClient().getEntries({ content_type: type }),
        type,
      };
    })
  );

  return content || null;
}

export async function fetchEntry(params) {
  return await getClient().getEntry(params, { locale: "en-US" });
}
