import 'dotenv/config'
import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";
mongoose.Promise = global.Promise;
mongoose
  .connect(config.mongoUri, {
    //useNewUrlParser: true,
    //useCreateIndex: true,
    //useUnifiedTopology: true
  })
  .then(() => {
    console.log("Connected to the database!");
  }).catch((err) => {
  console.error("Database connection failed: ", err.message);
});
mongoose.connection.on("error", () => {
  throw new Error(`unable to connect to database`);
});
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Student Management System." });
});
app.listen(config.port, (err) => {
  if (err) {
    console.log(err);
  }
  console.info("Server started on port %s.", config.port);
});
