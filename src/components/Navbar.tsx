import { Link } from "react-router-dom";

function Navbar() {
  const isLoggedIn =
    localStorage.getItem("user");

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-extrabold text-blue-600"
        >
          ✂️ Scissor
        </Link>

        <div className="flex items-center gap-6">

          <Link
            to="/create"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Create Link
          </Link>

          <Link
            to="/dashboard"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/analytics"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Analytics
          </Link>

          {!isLoggedIn && (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}

          {isLoggedIn && (
            <button
              onClick={() => {
                localStorage.removeItem("user");
                window.location.href = "/";
              }}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;