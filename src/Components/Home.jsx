import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
      <h1 className="text-3xl font-bold mb-4">Home Page</h1>

      <NavLink
        to="/login"
        className="bg-blue-500 text-white px-6 py-2 rounded"
      >
        Go to Login
      </NavLink>
    </div>
  );
};

export default Home;
