import { Student } from "../models/student.model.js";

//add student
export const add_student = async (req, res)=>{
    const {name, age, email, phone_number, gender, course} = req.body
    const student_already_exist = await Student.findOne({email});
    if(student_already_exist){
        return res.status(400).json({
            sucess: false,
            message: "student with this email already exist"
        })
    }
    const new_student = new Student({name, age, email, phone_number, gender, course});
    await new_student.save();
    res.status(201).json({
        sucess: true,
        message: "student added successfully",
        data : new_student
    })
}