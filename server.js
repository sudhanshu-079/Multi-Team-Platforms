const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.get("/employees", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Sudhanshu"
    }
  ]);
});

app.get("/teams", (req, res) => {
  res.json([
    {
      id: 1,
      team_name: "AI Team"
    }
  ]);
});

app.get("/reports", (req, res) => {
  res.json([
    {
      id: 1,
      file_name: "report.pdf",
      status: "pending"
    }
  ]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});