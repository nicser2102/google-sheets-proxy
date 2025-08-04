
const express = require("express");
const bodyParser = require("body-parser");
const { google } = require("googleapis");

const app = express();
const port = process.env.PORT || 3000;

const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
const spreadsheetId = "1nWDIP2haQlecQzeteMvkhWvQHBZeXSYCeiTUvUbIHhc";

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).send("");
  next();
});

app.post("/submit", async (req, res) => {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const row = Object.values(req.body);
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Foglio1!A1",
      valueInputOption: "RAW",
      requestBody: {
        values: [row],
      },
    });

    res.json({ result: "success" });
  } catch (error) {
    console.error("Errore:", error.message);
    res.status(500).json({ result: "error", message: error.message });
  }
});

app.listen(port, () => {
  console.log(`✅ Proxy attivo su http://localhost:${port}`);
});
