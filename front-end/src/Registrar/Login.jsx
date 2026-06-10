import { useState } from "react";
import axios from "axios";

function Login() {
  const [studentId, setStudentId] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        studentId,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-sky-500 p-6">
      <div className="glass w-full max-w-md rounded-3xl p-10 shadow-2xl">
        <h1 className="text-4xl font-black text-center text-primary">
          Student Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-6 mt-10">
          <input
            type="text"
            placeholder="Student ID"
            className="w-full px-5 py-4 rounded-2xl border focus:ring-4 focus:ring-blue-200 outline-none"
            onChange={(e) => setStudentId(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-5 py-4 rounded-2xl border focus:ring-4 focus:ring-blue-200 outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold hover:bg-blue-800 transition-all">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
