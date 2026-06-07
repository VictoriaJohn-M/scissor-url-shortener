import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

type LinkItem = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  expiresAt: any;
  id: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
};

function Dashboard() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "active">("all");

  useEffect(() => {
    const storedLinks = JSON.parse(localStorage.getItem("links") || "[]");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLinks(storedLinks);
  }, []);

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert("✅ Short link copied!");
  };

  const deleteLink = (id: string) => {
    if (!confirm("Delete this link?")) return;
    const updatedLinks = links.filter((link) => link.id !== id);
    setLinks(updatedLinks);
    localStorage.setItem("links", JSON.stringify(updatedLinks));
  };

  const filteredLinks = links
    .filter((link) => {
      const matchesSearch = 
        link.originalUrl.toLowerCase().includes(searchTerm.toLowerCase()) ||
        link.shortUrl.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    })
    .filter((link) => filter === "all" || !link.expiresAt); // simple active filter

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-5xl font-bold mb-2">Your Links</h1>
              <p className="text-gray-600">Manage and track all your shortened URLs</p>
            </div>
            <Link
              to="/create"
              className="mt-4 md:mt-0 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
            >
              + New Link
            </Link>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <input
              type="text"
              placeholder="Search links..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as "all" | "active")}
              className="border border-gray-300 rounded-xl px-5 py-3 focus:outline-none"
            >
              <option value="all">All Links</option>
              <option value="active">Active Only</option>
            </select>
          </div>

          {filteredLinks.length === 0 ? (
            <div className="bg-white rounded-2xl shadow p-12 text-center">
              <p className="text-2xl text-gray-400">No matching links found</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredLinks.map((link) => (
                <div
                  key={link.id}
                  className="bg-white border border-gray-100 rounded-2xl shadow-md p-6 hover:shadow-xl transition-all"
                >
                  {/* ... same card content as previous version ... */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Short URL</p>
                      <a
                        href={`/${link.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 font-medium break-all hover:underline"
                      >
                        {link.shortUrl}
                      </a>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">Active</span>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm text-gray-500">Original URL</p>
                    <p className="text-sm text-gray-700 line-clamp-2 break-all">
                      {link.originalUrl}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-gray-500">CLICKS</p>
                      <p className="text-3xl font-bold text-blue-600">{link.clicks}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">CREATED</p>
                      <p className="font-medium">
                        {new Date(link.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => copyToClipboard(link.shortUrl)}
                      className="flex-1 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
                    >
                      Copy
                    </button>
                    <button
                      onClick={() => deleteLink(link.id)}
                      className="flex-1 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;