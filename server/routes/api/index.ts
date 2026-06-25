import { defineHandler } from "nitro";

export default defineHandler(async (event) => {
  const json = await event.req.json();

  return json;
});
