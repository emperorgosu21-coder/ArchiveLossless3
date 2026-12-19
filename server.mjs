
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "Archive Lossless 3.0",
    status: "online",
    version: "3.0.0"
  });
});

app.get("/health", (req, res) => {
  res.json({
    service: "Archive Lossless 3",
    status: "online"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Archive Lossless 3 running on port ${PORT}`);
});
