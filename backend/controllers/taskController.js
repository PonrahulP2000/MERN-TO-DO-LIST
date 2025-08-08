const Task = require("../models/Task");

//create Task
exports.createTask = async (req, res) => {
    try {
        const task = new Task(req.body);
        await task.save();

        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

//GET ALL TASK
exports.getTask = async (req, res) => {
    try {
        const { status } = req.query;   //filter by status if provided
        let query = {};

        if (status) query.status = status;
        const tasks = await Task.find(query);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

//UPDATE TASK
exports.updateTask = async (req, res) => {
    try {
        const updatetask = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true
        })
        res.status(201).json(updatetask);
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

//DELETE TASK
exports.deleteTask = async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.status(201).json({
            message: "Task deleted!"
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}