import express from "express";
import Task from "../models/Task.js";
const router = express.Router();

router.get("/",async (req,res) => {
  try {
    const priorityOrder = {high : 1 , medium : 2 , low : 3};
    const tasks = await Task.find()

    const sorted = tasks.sort((a,b) => {
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })

    res.status(200).json({message : "success" , data : sorted})
  } catch (error) {
    res.status(500).json({message : "error" , error})
  }
})


router.post("/",async (req,res) => {
  try {
    const task = await Task.create(req.body);
    res.status(200).json({message : "success" , data : task})
  } catch (error) {
    res.status(500).json({message : "error" , error})
  }
})

router.patch ("/:id/complete",async ( req,res) =>{ 
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {completed : true},
      {new : true}
    )
    if(!task ) {
      res.status(404).json({message : "task not found"})
    }
    res.status(200).json({message : "success" , data : task})
  } catch (error) {
    res.status(500).json({message : "error" , error})
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
