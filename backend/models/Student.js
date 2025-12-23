import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    gender: String,
    email: String,
    studentId: String,
    className: String,
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
