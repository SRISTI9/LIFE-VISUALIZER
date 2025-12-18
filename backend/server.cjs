const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", (req, res) => {
  const text = (req.body.text || "").toLowerCase();

  let mood = "calm";

  if (text.includes("happy") || text.includes("joy")) mood = "happy";
  else if (text.includes("sad") || text.includes("lonely")) mood = "sad";
  else if (text.includes("angry") || text.includes("intense")) mood = "intense";
  else if (text.includes("dream") || text.includes("sleep")) mood = "dreamy";

  res.json({ mood });
});

app.listen(5000, () => {
  console.log("✅ LOCAL SERVER RUNNING ON PORT 5000");
});
