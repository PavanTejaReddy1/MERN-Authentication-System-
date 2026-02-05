import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Logout() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");

    toast.success("Logged out successfully", {
      theme: "dark",
      autoClose: 1500,
    });

    setTimeout(() => navigate("/login"), 1000);
  }

  return (
    <button
      onClick={logout}
      className="absolute top-6 right-6 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md shadow transition"
    >
      Logout
    </button>
  );
}
