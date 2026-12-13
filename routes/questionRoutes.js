const express = require("express");
const router = express.Router();

const {
    createQuestion,
    getQuestions,
    getQuestionById,
    updateQuestion,
    deleteQuestion
} = require("../controllers/questionController");

// Create question
router.post("/:technology", createQuestion);

// Get all questions
router.get("/:technology", getQuestions);

// Get question by ID
router.get("/:technology/:id", getQuestionById);

// Update question
router.put("/:technology/:id", updateQuestion);

// Delete question
router.delete("/:technology/:id", deleteQuestion);

module.exports = router;