import client from "./contentful";

export async function getDetails() {
  const response = await client.getEntries({
    content_type: "userDetails",
  });
  return response.items;
}
