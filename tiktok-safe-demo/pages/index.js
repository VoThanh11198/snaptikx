import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [embedHtml, setEmbedHtml] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    if (!url.includes("tiktok.com")) {
      alert("Vui lòng nhập link TikTok hợp lệ");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`
      );
      const data = await res.json();
      setEmbedHtml(data.html || "");
    } catch (err) {
      alert("Không thể lấy thông tin video");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>TikTok Video Viewer (Safe Demo)</h1>
      <input
        type="text"
        placeholder="Dán link TikTok..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />
      <button
        onClick={handleFetch}
        style={{ marginLeft: "10px", padding: "8px 16px" }}
      >
        {loading ? "Đang tải..." : "Xem Video"}
      </button>

      {embedHtml && (
        <div style={{ marginTop: "20px" }}>
          <div dangerouslySetInnerHTML={{ __html: embedHtml }} />
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "10px",
              padding: "8px 16px",
              background: "#25F4EE",
              color: "#000",
              borderRadius: "4px",
              textDecoration: "none",
            }}
          >
            Tải thủ công
          </a>
        </div>
      )}
    </div>
  );
}
