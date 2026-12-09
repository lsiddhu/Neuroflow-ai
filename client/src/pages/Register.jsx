import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const display =
  "font-['Bricolage_Grotesque',ui-sans-serif,system-ui,sans-serif] tracking-tight";
const body = "font-['Instrument_Sans',ui-sans-serif,system-ui,sans-serif]";

const inputClass =
  "w-full rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] px-4 py-3.5 text-sm text-[#0F1B2D] outline-none transition placeholder:text-slate-400 focus:border-[#14B8A6] focus:bg-white focus:ring-4 focus:ring-teal-500/15";

/* Same icon set as the dashboard */
const ICON_PATHS = {
  documents: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  agents:
    "M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z",
  workflows:
    "M6 4v8a3 3 0 003 3h6M6 4a2 2 0 100 .01M18 15a2 2 0 100 .01M6 20a2 2 0 100 .01M6 12v8",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
  eyeOff:
    "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6zM4 4l16 16",
};

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

const benefits = [
  {
    title: "Organize your documents",
    description: "Keep every file in one searchable knowledge library.",
    icon: "documents",
  },
  {
    title: "Connect information with AI",
    description: "Ask questions across all your documents at once.",
    icon: "agents",
  },
  {
    title: "Build intelligent workflows",
    description: "Automate the tasks you find yourself repeating.",
    icon: "workflows",
  },
];

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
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
      await api.post("/auth/register", formData);

      navigate("/login", {
        state: { message: "Account created successfully. Please log in." },
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${body} min-h-screen bg-[#F2F4F7] text-[#0F1B2D]`}>
      {/* Top bar, same as the dashboard header */}
      <header className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div
            className={`${display} flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#0F1B2D] text-lg font-bold text-[#5EEAD4]`}
          >
            N
          </div>
          <div className="leading-tight">
            <p className={`${display} text-[17px] font-semibold`}>NeuroFlow</p>
            <p className="text-xs text-slate-500">AI workspace</p>
          </div>
        </div>

        <Link
          to="/login"
          className="rounded-full border border-[#DCE3EC] bg-white px-4 py-2 text-sm text-slate-600 outline-none transition hover:border-[#14B8A6] hover:text-[#0F766E] focus-visible:ring-2 focus-visible:ring-[#14B8A6]"
        >
          Sign in
        </Link>
      </header>

      <main className="mx-auto grid max-w-[1180px] gap-6 px-5 pb-10 pt-2 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        {/* Navy panel with the same icon tiles as the dashboard stats */}
        <section className="hidden rounded-2xl bg-[#0F1B2D] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <h1
              className={`${display} max-w-md text-[36px] font-semibold leading-[1.1]`}
            >
              A smarter way to
              <span className="block text-slate-400">
                work with knowledge.
              </span>
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Set up your workspace once, then let your agents handle the
              heavy lifting.
            </p>
          </div>

          <ul className="mt-10 divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10">
            {benefits.map((item) => (
              <li key={item.title} className="flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#16263F] text-[#5EEAD4]">
                  <Icon name={item.icon} />
                </div>
                <div>
                  <h3 className={`${display} text-base font-semibold`}>
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Form card */}
        <section className="flex flex-col justify-center rounded-2xl border border-[#E3E8EF] bg-white p-6 sm:p-10">
          <div className="mx-auto w-full max-w-md">
            <h2
              className={`${display} text-[28px] font-semibold leading-[1.1] sm:text-[34px]`}
            >
              Create your account.
              <span className="block text-slate-400">
                It takes under a minute.
              </span>
            </h2>

            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-600"
                >
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-600"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-600"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    minLength={6}
                    required
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 outline-none transition hover:text-slate-700 focus-visible:ring-2 focus-visible:ring-[#14B8A6]"
                  >
                    <Icon
                      name={showPassword ? "eyeOff" : "eye"}
                      className="h-5 w-5"
                    />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#0F1B2D] py-3.5 text-sm font-medium text-white outline-none transition hover:bg-[#1A2B47] focus-visible:ring-4 focus-visible:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#0F766E] underline-offset-4 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </main>

      <footer className="pb-8 text-center text-xs text-slate-500">
        NeuroFlow · Your intelligence, organized.
      </footer>
    </div>
  );
}

export default Register;