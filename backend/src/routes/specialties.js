import express from "express";
import specialtiesController from "../controllers/specialtiesController.js";

const router = express.Router();

router.route("/")
    .get(specialtiesController.getAllSpecialties)
    .post(specialtiesController.insertSpecialty),
router.route("/:id")
    .put(specialtiesController.updateSpecialty)
    .delete(specialtiesController.deleteSpecialty)

export default router;