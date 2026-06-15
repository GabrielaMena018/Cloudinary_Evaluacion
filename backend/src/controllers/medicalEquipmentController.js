import medicalEquipmentModel from "../models/medicalEquipment.js"

import { v2 as cloudinary } from "cloudinary";

const medicalEquipmentController = {};

medicalEquipmentController.getMedicalEquipment = async (req, res) => {
    try {
        const medicalEquipment = await medicalEquipmentModel.find();
        return res.status(200).json(medicalEquipment);
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal Server error" });
    }
};

medicalEquipmentController.insertMedicalEquipment = async (req, res) => {
    try {
        const{
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            condition,
            status,
            isAvailable
        } = req.body;

        const newMedicalEquipment = new medicalEquipmentModel({
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            condition,
            image: req.file.path,
            public_id: req.file.filename,
            status,
            isAvailable
        })

        await newMedicalEquipment.save();

        return res.status(200).json({message: "Medicla Equipment saved"})

    } catch (error) {
         console.log("error" + error);
        return res.status(500).json({ message: "Internal Server error" });
    }
};

medicalEquipmentController.updateMedicalEquipment = async (req, res) => {
    try {
        const{
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            condition,
            status,
            isAvailable
        } = req.body

        const medicalEquipmentFound = await medicalEquipmentModel.findById(req.params.id);

        const updateData = {
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            condition,
            status,
            isAvailable
        };

        if(req.file){
            await cloudinary.uploader.destroy(medicalEquipmentFound.public_id);
            updateData.image = req.file.path;
            updateData.public_id = req.file.filename;
        }

        await medicalEquipmentModel.findByIdAndUpdate(req.params.id, updateData, {new: true});

         return res.status(200).json({ message: "Medical Patient updated" });

    } catch (error) {
         console.log("error" + error);
        return res.status(500).json({ message: "Internal Server error" });
    }
};

medicalEquipmentController.medicalEquipmentDelete = async (req, res) => {
    try {
          const medicalEquipmentFound = await medicalEquipmentModel.findById(req.params.id);

          await cloudinary.uploader.destroy(medicalEquipmentFound.public_id);
          
          const medicalEquipmentDeleted = await medicalEquipmentModel.findByIdAndDelete(req.params.id);

         if (!medicalEquipmentDeleted) {
            return res.status(404).json({ message: "Medical Equipment not found" });
        }

        return res.status(200).json({ message: "Medical Equipment deleted" });

    } catch (error) {
         console.log("error" + error);
        return res.status(500).json({ message: "Internal Server error" });
    }
};

export default medicalEquipmentController;