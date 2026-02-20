require('dotenv').config();

const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

async function test() {
  try {
    console.log("Testing Notion connection...");

    const response = await notion.users.me();

    console.log("SUCCESS ✅");
    console.log(response);
  } catch (error) {
    console.error("ERROR ❌");
    console.error(error);
  }
}

test();
