import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const body = {
      "email" : e.target[0].value,
      "password" : e.target[1].value
    }

    try {
      const user = await axios.post("http://localhost:5000/userLogin", body)

      toast.success(user.data.message, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });

      localStorage.setItem("token", user.data._id);

      setTimeout(()=>{
        navigate("/");
      },1000)

    } catch(err) {
      toast.error(err.response.data.message, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
    
  }

  return (
    <div className="h-screen w-screen flex justify-center items-center bg-black text-white">
      <div className="flex justify-center items-center gap-10">
        <img src="image.png" className="h-[500px]" />
        <div className="text-center">
          <h1 className="text-3xl mb-5">Instagram</h1>
          <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <input type="email" placeholder="Enter the email" className="bg-[#141313] text-white p-2 w-[300px] text-base rounded border border-gray-500" required />
            <input type="password" placeholder="Enter the password" className="bg-[#141313] text-white p-2 w-[300px] text-base rounded border border-gray-500" required />
            <input type="submit" value="Log in" className="bg-[#3441AF] p-2 text-base rounded cursor-pointer hover:opacity-80" />
          </form>
          <div className="flex flex-col gap-5 mt-6">
            <p className="text-gray-400">OR</p>
            <a href="#" className="text-[#0095F6] hover:underline">Log in with Facebook</a>
            <a href="#" className="hover:underline">Forget password?</a>
            <p className="text-gray-300">Don't have an account?<Link to="/signup" className="text-[#707BBD] ml-1 hover:underline" href="#">Sign up</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
