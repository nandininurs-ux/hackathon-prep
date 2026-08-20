
import { useState } from "react";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      setMessage(`Account created! Welcome, ${userCredential.user.email}`);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Create account</h1>
        <p className="text-gray-500 text-sm mb-6">Sign up to get started</p>

        <form className="flex flex-col gap-4" onSubmit={handleSignup}>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 active:scale-95 transition mt-2"
          >
            Sign Up
          </button>
        </form>

        {message && (
          <p className="text-sm text-center mt-4 text-gray-700">{message}</p>
        )}

        <p className="text-sm text-gray-500 mt-6 text-center">
          Already have an account? <span className="text-indigo-600 font-medium cursor-pointer hover:underline">Log in</span>
        </p>

      </div>
    </div>
  )
}

export default App