import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", goal: "" });
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await register(form);
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.detail || error.response?.data?.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell flex min-h-screen items-center justify-center px-4 py-10">
      <div className="glass-panel w-full max-w-2xl rounded-[2rem] p-6 sm:p-10">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-500">Start strong</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Create your account</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900/80"
            required
          />
          <input
            type="text"
            placeholder="Fitness goal"
            value={form.goal}
            onChange={(event) => setForm({ ...form, goal: event.target.value })}
            className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900/80"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900/80 sm:col-span-2"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900/80 sm:col-span-2"
            required
          />
          <button
            type="submit"
            disabled={submitting}
            className="rounded-2xl bg-brand-500 px-4 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-70 sm:col-span-2"
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-brand-600 dark:text-brand-300">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
