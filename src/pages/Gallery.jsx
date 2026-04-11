import { useEffect, useState } from "react";
import API from "../api/axios";
import PhotoCard from "../components/PhotoCard";

export default function Gallery() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    API.get("/photos?page=1&limit=12").then((res) =>
      setPhotos(res.data.photos)
    );
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="mb-12">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Community Gallery</h1>
          <p className="text-slate-500 mt-2">Discover and appreciate visual stories.</p>
        </div>

        {/* THE RESPONSIVE GRID 
            This forces the cards to be small by dividing the width.
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {photos.map((p) => (
            <PhotoCard key={p._id} photo={p} />
          ))}
        </div>

        {/* EMPTY STATE */}
        {photos.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
            <p className="text-slate-400 font-medium">No photos found in the gallery.</p>
          </div>
        )}
      </div>
    </div>
  );
}