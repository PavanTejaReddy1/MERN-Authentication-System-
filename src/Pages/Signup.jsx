import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Signup() {
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        const body = {
            "name" : e.target[0].value,
            "email" : e.target[1].value,
            "phoneNumber" : e.target[2].value,
            "password" : e.target[3].value
        }

        try {
            const user = await axios.post("http://localhost:5000/createUser", body)
            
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

            navigate("/login");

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
    <div className="flex flex-col justify-start text-center">
        <h1 className="m-10 text-4xl font-bold">Sign up for Instagram</h1>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter the name" className="bg-[#141313] p-2 text-xxl rounded-sm text-white"/>
            <input type="email" placeholder="Enter the email" className="bg-[#141313] p-2 text-xxl rounded-sm text-white"/>
            <input type="number" placeholder="Enter the phone number" className="bg-[#141313] p-2 text-xxl rounded-sm text-white"/>
            <input type="password" placeholder="Enter the password" className="bg-[#141313] p-2 text-xxl rounded-sm text-white"/>
            <input type="submit" class="bg-[#3846B5] text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-2 py-2 focus:outline-none pointer" value="Sign Up" />
        </form>
        <Link to="/login" href="" className="mt-10 text-[#708DFF] text-lg m-5">Log in to existing account</Link>
    </div>
   );
}
