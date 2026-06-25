import { defineHandler } from "nitro";

export default defineHandler(async (event) => {
  console.log(event.req);
  const json = await event.req.json();
  console.log(JSON.stringify(json, null, 2));

  return json;
});
