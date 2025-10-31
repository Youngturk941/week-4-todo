require("dotenv").config();
const express = require("express");
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors('*'));

let todos = [
    {id: 1, task: 'Do your assignment', completed: false},
    {id: 2, task: 'Submit your week 4 assignment', completed: false},
    {id: 3, task: 'Go through what you are taught', completed: false},
]

app.get("/", (req, res)=> res.status(200).json(todo));




app.post('/todos', (req, res) => {
    const {task} = req.body;
    if(!task) return res.status(400).json({error:'Task required'})
        const newTodo={id: todods.length+1, task, completed: false};
    todos.push(newTodo);
    res.status(201).json(newTodo);
})

app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find((t) => t.id === id);
    if(!todo) return res.status(404).json({error: 'Not found'});
    res.status(200).json(todo);
});

app.patch('/todos/:id', (req, res) => {
    const id= parseInt(req.params.id);
    const todo=todos.find((t) => t.find ===id);
    if(!todo) return res.status(404).json({error: 'Not found'});
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id= parseInt(req.paramsms.id);
    const lenBefore=todos.length;
    todos=todos.filter((t) => t.id !==id);
    if(!todos.length===lenBefore)
        return res.status(404).json({error: 'Not found'});
    res.status(204).send();
});



const PORT = process.env.PORT;

app.listen(PORT, () => { 
    console.log(`API is live on ${PORT}`);
});