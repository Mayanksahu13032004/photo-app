import { useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function Register() {
  const [data, setData] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", data);
      toast.success("Registered!");
    } catch (err) {
      const errors = err.response?.data?.errors;
      if (errors) errors.forEach((e) => toast.error(e.message));
      else toast.error("Error");
    }
  };

  return (
    /* The outer div ensures the form is centered and has breathing room on mobile */
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      
      <form 
        onSubmit={submit} 
        className="w-full max-w-md space-y-4 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-100"
      >
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
          <p className="text-slate-500 text-sm mt-1">Join our community today</p>
        </div>

        {/* Full Name Input */}
        <input 
          placeholder="Name" 
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        {/* Email Input */}
        <input 
          type="email"
          placeholder="Email" 
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        {/* Password Input */}
        <input 
          type="password" 
          placeholder="Password" 
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        {/* Register Button */}
        <button 
          className="w-full bg-slate-900 hover:bg-black text-white font-bold py-3.5 rounded-xl transition-all shadow-lg active:scale-[0.98] mt-2"
        >
          Register
        </button>

        <p className="text-center text-xs text-slate-400 mt-4">
          By signing up, you agree to our Terms and Conditions.
        </p>
      </form>
    </div>
  );
}