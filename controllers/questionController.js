const pool = require("../config/db");

// Allowed table names
const tables = {
    python: "python_questions",
    sql: "sql_questions",
    react: "react_questions",
    node: "node_questions",
    django: "django_questions"
};

// Get table name
const getTable = (technology) => {
    return tables[technology.toLowerCase()];
};

// CREATE QUESTION
exports.createQuestion = async (req, res) => {
    try {
        const table = getTable(req.params.technology);

        if (!table) {
            return res.status(400).json({
                message: "Invalid technology"
            });
        }

        const { question, answer, difficulty, topic } = req.body;

        if (!question) {
            return res.status(400).json({
                message: "Question is required"
            });
        }

        const result = await pool.query(
            `INSERT INTO ${table}
            (question, answer, difficulty, topic)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [question, answer || null, difficulty || null, topic || null]
        );

        res.status(201).json({
            message: "Question added successfully",
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// GET ALL QUESTIONS
exports.getQuestions = async (req, res) => {
    try {
        const table = getTable(req.params.technology);

        if (!table) {
            return res.status(400).json({
                message: "Invalid technology"
            });
        }

        const result = await pool.query(
            `SELECT * FROM ${table} ORDER BY id ASC`
        );

        res.status(200).json({
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// GET QUESTION BY ID
exports.getQuestionById = async (req, res) => {
    try {
        const table = getTable(req.params.technology);

        if (!table) {
            return res.status(400).json({
                message: "Invalid technology"
            });
        }

        const result = await pool.query(
            `SELECT * FROM ${table} WHERE id = $1`,
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        res.status(200).json({
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// UPDATE QUESTION
exports.updateQuestion = async (req, res) => {
    try {
        const table = getTable(req.params.technology);

        if (!table) {
            return res.status(400).json({
                message: "Invalid technology"
            });
        }

        const allowedFields = [
            "question",
            "answer",
            "difficulty",
            "topic"
        ];

        const fields = Object.keys(req.body).filter(
            key => allowedFields.includes(key)
        );

        if (fields.length === 0) {
            return res.status(400).json({
                message: "Provide at least one valid field"
            });
        }

        const values = fields.map(key => req.body[key]);

        const setQuery = fields.map(
            (key, index) => `${key} = $${index + 1}`
        ).join(", ");

        values.push(req.params.id);

        const result = await pool.query(
            `UPDATE ${table}
             SET ${setQuery}
             WHERE id = $${values.length}
             RETURNING *`,
            values
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        res.status(200).json({
            message: "Question updated successfully",
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// DELETE QUESTION
exports.deleteQuestion = async (req, res) => {
    try {
        const table = getTable(req.params.technology);

        if (!table) {
            return res.status(400).json({
                message: "Invalid technology"
            });
        }

        const result = await pool.query(
            `DELETE FROM ${table}
             WHERE id = $1
             RETURNING *`,
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        res.status(200).json({
            message: "Question deleted successfully",
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};