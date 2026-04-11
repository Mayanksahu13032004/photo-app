import { useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null); // Live preview state
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Handle file selection and preview
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile)); // Create local URL for preview
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return toast.error("Please select a file");

    setIsUploading(true);
    const form = new FormData();
    form.append("image", file);
    form.append("title", title);
    form.append("description", desc);

    try {
      await API.post("/photos", form);
      toast.success("Uploaded successfully!");
      
      // --- RESET FIELDS AFTER SUBMIT ---
      setFile(null);
      setPreview(null);
      setTitle("");
      setDesc("");
    } catch {
      toast.error("Error uploading");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
      <form 
        onSubmit={submit} 
        className="w-full max-w-lg bg-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 space-y-6"
      >
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">New Creation</h2>
          <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest font-bold">Studio Upload</p>
        </div>

        {/* Dynamic Image Dropzone / Preview */}
        <div className="relative group">
          <label className={`flex flex-col items-center justify-center w-full min-h-[200px] transition-all duration-500 rounded-[2rem] cursor-pointer overflow-hidden border-2 border-dashed 
            ${preview ? 'border-transparent bg-slate-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-indigo-400'}`}>
            
            {preview ? (
              <div className="relative w-full h-full">
                <img src={preview} alt="Preview" className="w-full h-64 object-cover rounded-[2rem]" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <span className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-900 shadow-xl">Change Photo</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center py-10">
                <div className="p-4 bg-white rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Drag & Drop or Click</span>
              </div>
            )}

            <input 
              type="file" 
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange}
            />
          </label>
        </div>

        <div className="space-y-4">
          <input 
            value={title} // Important for Reset
            placeholder="Piece Title" 
            className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all font-bold text-slate-900" 
            onChange={(e) => setTitle(e.target.value)}
          />
          
          <textarea 
            value={desc} // Important for Reset
            placeholder="Story behind the photo..." 
            rows="3"
            className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all resize-none font-medium text-slate-600" 
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        <button 
          disabled={isUploading}
          className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-xl flex items-center justify-center gap-3
            ${isUploading 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 active:scale-95'}`}
        >
          {isUploading ? (
            <>
              <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin"></div>
              Uploading...
            </>
          ) : 'Publish to Gallery'}
        </button>
      </form>
    </div>
  );
}