import Incident from "../models/incident.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";

const create = async (req, res) => {
  try {
    const incident = new Incident(req.body);
    await incident.save();
    return res.status(201).json(incident);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
const list = async (req, res) => {
  try {
    res.json(await Incident.find());
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
const incidentByID = async (req, res, next, id) => {
  try {
    const incident = await Incident.findById(id);
    if (!incident) return res.status(400).json({ error: "Incident not found" });
    req.incident = incident;
    next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve incident" });
  }
};
const read = (req, res) => res.json(req.incident);
const update = async (req, res) => {
  try {
    const incident = extend(req.incident, req.body);
    await incident.save();
    res.json(incident);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
const remove = async (req, res) => {
  try {
    res.json(await req.incident.deleteOne());
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) || err.message });
  }
};
export default { create, list, incidentByID, read, update, remove };