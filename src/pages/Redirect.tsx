import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Redirect() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const links = JSON.parse(localStorage.getItem("links") || "[]");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const link = links.find((l: any) => l.id === slug);

    if (link) {
      // Track click
      link.clicks = (link.clicks || 0) + 1;
      localStorage.setItem("links", JSON.stringify(links));

      // Real redirect
      window.location.href = link.originalUrl;
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
      navigate("/404", { replace: true });
    }
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Redirecting...</p>
      </div>
    );
  }

  return null;
}

export default Redirect;