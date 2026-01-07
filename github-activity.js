#!/usr/bin/env node
const https = require("https");
const { fetchUserEvents } = require("./githubApi");
const {formatEvent}=require("./githubApiHelper")

// ----------------------
// 1. Read input
// ----------------------
const username = process.argv[2];

if (!username) {
  console.log("❌ Please provide a GitHub username");
  console.log("Usage: node github-activity.js <username>");
  process.exit(1);
}

// ----------------------
// 2. Build URL
// ----------------------
const url = "https://api.github.com/users/" + username + "/events";


// ----------------------
// 3. Make HTTP request
// ----------------------
async function main() {
  try {
    const events = await fetchUserEvents(username);

    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      const line = formatEvent(event);

      if (line) {
        console.log(line);
      }
    }
  } catch (err) {
    console.log("❌ Failed to fetch activity:", err.message);
  }
}

main();


