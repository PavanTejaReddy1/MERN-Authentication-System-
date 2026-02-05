import Logout from "../Components/Logout";

export default function Home() {
  const name = localStorage.getItem("userName");

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-950 text-white w-[100vw]">
      <Logout />

      <div className="bg-gray-900 border border-gray-800 rounded-xl px-10 py-8 shadow-lg text-center">
        <h1 className="text-3xl font-semibold mb-2">
          Welcome{name ? `, ${name}` : ""}
        </h1>
        <p className="text-gray-400">
          You are logged in successfully
        </p>
      </div>
    </div>
  );
}
