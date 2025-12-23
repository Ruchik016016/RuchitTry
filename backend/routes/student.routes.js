const student = require("../models/Student");
const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json({ success: true, data: students });
});

router.post("/", async (req, res) => {
  const student = await Student.create(req.body);
  res.json({ success: true, data: student });
});

router.put("/:id", async (req, res) => {
  const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ success: true, data: updated });
});

router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Deleted" });
});

export default router;
