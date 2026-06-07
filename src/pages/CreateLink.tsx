import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import Navbar from "../components/Navbar";
import { shortenUrl, type Link } from "../services/urlService";

function CreateLink() {
  const [url, setUrl] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [shortLink, setShortLink] = useState("");
  const [generatedLink, setGeneratedLink] = useState<Link | null>(null);
  const [qrColor, setQrColor] = useState("#000000");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!url) return;

    const result = shortenUrl(url, customSlug);
    if (!result) return;

    const existingLinks: Link[] = JSON.parse(localStorage.getItem("links") || "[]");

    if (existingLinks.some((l) => l.id === result.id)) {
      alert("This custom slug is already taken!");
      return;
    }

    existingLinks.push(result);
    localStorage.setItem("links", JSON.stringify(existingLinks));

    setShortLink(result.shortUrl);
    setGeneratedLink(result);
    setUrl("");
    setCustomSlug("");
  };

  const downloadQRCode = () => {
    const svg = document.querySelector("svg");
    if (!svg || !generatedLink) return;

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const qrUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = qrUrl;
    link.download = `scissor-${generatedLink.id}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(qrUrl);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex justify-center pt-16 px-4">
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-4xl font-bold mb-2">Create Short Link</h1>
          <p className="text-gray-500 mb-6">Transform long URLs instantly.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="url"
              placeholder="Enter long URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Custom slug (optional)"
              value={customSlug}
              onChange={(e) => setCustomSlug(e.target.value)}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* QR Color Picker */}
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700">QR Code Color:</label>
              <input
                type="color"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="w-12 h-10 border-0 p-1 rounded cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Shorten URL
            </button>
          </form>

          {shortLink && generatedLink && (
            <div className="mt-8 border rounded-xl p-6 bg-gray-50 text-center">
              <h3 className="font-bold text-lg mb-3">Your Short URL</h3>
              <a
                href={shortLink}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 break-all block mb-6 font-medium"
              >
                {shortLink}
              </a>

              <div className="flex justify-center mb-6">
                <QRCodeSVG
                  value={shortLink}
                  size={180}
                  fgColor={qrColor}
                />
              </div>

              <button
                onClick={downloadQRCode}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Download QR Code
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default CreateLink;