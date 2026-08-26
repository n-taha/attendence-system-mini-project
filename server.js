const express = require("express");
const app = express();
const connectDb = require("./db");
const routes = require('./routes/index')

const authenticate = require('./middleware/authenticate')
app.use(express.json());
const dns = require("dns");
dns.setServers(["1.1.1.1"]);
app.use(routes)

app.use((err, req, res, next) => {
  console.log(err);
  const message = err.message ? err.message : 'Server Error Ocurred';
  const status = err.status ? err.status : 500;
  return res.status(status).json({message})
})

app.get('/private', authenticate, (req, res, next) => {

  return res.status(200).json({
    message: "I am private route",
  });
})

app.get("/public", (req, res, next) => {
  res.status(200).json({
    message: "I am public route",
  });
});


connectDb(
  "mongodb+srv://mubtasimtaha_db_user:CDJjUvRSO08JLO0h@mongodb.xka4umf.mongodb.net/attendence-db",
)
  .then(() => {
    console.log("Database Connected");

    app.listen(4000, () => {
      console.log("I am listeing on port 4000");
    });
  })
  .catch((e) => {
    console.log(e);
  });
