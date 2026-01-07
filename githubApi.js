const https = require("https");

function fetchUserEvents(username) {
  return new Promise((resolve, reject) => {
    const url = "https://api.github.com/users/" + username + "/events";

    https.get(
      url,
      {
        headers: {
          "User-Agent": "node"
        }
      },
      (response) => {
        let rawData = "";

        response.on("data", (chunk) => {
          rawData += chunk.toString();
        });

        response.on("end", () => {
          if (response.statusCode !== 200) {
            reject(
              new Error(
                "GitHub API returned status " + response.statusCode
              )
            );
            return;
          }

          try {
            const events = JSON.parse(rawData);
            resolve(events);
          } catch (err) {
            reject(err);
          }
        });
      }
    ).on("error", (err) => {
      reject(err);
    });
  });
}

module.exports = { fetchUserEvents };
