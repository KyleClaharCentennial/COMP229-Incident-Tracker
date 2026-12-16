import express from "express";
import studentCtrl from "../controllers/student.controller.js";
const router = express.Router();
router.route("/api/students").get(studentCtrl.list).post(studentCtrl.create);
router.route("/api/students/:studentId").get(studentCtrl.read).put(studentCtrl.update).delete(studentCtrl.remove);
router.param("studentId", studentCtrl.studentByID);
export default router;