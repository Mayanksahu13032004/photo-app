import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function PhotoDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  // --- EDIT STATE ---
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ title: "", description: "" });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    API.get(`/photos/${id}`).then((res) => {
      setPhoto(res.data);
      setLikeCount(res.data.likes?.length || 0);
      setEditForm({ title: res.data.title, description: res.data.description });

      const userId = localStorage.getItem("userId");
      if (userId) {
        setIsLiked(res.data.likes?.includes(userId));
      }
    });
  }, [id]);

  const handleLike = async () => {
    try {
      const prev = isLiked;
      setIsLiked(!prev);
      setLikeCount(prev ? likeCount - 1 : likeCount + 1);
      await API.put(`/photos/${id}/like`);
      if (!prev) toast.success("Added to favorites", { icon: "💖" });
    } catch {
      toast.error("Failed to update like");
    }
  };

  // --- LIVE EDIT LOGIC ---
  const handleSaveUpdate = async () => {
    if (!editForm.title.trim() || !editForm.description.trim()) {
      return toast.error("Fields cannot be empty");
    }

    setIsSaving(true);
    try {
      const res = await API.put(`/photos/${id}`, editForm);
      setPhoto(res.data);
      setIsEditing(false);
      toast.success("Changes saved successfully!");
    } catch {
      toast.error("Update failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Permanently remove this masterpiece?")) return;
    try {
      await API.delete(`/photos/${id}`);
      toast.success("Asset deleted");
      navigate("/");
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleDownload = async () => {
    if (!photo?.imageUrl) return;
    setIsDownloading(true);
    try {
      const response = await fetch(photo.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${photo.title}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Download started!");
    } catch {
      toast.error("Download failed");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: photo.title, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard");
      }
    } catch {}
  };

  if (!photo) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white selection:bg-indigo-100">
      
      {/* --- STICKY TOP NAV --- */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-all"
          >
            <span className="p-2 rounded-full group-hover:bg-indigo-50 transition-colors">←</span>
            Back to Gallery
          </button>
          
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Asset ID</span>
             <span className="text-xs font-mono font-bold bg-slate-100 px-3 py-1 rounded-full">{id.slice(-6)}</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* --- LEFT: IMAGE STAGE --- */}
          <div className="lg:col-span-8 relative group">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-indigo-100 bg-slate-50 border border-slate-100">
              <img 
                src={photo.imageUrl} 
                alt={photo.title}
                className="w-full h-auto max-h-[80vh] object-contain mx-auto transition-transform duration-700 group-hover:scale-[1.01]"
              />
            </div>
            <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-black/5 pointer-events-none"></div>
          </div>

          {/* --- RIGHT: DETAILS & ACTIONS --- */}
          <div className="lg:col-span-4 flex flex-col space-y-8">
            
            {/* IN-PLACE EDIT BOX */}
            <div className={`p-6 rounded-[2rem] transition-all duration-500 border-2 ${isEditing ? 'bg-indigo-50/50 border-indigo-200 shadow-xl shadow-indigo-50' : 'bg-white border-transparent'}`}>
              {isEditing ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">Editing Mode</span>
                  </div>
                  <input 
                    className="w-full bg-white border border-indigo-100 px-4 py-3 rounded-xl font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={editForm.title}
                    onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                    placeholder="Photo Title"
                  />
                  <textarea 
                    className="w-full bg-white border border-indigo-100 px-4 py-3 rounded-xl text-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                    rows="4"
                    value={editForm.description}
                    onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                    placeholder="Photo Description"
                  />
                  <div className="flex gap-2 pt-2">
                    <button 
                      onClick={handleSaveUpdate}
                      disabled={isSaving}
                      className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
                    >
                      {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                    <button 
                      onClick={() => {
                        setIsEditing(false);
                        setEditForm({ title: photo.title, description: photo.description });
                      }}
                      className="px-6 bg-white border border-slate-200 text-slate-500 font-bold py-3 rounded-xl hover:bg-slate-50 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-10 bg-indigo-600 rounded-full"></span>
                    <span className="text-xs font-black uppercase tracking-widest text-indigo-600">Premium Content</span>
                  </div>
                  <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">
                    {photo.title}
                  </h1>
                  <p className="text-lg text-slate-500 leading-relaxed font-medium">
                    {photo.description}
                  </p>
                </div>
              )}
            </div>

            {/* INTERACTION STATS */}
            <div className="grid grid-cols-2 gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
               <button 
                onClick={handleLike}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all active:scale-90 
                ${isLiked ? 'bg-red-50 text-red-600' : 'bg-white text-slate-400 hover:text-slate-600'}`}
               >
                 <span className="text-2xl mb-1">{isLiked ? '❤️' : '🤍'}</span>
                 <span className="text-xs font-black">{likeCount} Likes</span>
               </button>
               <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl">
                 <span className="text-2xl mb-1">👁️</span>
                 <span className="text-xs font-black text-slate-400">1.2k Views</span>
               </div>
            </div>

            {/* MAIN ACTIONS */}
            <div className="space-y-3">
              <button 
                onClick={handleDownload}
                disabled={isDownloading || isEditing}
                className="w-full bg-slate-900 text-white font-bold py-5 rounded-2xl shadow-xl hover:bg-black transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50"
              >
                <span>{isDownloading ? "Preparing..." : "Download Original"}</span>
                {!isDownloading && <span>↓</span>}
              </button>
              
              <button 
                onClick={handleShare}
                className="w-full bg-white border-2 border-slate-100 text-slate-600 font-bold py-5 rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
              >
                Share Piece <span>↗</span>
              </button>
            </div>

            {/* OWNER ACTIONS */}
            {!isEditing && (
              <div className="pt-8 border-t border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 text-center">Manage Asset</p>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="bg-amber-50 text-amber-600 font-bold py-3 rounded-xl hover:bg-amber-100 transition-all text-sm"
                  >
                    Edit Details
                  </button>
                  <button 
                    onClick={handleDelete}
                    className="bg-red-50 text-red-600 font-bold py-3 rounded-xl hover:bg-red-100 transition-all text-sm"
                  >
                    Delete Asset
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}