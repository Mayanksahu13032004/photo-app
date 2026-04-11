import { useEffect, useState } from "react";
import API from "../api/axios";
import PhotoCard from "../components/PhotoCard";

export default function MyPhotos() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    API.get("/photos/my").then((res) => {
      console.log(res.data); // 👈 DEBUG
      setPhotos(Array.isArray(res.data) ? res.data : res.data.photos || []);
    });
  }, []);

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {photos.map((p) => (
        <PhotoCard key={p._id} photo={p} />
      ))}
    </div>
  );
}