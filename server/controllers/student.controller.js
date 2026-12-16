import Student from "../models/student.model.js";
import extend from "lodash/extend.js";
import errorHandler from "./error.controller.js";

const create = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    return res.status(201).json(student);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
const list = async (req, res) => {
  try {
    res.json(await Student.find());
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
const studentByID = async (req, res, next, id) => {
  try {
    const student = await Student.findById(id);
    if (!student) return res.status(400).json({ error: "Student not found" });
    req.student = student;
    next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve student" });
  }
};
const read = (req, res) => res.json(req.student);
const update = async (req, res) => {
  try {
    const student = extend(req.student, req.body);
    await student.save();
    res.json(student);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
const remove = async (req, res) => {
  try {
    res.json(await req.student.deleteOne());
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
export default { create, list, studentByID, read, update, remove };