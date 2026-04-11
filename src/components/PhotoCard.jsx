import { Link } from "react-router-dom";
import { useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function PhotoCard({ photo, userId }) {
  const [isLiked, setIsLiked] = useState(photo.likes?.includes(userId));
  const [likeCount, setLikeCount] = useState(photo.likes?.length || 0);

  const handleLike = async () => {
    try {
      const previouslyLiked = isLiked;
      setIsLiked(!previouslyLiked);
      setLikeCount(prev => previouslyLiked ? prev - 1 : prev + 1);

      await API.put(`/photos/${photo._id}/like`);
      if (!previouslyLiked) toast.success("Liked!", { icon: '💖' });
    } catch (err) {
      setIsLiked(isLiked);
      setLikeCount(photo.likes.length);
      toast.error("Failed to like");
    }
  };

  return (
    <div className="group relative flex flex-col h-full bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(99,102,241,0.25)] hover:-translate-y-2">
      
      {/* ADJUSTED IMAGE CONTAINER 
          - aspect-[4/5] ensures all cards are the same size
          - overflow-hidden is key for the zoom effect
      */}
    <div className="relative h-64 w-full overflow-hidden bg-slate-100">
        <img 
          src={photo.imageUrl} 
          alt={photo.title}
          /* Zoom effect on hover */
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" 
        />
        
        {/* Subtle Inner Dark Gradient (makes text/buttons pop) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Floating Heart Button */}
        <button 
          onClick={handleLike}
          className={`absolute top-5 right-5 p-3 rounded-2xl backdrop-blur-xl transition-all duration-300 active:scale-75 shadow-lg
            ${isLiked 
              ? 'bg-red-500 text-white shadow-red-200 ring-4 ring-red-500/20' 
              : 'bg-white/80 text-slate-900 hover:bg-white border border-white/40'}`}
        >
          <svg 
            className={`w-5 h-5 ${isLiked ? 'animate-pulse' : ''}`} 
            fill={isLiked ? "currentColor" : "none"} 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Hover Info Badge */}
        <div className="absolute bottom-5 left-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-xl shadow-sm">
             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             <span className="text-[10px] font-black text-slate-800 uppercase tracking-wider">{likeCount} Likes</span>
          </div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="p-7 flex flex-col flex-grow bg-white">
        <div className="mb-3">
           <h2 className="font-black text-slate-900 text-2xl tracking-tight leading-tight group-hover:text-indigo-600 transition-colors duration-300">
             {photo.title}
           </h2>
        </div>
        
        <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed font-medium mb-8">
          {photo.description || "A masterfully captured scene designed to inspire and evoke emotion."}
        </p>

        {/* FOOTER ACTION */}
        <div className="mt-auto pt-5 border-t border-slate-50 flex items-center justify-between">
          <Link 
            to={`/photo/${photo._id}`}
            className="flex items-center gap-2 text-sm font-black text-slate-900 group/btn"
          >
            <span className="relative">
              Explore
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-600 origin-left scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300" />
            </span>
            <div className="p-1.5 rounded-full bg-slate-50 group-hover/btn:bg-indigo-600 group-hover/btn:text-white transition-all duration-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </Link>
          
          {/* Social Proof Avatars */}
          <div className="flex -space-x-3 hover:space-x-1 transition-all duration-300 cursor-pointer">
             <div className="w-8 h-8 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">JS</div>
             <div className="w-8 h-8 rounded-full bg-teal-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-teal-600">MS</div>
             <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">+</div>
          </div>
        </div>
      </div>
    </div>
  );
}