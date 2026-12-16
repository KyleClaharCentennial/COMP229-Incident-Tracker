import express from "express";
import incidentCtrl from "../controllers/incident.controller.js";
const router = express.Router();
router.route("/api/incidents").get(incidentCtrl.list).post(incidentCtrl.create);
router.route("/api/incidents/:incidentId").get(incidentCtrl.read).put(incidentCtrl.update).delete(incidentCtrl.remove);
router.param("incidentId", incidentCtrl.incidentByID);
export default router;