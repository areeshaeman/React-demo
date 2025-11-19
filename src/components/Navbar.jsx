import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#0D0D0D] text-white py-4 px-6 flex justify-between items-center  ">
      <h1 className="text-xl font-bold">React Demo</h1>

      <div  className="flex gap-3">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>
        <Link to="/counter" className="hover:text-gray-200">
          Counter
        </Link>
      </div>

      <div className="flex gap-6">
        <div>
          <Link to="/login" className="hover:text-gray-200">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
