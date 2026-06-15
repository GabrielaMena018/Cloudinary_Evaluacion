import express from "express";
import medicalRecordsController from "../controllers/medicalRecordsController.js";

const router = express.Router();

router.route("/")
    .get(medicalRecordsController.getAllMedicalRecords)
    .post(medicalRecordsController.insertMedicalRecord),
router.route("/:id")
    .put(medicalRecordsController.updateMedicalRecord)
    .delete(medicalRecordsController.deleteMedicalRecord)

export default router;