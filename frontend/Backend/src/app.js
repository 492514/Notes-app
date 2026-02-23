require('dotenv').config();
const express = require('express');
const noteModel = require('./model/nodemodels');
// const noteModel = require('./model/nodemodels')
const cors = require('cors');
const app = express();
const path = require('path')
app.use(express.json());
app.use(cors())
app.use(express.static("./public"))

app.post("/api/notes", async(req,res) =>{
    const {title,discription} = req.body;

 const notes =await noteModel.create({
        title,discription
    })

    res.send(200).json({
        messege:"note create successfuly",
        notes
    })
})

app.get("/api/notes",async (req,res) =>{
  const note =await noteModel.find()

  res.status(200).json({
    messege:"note aa gya",
    note
  })
})

app.delete("/api/notes/:id", async(req,res) =>{
    const id = req.params.id;
  const note = await  noteModel.findByIdAndDelete(id)

    res.status(200).json({
        messege:"Note Deleted",
        note
    })
})

app.patch("/api/notes/:id", async(req,res) =>{
    const id = req.params.id;
    const {title,discription} = req.body;
    const note = await noteModel.findByIdAndUpdate(id,{title,discription})

    res.status(200).json({
        messege: "Update ho gya",
        note
    })
})

app.use('*name',(req,res) =>{
    res.sendFile(path.join(__dirname,'..','/public/assets/index.html'))
})


module.exports = app