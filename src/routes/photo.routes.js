import express from "express";

import {
  uploadPhoto,
  getPhotos,
  getPhotoById,
  updatePhoto,
  deletePhoto,
  likePhoto,
  getMyPhotos, // ✅ IMPORTANT (you missed this import)
} from "../controllers/photo.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();


// ✅ Upload Photo
router.post("/", protect, upload.single("image"), uploadPhoto);


// ✅ Get My Photos (⚠️ MUST BE BEFORE /:id)
router.get("/my", protect, getMyPhotos);


// ✅ Get All Photos (Pagination etc.)
router.get("/", getPhotos);


// ✅ Like Photo (keep before /:id for clarity)
router.put("/:id/like", protect, likePhoto);


// ✅ Get Single Photo (⚠️ ALWAYS LAST among GET with params)
router.get("/:id", getPhotoById);


// ✅ Update Photo
router.put("/:id", protect, updatePhoto);


// ✅ Delete Photo
router.delete("/:id", protect, deletePhoto);


export default router;