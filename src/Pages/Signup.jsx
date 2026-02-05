import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Signup() {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const body = {
      name: e.target[0].value,
      email: e.target[1].value,
      phoneNumber: e.target[2].value,
      password: e.target[3].value,
    };

    try {
      const user = await axios.post("http://localhost:5000/createUser", body);
      toast.success(user.data.message, { theme: "dark" });
      navigate("/login");
    } catch (err) {
      toast.error(err.response.data.message, { theme: "dark" });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white w-[100vw]">
      <div className="w-[380px] bg-gray-900 border border-gray-800 rounded-xl p-8 shadow-lg">
        <h1 className="text-2xl font-semibold text-center mb-6">
          Create Account
        </h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input className="auth-input" placeholder="Name" required />
          <input className="auth-input" placeholder="Email" required />
          <input className="auth-input" placeholder="Phone number" required />
          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            required
          />

          <button className="bg-indigo-600 hover:bg-indigo-700 py-2 rounded-md font-medium transition">
            Sign Up
          </button>
        </form>

        <p className="mt-5 text-sm text-center text-gray-400">
          Already have an account?
          <Link to="/login" className="text-blue-500 ml-1 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
