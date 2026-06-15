import express from "express";
import logoutController from "../controllers/logoutPatientsController.js";

const router = express.Router();

  router.route("/")
    .post(logoutController.logOut)

export default router;