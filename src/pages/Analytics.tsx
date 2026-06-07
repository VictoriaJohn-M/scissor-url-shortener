import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type LinkItem = {
  id: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
};

function Analytics() {
  const [links, setLinks] = useState<LinkItem[]>([]);

  useEffect(() => {
    const storedLinks = JSON.parse(localStorage.getItem("links") || "[]");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLinks(storedLinks);
  }, []);

  const totalClicks = links.reduce((sum, link) => sum + (link.clicks || 0), 0);
  const totalLinks = links.length;

  const chartData = links
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 8)
    .map((link) => ({
      name: link.id.length > 8 ? link.id.substring(0, 8) + "..." : link.id,
      clicks: link.clicks || 0,
    }));

  const pieData = [
    { name: "With Clicks", value: links.filter((l) => l.clicks > 0).length },
    { name: "No Clicks", value: links.filter((l) => l.clicks === 0).length },
  ];

  const COLORS = ["#3b82f6", "#94a3b8"];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600 mb-10">Track performance of all your links</p>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl shadow p-8">
              <p className="text-gray-500">Total Links</p>
              <p className="text-5xl font-bold text-blue-600 mt-2">{totalLinks}</p>
            </div>
            <div className="bg-white rounded-2xl shadow p-8">
              <p className="text-gray-500">Total Clicks</p>
              <p className="text-5xl font-bold text-purple-600 mt-2">{totalClicks}</p>
            </div>
            <div className="bg-white rounded-2xl shadow p-8">
              <p className="text-gray-500">Average Clicks</p>
              <p className="text-5xl font-bold text-emerald-600 mt-2">
                {totalLinks ? Math.round(totalClicks / totalLinks) : 0}
              </p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid md:grid-cols-5 gap-6">
            {/* Line Chart */}
            <div className="md:col-span-3 bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold mb-6">Top Performing Links</h2>
              {chartData.length > 0 ? (
                <div style={{ height: 380 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="clicks"
                        stroke="#3b82f6"
                        strokeWidth={4}
                        dot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-center text-gray-400 py-20">No data yet</p>
              )}
            </div>

            {/* Pie Chart */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold mb-6">Click Distribution</h2>
              <div style={{ height: 380 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={130}
                      dataKey="value"
                    >
                      {pieData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Links List */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">All Links Performance</h2>
            <div className="space-y-4">
              {links.length === 0 ? (
                <p className="text-center py-12 text-gray-400">Create some links to see analytics</p>
              ) : (
                links.map((link) => (
                  <div key={link.id} className="bg-white rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex-1">
                      <a href={`/${link.id}`} target="_blank" rel="noreferrer" className="font-medium text-blue-600 hover:underline break-all">
                        {link.shortUrl}
                      </a>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-1">{link.originalUrl}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-blue-600">{link.clicks}</p>
                      <p className="text-xs text-gray-500">clicks</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Analytics;