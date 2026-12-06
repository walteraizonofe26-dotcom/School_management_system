import express from "express"
import {add_student} from "../controllers/student.controller.js"

const router = express.Router();

router.post("/register-student", add_student)

export default router