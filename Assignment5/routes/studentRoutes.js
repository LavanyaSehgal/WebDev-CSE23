
const express = require('express');
const router = express.Router();

const {
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// POST - Add student
router.post('/', addStudent);

// GET - All students
router.get('/', getStudents);

// GET - Student by ID
router.get('/:id', getStudentById);

// PUT - Update student
router.put('/:id', updateStudent);

// DELETE - Delete student
router.delete('/:id', deleteStudent);

module.exports = router;
