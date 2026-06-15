import express from "express";
import medicalEquipmentController from "../controllers/medicalEquipmentController.js";
import upload from "../utils/cloudinaryConfig.js";

const router = express.Router();

router.route("/")
    .get(medicalEquipmentController.getMedicalEquipment)
    .post(upload.single("image"),medicalEquipmentController.insertMedicalEquipment),

router.route("/:id")
    .put(upload.single("image"),medicalEquipmentController.updateMedicalEquipment)
    .delete(medicalEquipmentController.medicalEquipmentDelete)

export default router;