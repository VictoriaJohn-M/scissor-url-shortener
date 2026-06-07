import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold mb-4">
              ✂️ Scissor
            </h2>

            <p className="text-slate-300">
              Simplifying URL management with
              shortening, QR code generation,
              and analytics.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2">

              <Link
                to="/"
                className="text-slate-300 hover:text-white"
              >
                Home
              </Link>

              <Link
                to="/create"
                className="text-slate-300 hover:text-white"
              >
                Create Link
              </Link>

              <Link
                to="/dashboard"
                className="text-slate-300 hover:text-white"
              >
                Dashboard
              </Link>

              <Link
                to="/analytics"
                className="text-slate-300 hover:text-white"
              >
                Analytics
              </Link>

            </div>

          </div>

          {/* Credits */}

          <div>

            <h3 className="font-semibold mb-4">
              Built With
            </h3>

            <p className="text-slate-300">
              React • TypeScript • TailwindCSS
            </p>

            <p className="text-slate-300 mt-2">
              QR Code Generation • Analytics
            </p>

          </div>

        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-slate-400">

          © {new Date().getFullYear()} Scissor.
          Built with ❤️ by Victoria John.

        </div>

      </div>

    </footer>
  );
}

export default Footer;