import "dotenv/config";
import "./db";
import "./models/Video";
import "./models/User";
import "./models/Comment";
import app from "./server";

const PORT = 4000;

app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server listening on http://localhost:${PORT}`)
);
