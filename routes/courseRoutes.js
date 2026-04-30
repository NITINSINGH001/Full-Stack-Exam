const express = require("express");
const router = express.Router();
const Course = require("../models/course");

// NEW
router.get("/course/new", (req, res) => {
    res.render("courses/new");
});

// CREATE
router.post("/courses", async (req, res) => {
    if (!req.body.courseName) return res.send("All fields required");

    const course = new Course(req.body);
    await course.save();
    res.redirect("/courses");
});

// READ ALL
router.get("/courses", async (req, res) => {
    const courses = await Course.find();
    res.render("courses/index", { courses });
});

// SHOW
router.get("/courses/:id", async (req, res) => {
    const course = await Course.findById(req.params.id);
    if (!course) return res.send("Course not found");

    res.render("courses/show", { course });
});

// EDIT
router.get("/courses/:id/edit", async (req, res) => {
    const course = await Course.findById(req.params.id);
    res.render("courses/edit", { course });
});

// UPDATE
router.post("/courses/:id", async (req, res) => {
    const { price, image, duration, courseStartDate } = req.body;

    await Course.findByIdAndUpdate(req.params.id, {
        price, image, duration, courseStartDate
    });

    res.redirect(`/courses/${req.params.id}`);
});

// DELETE
router.get("/courses/:id/delete", async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.redirect("/courses");
});

module.exports = router;