import Photo from "../models/photo.model.js";
import cloudinary from "../config/cloudinary.js";
import asyncHandler from "../utils/asyncHandler.js";


// 📸 Upload Photo
export const uploadPhoto = asyncHandler(async (req, res) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);

  if (!req.file) {
    res.status(400);
    throw new Error("Image file is required");
  }

  const result = await cloudinary.uploader.upload(req.file.path);

  const photo = await Photo.create({
    title: req.body.title,
    description: req.body.description,
    imageUrl: result.secure_url,
    user: req.user.id,
  });

  res.status(201).json(photo);
});

// 📚 Get Photos with Pagination
export const getPhotos = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const photos = await Photo.find()
    .populate("user", "name")
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Photo.countDocuments();

  res.json({
    photos,
    page,
    total,
    pages: Math.ceil(total / limit),
  });
});


export const getMyPhotos = asyncHandler(async (req, res) => {
  const photos = await Photo.find({ user: req.user.id }).sort({
    createdAt: -1,
  });

  res.json(photos);
});


// 🔍 Get Single Photo
export const getPhotoById = asyncHandler(async (req, res) => {
  const photo = await Photo.findById(req.params.id);

  if (!photo) {
    res.status(404);
    throw new Error("Photo not found");
  }

  res.json(photo);
});


// ✏️ Update Photo
export const updatePhoto = asyncHandler(async (req, res) => {
  const photo = await Photo.findById(req.params.id);

  if (!photo) {
    res.status(404);
    throw new Error("Photo not found");
  }

  if (photo.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error("Not authorized");
  }

  photo.title = req.body.title || photo.title;
  photo.description = req.body.description || photo.description;

  const updated = await photo.save();

  res.json(updated);
});


// ❌ Delete Photo
export const deletePhoto = asyncHandler(async (req, res) => {
  const photo = await Photo.findById(req.params.id);

  if (!photo) {
    res.status(404);
    throw new Error("Photo not found");
  }

  if (photo.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error("Not authorized");
  }

  await photo.deleteOne();

  res.json({ message: "Photo deleted" });
});


// ❤️ Like / Unlike Photo
export const likePhoto = asyncHandler(async (req, res) => {
  const photo = await Photo.findById(req.params.id);

  if (!photo) {
    res.status(404);
    throw new Error("Photo not found");
  }

  const alreadyLiked = photo.likes.includes(req.user.id);

  if (alreadyLiked) {
    photo.likes = photo.likes.filter(
      (id) => id.toString() !== req.user.id
    );
  } else {
    photo.likes.push(req.user.id);
  }

  await photo.save();

  res.json(photo);
});