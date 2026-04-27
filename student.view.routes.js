import express from "express";
import Student from "../models/student.model.js";

const router = express.Router();

/*
====================================
        Student View Routes
====================================
*/

// View all students
router.get("/students", async (req, res) => {
    try {
        const students = await Student.find().sort({ roll: 1 });

        res.render("students/index", {
            students,
            title: "Student List"
        });

    } catch (error) {
        console.error("Error fetching students:", error.message);
        res.status(500).send("Server Error");
    }
});


// Edit student page
router.get("/students/:id/edit", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).send("Student not found");
        }

        res.render("students/edit", {
            student,
            title: "Edit Student"
        });

    } catch (error) {
        console.error("Error fetching student:", error.message);
        res.status(500).send("Server Error");
    }
});

export default router;