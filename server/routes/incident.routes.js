import express from "express";
import incidentCtrl from "../controllers/incident.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();
router.route("/api/incidents")
  .get(incidentCtrl.list)                                   // public: anyone can view
  .post(authCtrl.requireSignin, incidentCtrl.create);       // signed in only
router.route("/api/incidents/:incidentId")
  .get(incidentCtrl.read)
  .put(authCtrl.requireSignin, incidentCtrl.update)
  .delete(authCtrl.requireSignin, incidentCtrl.remove);
router.param("incidentId", incidentCtrl.incidentByID);
export default router;