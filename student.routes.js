import express from "express";
import {
    getStudents,
    createStudent,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controllers/student.controller.js";

const router = express.Router();

/*
====================================
        Student Routes
====================================
*/

// Get all students
router.route("/")
    .get(getStudents)
    .post(createStudent);

// Get single student
// Update student
// Delete student
router.route("/:id")
    .get(getStudentById)
    .put(updateStudent)
    .delete(deleteStudent);

export default router;