import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Logout() {
    const navigate = useNavigate();
    
    function logout() {
        localStorage.removeItem("token");
        
        toast.success("Logout successful.", {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });

        setTimeout(()=>{
            navigate("/login");
        }, 1000);
    }

  return (
    <div>
        <button class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded absolute right-10 top-10" onClick={logout}>Log out</button> 
    </div>
  )
}
