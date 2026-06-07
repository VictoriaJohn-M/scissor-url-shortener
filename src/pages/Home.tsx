import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">

        {/* HERO */}

        <section className="max-w-7xl mx-auto px-6 py-24 text-center">

          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            🚀 Trusted by 10,000+ users worldwide
          </div>

          <h1 className="mt-8 text-6xl md:text-7xl font-extrabold leading-tight max-w-5xl mx-auto">
            Shorten URLs.
            <span className="text-blue-600">
              {" "}Generate QR Codes.
            </span>

            <br />

            Track Analytics.
          </h1>

          <p className="mt-8 text-xl text-gray-600 max-w-3xl mx-auto">
            Scissor helps businesses,
            creators and teams transform
            long URLs into short, beautiful
            links with built-in QR codes
            and analytics.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              to="/create"
              className="px-8 py-4 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 hover:scale-105 transition"
            >
              Create Short Link
            </Link>

            <Link
              to="/dashboard"
              className="px-8 py-4 border border-gray-300 rounded-xl hover:bg-white hover:scale-105 transition"
            >
              View Dashboard
            </Link>

          </div>

        </section>

        {/* STATS */}

        <section className="max-w-6xl mx-auto px-6 pb-20">

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white rounded-2xl shadow p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <h3 className="text-4xl font-bold text-blue-600">
                10K+
              </h3>

              <p className="mt-2 text-gray-600">
                Active Users
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <h3 className="text-4xl font-bold text-green-600">
                500K+
              </h3>

              <p className="mt-2 text-gray-600">
                Links Created
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <h3 className="text-4xl font-bold text-purple-600">
                2M+
              </h3>

              <p className="mt-2 text-gray-600">
                Clicks Tracked
              </p>

            </div>

          </div>

        </section>

        {/* FEATURES */}

        <section className="max-w-6xl mx-auto px-6 pb-24">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Scissor?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer">

              <div className="text-4xl mb-4">
                🔗
              </div>

              <h3 className="text-xl font-bold mb-3">
                URL Shortening
              </h3>

              <p className="text-gray-600">
                Generate short, memorable
                links in seconds.
              </p>

            </div>

            <div className="bg-white p-8 rounded-2xl shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer">

              <div className="text-4xl mb-4">
                📱
              </div>

              <h3 className="text-xl font-bold mb-3">
                QR Codes
              </h3>

              <p className="text-gray-600">
                Download QR codes instantly
                for every link.
              </p>

            </div>

            <div className="bg-white p-8 rounded-2xl shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer">

              <div className="text-4xl mb-4">
                📊
              </div>

              <h3 className="text-xl font-bold mb-3">
                Analytics
              </h3>

              <p className="text-gray-600">
                Monitor engagement and
                track clicks effortlessly.
              </p>

            </div>

          </div>

        </section>

      </div>

      <Footer />
    </>
  );
}

export default Home;