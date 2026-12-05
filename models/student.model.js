import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true},
    age: Number,
    email: { type: String, unique: true, required: true, trim: true},
    phone_number: {type: String, required: true, trim: true}
}, { timestamps: true})

export const Student = mongoose.model("Student", studentSchema)