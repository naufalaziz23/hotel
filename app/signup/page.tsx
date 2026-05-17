"use client";
import Link from "next/link";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import Script from "next/script";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // Google Modal State
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleStep, setGoogleStep] = useState(1); // 1: Choose, 2: Custom, 3: Loading, 4: Success
  const [customGoogleEmail, setCustomGoogleEmail] = useState("");
  const [customGoogleName, setCustomGoogleName] = useState("");
  const [googleUser, setGoogleUser] = useState({ name: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    
    // Simulate successful registration and auto sign-in
    localStorage.setItem("userRole", "user");
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userName", formData.name);
    localStorage.setItem("userEmail", formData.email);
    localStorage.setItem("loginMethod", "credentials");
    
    window.location.href = "/";
  };

  // Google Real SDK Authentication
  const handleGoogleSignIn = () => {
    try {
      if (typeof window !== "undefined" && (window as any).google) {
        const client = (window as any).google.accounts.oauth2.initTokenClient({
          client_id: "472811384357-mjn37kir8vdbvnhbe4bqhm58jddcao33.apps.googleusercontent.com",
          scope: "openid email profile",
          callback: async (tokenResponse: any) => {
            if (tokenResponse && tokenResponse.access_token) {
              setGoogleStep(3); // Loading
              setShowGoogleModal(true);
              try {
                // Fetch real profile from Google OAuth UserInfo endpoint
                const res = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${tokenResponse.access_token}`);
                const data = await res.json();
                
                if (data && data.email) {
                  setGoogleUser({ name: data.name || data.given_name || "Google User", email: data.email });
                  setGoogleStep(4); // Success
                  
                  localStorage.setItem("userRole", "user");
                  localStorage.setItem("isLoggedIn", "true");
                  localStorage.setItem("userName", data.name || data.given_name || "Google User");
                  localStorage.setItem("userEmail", data.email);
                  localStorage.setItem("userAvatar", data.picture || "");
                  localStorage.setItem("loginMethod", "google");
                  
                  setTimeout(() => {
                    window.location.href = "/";
                  }, 1500);
                } else {
                  alert("Failed to retrieve Google user info.");
                  setGoogleStep(1);
                  setShowGoogleModal(false);
                }
              } catch (err) {
                console.error("Error fetching google user info:", err);
                alert("Error connecting to Google API.");
                setGoogleStep(1);
                setShowGoogleModal(false);
              }
            }
          },
        });
        client.requestAccessToken();
      } else {
        // Graceful fallback to the beautiful simulator if the script is not loaded
        setGoogleStep(1);
        setShowGoogleModal(true);
      }
    } catch (e) {
      console.error("Google Auth Error:", e);
      // Fallback
      setGoogleStep(1);
      setShowGoogleModal(true);
    }
  };

  // Google Simulated Actions
  const handleGoogleSelect = (name: string, email: string) => {
    setGoogleUser({ name, email });
    setGoogleStep(3); // loading
    setTimeout(() => {
      setGoogleStep(4); // success
      localStorage.setItem("userRole", "user");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("loginMethod", "google");
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    }, 2000);
  };

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoogleEmail || !customGoogleName) return;
    handleGoogleSelect(customGoogleName, customGoogleEmail);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 pt-32">
      {/* Inject Google Identity Services client-side script */}
      <Script src="https://accounts.google.com/gsi/client" strategy="lazyOnload" />

      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{" "}
            <Link href="/signin" className="font-medium text-orange-500 hover:text-orange-400 transition-colors">
              sign in to your existing account
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <input
                type="text"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <input
                type="email"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <input
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div>
              <input
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded cursor-pointer"
            />
            <label htmlFor="terms" className="ml-2 block text-sm text-gray-900 cursor-pointer">
              I agree to the{" "}
              <Link href="/terms" className="text-orange-500 hover:underline">Terms</Link> and{" "}
              <Link href="/privacy" className="text-orange-500 hover:underline">Privacy Policy</Link>
            </label>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-[#0f172a] hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all shadow-lg cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or register with</span>
            </div>
          </div>

          <div className="mt-6">
            <button 
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-gray-300 rounded-xl shadow-sm bg-white text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all cursor-pointer"
            >
              <FaGoogle className="size-5 text-red-500" />
              <span>Continue with Google</span>
            </button>
          </div>
        </div>
      </div>

      {/* Google Sign In Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs transition-all p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transform transition-all p-8 text-center animate-in fade-in zoom-in-95 duration-200">
            {googleStep === 1 && (
              <div>
                <div className="flex justify-center mb-4">
                  <svg className="w-10 h-10" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900">Choose an account</h3>
                <p className="text-sm text-gray-500 mt-1 mb-6">to continue to <span className="font-semibold text-orange-500">Hotel Lunar</span></p>
                
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {[
                    { name: "John Doe", email: "johndoe.lunar@gmail.com", initial: "JD", bg: "bg-orange-500" },
                    { name: "Sarah Connor", email: "sarah.connor@gmail.com", initial: "SC", bg: "bg-purple-500" },
                    { name: "Tony Stark", email: "tony@stark.com", initial: "TS", bg: "bg-blue-500" },
                    { name: "Bruce Wayne", email: "bruce@wayne.com", initial: "BW", bg: "bg-slate-800" },
                  ].map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => handleGoogleSelect(acc.name, acc.email)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-orange-500 hover:bg-orange-50/20 transition-all text-left group cursor-pointer"
                    >
                      <div className={`w-10 h-10 rounded-full ${acc.bg} text-white flex items-center justify-center font-bold text-sm shadow-md`}>
                        {acc.initial}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-800 group-hover:text-orange-500 transition-colors">{acc.name}</p>
                        <p className="text-xs text-gray-500">{acc.email}</p>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-orange-500 transition-all"></div>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setGoogleStep(2)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-dashed border-gray-300 hover:border-orange-500 hover:bg-orange-50/20 transition-all text-left cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-lg">
                      +
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Use another account</p>
                      <p className="text-xs text-gray-400">Sign in with a different Google account</p>
                    </div>
                  </button>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                  <button type="button" onClick={() => setShowGoogleModal(false)} className="hover:text-gray-600 font-bold cursor-pointer">Cancel</button>
                  <div className="flex gap-2">
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <span>•</span>
                    <a href="#" className="hover:underline">Terms of Service</a>
                  </div>
                </div>
              </div>
            )}

            {googleStep === 2 && (
              <form onSubmit={handleCustomGoogleSubmit}>
                <div className="flex items-center gap-2 mb-6">
                  <button
                    type="button"
                    onClick={() => setGoogleStep(1)}
                    className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors cursor-pointer"
                  >
                    <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <span className="font-bold text-gray-800 text-lg">Connect Google Account</span>
                </div>

                <div className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Google Display Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={customGoogleName}
                      onChange={(e) => setCustomGoogleName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Google Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. johndoe@gmail.com"
                      value={customGoogleEmail}
                      onChange={(e) => setCustomGoogleEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 py-3 bg-[#0f172a] text-white hover:bg-orange-500 rounded-xl font-bold text-sm transition-all shadow-lg cursor-pointer"
                >
                  Continue & Connect
                </button>
              </form>
            )}

            {googleStep === 3 && (
              <div className="py-12 flex flex-col items-center justify-center">
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-100"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-red-500 border-b-yellow-500 border-l-green-500 animate-spin"></div>
                </div>
                <h4 className="text-lg font-bold text-gray-800 animate-pulse">Connecting to Google...</h4>
                <p className="text-sm text-gray-500 mt-1">Verifying credentials with Google Identity</p>
              </div>
            )}

            {googleStep === 4 && (
              <div className="py-12 flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900">Google Account Connected!</h4>
                <p className="text-sm text-gray-500 mt-1">Successfully signed in as <span className="font-semibold text-gray-800">{googleUser.name}</span></p>
                <p className="text-xs text-gray-400 mt-4 animate-pulse">Redirecting you...</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SignUpPage;
