
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import useAuthStore from "../store/authStore";

function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);
      const { user, token } = response.data;

      login(user, token);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">

      {/* Branding Panel */}
      <section className="relative hidden overflow-hidden bg-[#111C33] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#386BFF] text-xl font-bold">
            N
          </div>
          <div>
            <h1 className="text-xl font-bold">NeuroFlow</h1>
            <p className="text-[10px] tracking-[2px] text-slate-400">
              AI WORKSPACE
            </p>
          </div>
        </div>

        <div className="relative max-w-lg">
          <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-medium text-blue-300">
            ✦ INTELLIGENCE, ORGANIZED
          </span>

          <h2 className="mt-8 text-4xl font-bold leading-tight xl:text-5xl">
            Your knowledge.
            <br />
            Connected with
            <span className="text-blue-400"> intelligence.</span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
            Bring documents together, discover insights, and let intelligent
            AI agents handle complex tasks through one unified workspace.
          </p>

          <div className="mt-10 space-y-3">
            {[
              "Intelligent document understanding",
              "AI-powered task execution",
              "Connected knowledge and insights",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 text-xs text-blue-400">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-slate-500">
          NeuroFlow · Your intelligence, organized.
        </p>
      </section>

      {/* Login Form */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10 lg:px-12">
        <div className="w-full max-w-md">

          {/* Mobile Branding */}
          <div className="mb-12 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#386BFF] text-xl font-bold text-white">
              N
            </div>
            <span className="text-xl font-bold text-[#111C33]">
              NeuroFlow
            </span>
          </div>

          <div className="mb-9">
            <p className="text-xs font-semibold tracking-[2px] text-[#386BFF]">
              WELCOME BACK
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#17243A]">
              Sign in to your workspace
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your account details to continue where you left off.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#344054]">
                Email address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm text-[#17243A] outline-none transition placeholder:text-slate-400 focus:border-[#386BFF] focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#344054]">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm text-[#17243A] outline-none transition placeholder:text-slate-400 focus:border-[#386BFF] focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#386BFF] py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in to NeuroFlow →"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#386BFF] hover:text-blue-700"
            >
              Create an account
            </Link>
          </p>

          <p className="mt-12 text-center text-xs text-slate-400">
            Secure access to your intelligent workspace.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Login;
