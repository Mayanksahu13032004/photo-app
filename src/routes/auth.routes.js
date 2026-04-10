
import express from "express";

import { registerUser, loginUser } from "../controllers/auth.controller.js";
import validate from "../middleware/validate.middleware.js";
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
import { registerSchema, loginSchema } from "../validations/auth.validation.js";

const router = express.Router();

router.post("/register", validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);

router.post("/", protect, upload.single("image"), uploadPhoto);
router.get("/", getPhotos);
router.get("/:id", getPhotoById);

router.put("/:id", protect, updatePhoto);
router.delete("/:id", protect, deletePhoto);
router.put("/:id/like", protect, likePhoto);

export default router;