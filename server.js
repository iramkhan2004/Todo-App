const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
    user: "postgres",
    password: "postgres",
    host: "localhost",
    port: 5432,
    database: "todoapp"
});

// GET all tasks
app.get("/tasks", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM tasks ORDER BY id ASC");
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// POST task
app.post("/tasks", async (req, res) => {
    try {
        const { text } = req.body;

        const result = await pool.query(
            "INSERT INTO tasks (text) VALUES ($1) RETURNING *",
            [text]
        );

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// DELETE task
app.delete("/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query("DELETE FROM tasks WHERE id = $1", [id]);

        res.send("Deleted");
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// UPDATE (EDIT task)
app.put("/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { text } = req.body;

        const result = await pool.query(
            "UPDATE tasks SET text = $1 WHERE id = $2 RETURNING *",
            [text, id]
        );

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

app.listen(5000, () => {
    console.log("Server Running on port 5000");
});