const connect = require("./connect");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
res.send("hello");
})

app.get("/users", async (req, res) => {
  try {
    const db = connect.getDb(); // <-- get the database reference
    // const users = await db.collection("users").find({}).toArray();
    const users = await db.collection("users").find({}).toArray(); 
    res.json(users);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


app.listen(PORT, () => {
  connect.connectToServer();
  console.log(`Server is running on port ${PORT}`);
});
