import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const body = {
      email: e.target[0].value,
      password: e.target[1].value,
    };

    try {
      const user = await axios.post("http://localhost:5000/userLogin", body);

      localStorage.setItem("token", user.data._id);
      localStorage.setItem("userName", user.data.name);

      toast.success(user.data.message, { theme: "dark" });

      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      toast.error(err.response.data.message, { theme: "dark" });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white w-[100vw]">
      <div className="w-[360px] bg-gray-900 border border-gray-800 rounded-xl p-8 shadow-lg">
        <h1 className="text-2xl font-semibold text-center mb-6">Login</h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="auth-input"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            required
          />

          <button className="bg-blue-600 hover:bg-blue-700 py-2 rounded-md font-medium transition">
            Log In
          </button>
        </form>

        <p className="mt-5 text-sm text-center text-gray-400">
          Don’t have an account?
          <Link to="/signup" className="text-blue-500 ml-1 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
