const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/tasks", require("./routes/taskRoutes"));



app.get("/", (req, res) => {
    res.send("ToDo App Server Running");
});

app.listen(PORT, () => {
    console.log("Server running on port ",PORT);
});
