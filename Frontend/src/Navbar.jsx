import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          💼 JobPortal
        </Link>

        {/* Navigation */}
        <div className="flex gap-8">

          <Link
            to="/"
            className="hover:text-gray-200 transition"
          >
            Home
          </Link>

          <Link
            to="/jobs"
            className="hover:text-gray-200 transition"
          >
            Jobs
          </Link>

          <Link to="/add-job">
            Add Job
          </Link>

        </div>

        {/* Authentication */}

        <div className="flex gap-4">

          <Link
            to="/login"
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-blue-600"
          >
            Signup
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;