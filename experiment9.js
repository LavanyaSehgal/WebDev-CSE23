const express = require('express');
const {MongoClient} = require('mongodb');

const app = express();
app.use(express.json());

const client = new MongoClient('mongodb://localhost:27017');

async function start() {
  await client.connect();

  const db = client.db('studentDB');
  const students = db.collection('students');

  app.post('/students', async (req,res) => {
    await students.insertOne(req.body);
    res.send("Student Added");
  });

  app.get('/students', async (req,res) => {
    res.json(await students.find().toArray());
  });

  app.put('/students/:id', async (req,res) => {
    const {ObjectId} = require('mongodb');
    await students.updateOne(
      {_id:new ObjectId(req.params.id)},
      {$set:req.body}
    );
    res.send("Student Updated");
  });

  app.delete('/students/:id', async (req,res) => {
    const {ObjectId} = require('mongodb');
    await students.deleteOne({_id:new ObjectId(req.params.id)});
    res.send("Student Deleted");
  });

  app.listen(3000, () => console.log("Server started"));
}

start();