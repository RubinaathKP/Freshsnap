import React, { useState } from "react";

// Placeholder hooks — keep your real imports here
const useAuth = () => ({
  login: async (email, password) => {
    console.log("Logging in with:", email, password);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { user: { email } };
  },
  signInGoogle: async () => {
    console.log("Signing in with Google");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { user: { email: "googleuser@example.com" } };
  },
});

const useNavigate = () => {
  return (path) => console.log(`Navigating to ${path}`);
};

// Google Icon SVG
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path>
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C44.572 36.833 48 30.817 48 24c0-1.341-.138-2.65-.389-3.917z"></path>
  </svg>
);

export default function LoginPage() {
  const { login, signInGoogle } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleEmailLogin(e) {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(email, password);
      navigate("/app");
    } catch (err) {
      setError(err.message || "Failed to log in. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setIsLoading(true);
    try {
      await signInGoogle();
      navigate("/app");
    } catch (err) {
      setError(err.message || "Failed to sign in with Google.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0D1117] text-slate-200 font-sans p-4 relative">

      {/* Aesthetic Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-900/50 via-[#0D1117] to-blue-900/50 opacity-30 z-0"></div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl flex flex-col md:flex-row items-center md:items-start gap-12">

        {/* Left - Login Section */}
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3">
              <img src="/assets/sq_logo.jpg" alt="Freshsnapp Logo" className="w-10 h-10 rounded-lg object-cover" />
              <h1 className="text-3xl font-bold text-white">Freshsnapp</h1>
            </div>
            <p className="text-slate-400 mt-2">Sign in to continue your freshness analysis.</p>
          </div>

          <div className="bg-slate-800/50 rounded-2xl shadow-2xl p-8 border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Login</h2>

            {error && (
              <div className="bg-red-900/50 text-red-400 p-3 rounded-lg mb-4 text-center font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-400" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 mt-1 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-400" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 mt-1 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                  required
                  disabled={isLoading}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-500 text-white py-3 font-bold rounded-lg hover:bg-green-600 transition-colors shadow-md disabled:bg-green-500/50 disabled:cursor-not-allowed flex items-center justify-center"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  "Login"
                )}
              </button>
            </form>

            <div className="my-6 flex items-center">
              <div className="flex-grow border-t border-slate-700"></div>
              <span className="mx-4 text-slate-500 text-sm">OR</span>
              <div className="flex-grow border-t border-slate-700"></div>
            </div>

            <button
              onClick={handleGoogleLogin}
              className="w-full bg-slate-700/50 text-slate-200 py-3 font-bold rounded-lg hover:bg-slate-600/50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              aria-label="Login with Google"
              disabled={isLoading}
            >
              <GoogleIcon />
              Sign in with Google
            </button>
          </div>
        </div>

        {/* Right - Illustration / Branding */}
        <div className="hidden md:flex flex-1 items-center justify-center">
          <img
            src="/assets/illustration.png"
            className="max-w-md opacity-80"
            alt="Illustration"
          />
        </div>

      </div>
    </div>
  );
}
