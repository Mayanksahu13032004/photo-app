import express from "express";
import {
  uploadPhoto,
  getPhotos,
  getPhotoById,
  updatePhoto,
  deletePhoto,
  likePhoto,
} from "../controllers/photo.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();

// ✅ Upload (single or multi)
router.post("/", protect, upload.single("image"), uploadPhoto);

// ✅ Get all
router.get("/", getPhotos);

// ✅ Like (IMPORTANT: before /:id)
router.put("/:id/like", protect, likePhoto);

// ✅ Get single
router.get("/:id", getPhotoById);

// ✅ Update
router.put("/:id", protect, updatePhoto);

// ✅ Delete
router.delete("/:id", protect, deletePhoto);

export default router;