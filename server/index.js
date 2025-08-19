const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const TodoModal = require("./Models/Todo");
const { Result } = require("postcss");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/test");

app.get("/get", (req, res) => {
  TodoModal.find()
    .then((result) => res.json(result))
    .catch((err) => {
      console.error("MongoDB find error:", err);
      res.status(500).json({ error: err.message || err });
    });
});

app.put("/update/:id", (req, res) => {
  const { id } = req.params;
  //   console.log("/update/:id called, id:", id);
  TodoModal.findByIdAndUpdate({ _id: id }, { done: true })
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
});

app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  //   console.log(id);
  TodoModal.findByIdAndDelete({ _id: id })
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
});

app.post("/add", (req, res) => {
  console.log("/add called, body:", req.body);
  const task = req.body.task;
  TodoModal.create({ task: task })
    .then((result) => {
      console.log("MongoDB insert result:", result);
      res.json(result);
    })
    .catch((err) => {
      console.error("MongoDB insert error:", err);
      res.json(err);
    });
});

app.listen(3001, () => {
  console.log("server is Running peace");
});
