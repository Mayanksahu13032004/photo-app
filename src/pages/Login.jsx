import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({});
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", data);
      login(res.data.token);
      toast.success("Login success");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    /* flex and min-h-screen ensures the form is centered vertically on all devices */
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      
      {/* w-full: takes full width on tiny screens 
          max-w-md: stops it from getting too wide on desktop
          space-y-4: handles vertical spacing between inputs automatically
      */}
      <form 
        onSubmit={submit} 
        className="w-full max-w-md space-y-4 bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-slate-100"
      >
        <h2 className="text-2xl font-bold text-center mb-2">Login</h2>

        <input 
          placeholder="Email" 
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
          onChange={(e) => setData({ ...data, email: e.target.value })} 
        />

        <input 
          type="password" 
          placeholder="Password" 
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
          onChange={(e) => setData({ ...data, password: e.target.value })} 
        />

        <button 
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors active:scale-[0.98]"
        >
          Login
        </button>
      </form>
    </div>
  );
}