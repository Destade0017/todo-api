const express = require("express")
const app = express()
const PORT = 3000

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

app.use(express.static('public'));

let todos = [
    {
        id: 1,
        text: 'Learn Express.js', 
        completed: false
    },
    { 
        id: 2, 
        text: 'Build a todo API', 
        completed: false 
    }
]

app.get("/", (req, res) => {
    res.json(
        {
            message: 'Welocome to API'
        }
    )
});

app.get("/todos", (req, res) => {
    res.json(todos) 
})
app.post("/todos", (req, res) => {
    if (!req.body.text || req.body.text.trim() === '') {
        return res.status(400).json({ 
            error: 'Text is required and cannot be empty' 
        });
    }
    
    const newTodo = {
        id: todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1,
        text: req.body.text.trim(),
        completed: false
    };
    
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.get("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id == id);

    if (!todo) {
        return res.status(404).json({message: 'Todo not found'})
    }

    res.json(todo)
})

app.post("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    if (req.body.text !== undefined) {
        todo.text = req.body.text;
    }
    if(req.body.completed !== undefined) {
        todo.completed = req.body.completed;
    }

    res.json(todo);
})

app.delete("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    
    if (todoIndex === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    const deletedTodo = todos.splice(todoIndex, 1)[0];
    res.json({message: 'Todo deleted sucessfully', todo: deletedTodo });
});

app.listen(PORT, () =>{
    console.log(`Server is running on ${PORT}`)
})
