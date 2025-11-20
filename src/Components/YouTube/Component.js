import { useState } from "react";

const KEY = "AIzaSyD_O-e_zqkvjKxxaK2YFswUhf-5IlqokZ4"; 

export default function YouTube() {
    const [query, setQuery] = useState("");
    const [items, setItems] = useState([]);
    const [loading, setLoad] = useState(false);

    const search = async () => {
        if (!query.trim()) return;
        setLoad(true);
        const url = `https://www.googleapis.com/youtube/v3/search` +
            `?part=snippet&type=video&order=relevance&maxResults=5` +
            `&q=${encodeURIComponent(query)}&key=${KEY}`;

        const res = await fetch(url);
        const data = await res.json();
        setItems(data.items || []);
        setLoad(false);
    };

    return (
        <div style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>

            <input value={query} onChange={e => setQuery(e.target.value)}
                placeholder="np. React hooks" style={{ width: "70%" }} />
            <button onClick={search} disabled={loading}>Szukaj</button>

            {loading && <p>Loading…</p>}

            {items.map(v => (
                <div key={v.id.videoId} style={{ display: "flex", marginTop: 12 }}>
                    <a href={`https://youtu.be/${v.id.videoId}`} target="_blank" rel="noreferrer">
                        <img src={v.snippet.thumbnails.medium.url} alt="" width={120} />
                    </a>
                    <div style={{ marginLeft: 12 }}>
                        <a href={`https://youtu.be/${v.id.videoId}`} target="_blank" rel="noreferrer">
                            <b>{v.snippet.title}</b>
                        </a>
                        <p style={{ margin: 0, fontSize: 12, color: "#555" }}>{v.snippet.channelTitle}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}