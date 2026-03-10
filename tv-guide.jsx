import { useState, useRef } from "react";

const defaultChannels = [
  { id: 1, name: "CNN", bg: "#cc0000", text: "CNN", active: true },
  { id: 2, name: "AccuWeather", bg: "#f5a623", text: "☀️", active: false },
  { id: 3, name: "B&B Fires", bg: "#1a1a2e", text: "🔥", active: false },
  { id: 4, name: "RYZ", bg: "#2d2d2d", text: "RYZ", active: false },
  { id: 5, name: "ESPN HD", bg: "#cc0000", text: "ESPN", active: false },
  { id: 6, name: "Paramount", bg: "#0033a0", text: "⛰️", active: false },
  { id: 7, name: "AMC", bg: "#111", text: "AMC", active: false },
];

const defaultFeatured = {
  title: "CNN NewsNight With Abby Phillip",
  subtitle: "TV Show · News · S2026 E39",
  badge: "LIVE",
  timeLeft: "32m left",
  image: null,
  ticker: "TUCKER INVITES CHRISTIAN NATIONALIST TO PREACH AT PENTAGON",
};

const defaultSidecards = [
  { id: 1, title: "Fox Weather @ Night", badge: "LIVE", image: null, color: "#1a3a6e" },
  { id: 2, title: "20/20", badge: "LIVE", image: null, color: "#1a1a2e" },
  { id: 3, title: "Karamo", badge: "LIVE", image: null, color: "#1a4a1a" },
];

const defaultGlance = [
  { id: 1, title: "Succession", image: null, color: "#2a1a3a" },
  { id: 2, title: "The Bear", image: null, color: "#3a2a1a" },
  { id: 3, title: "Shrinking", image: null, color: "#1a3a2a" },
  { id: 4, title: "Severance", image: null, color: "#1a2a3a" },
  { id: 5, title: "Andor", image: null, color: "#2a1a1a" },
];

function EditOverlay({ onEdit, children, label }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      style={{ position: "relative", cursor: "pointer" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onEdit}
    >
      {children}
      {hover && (
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(0,120,255,0.35)",
          border: "2px solid #3b82f6",
          borderRadius: 6,
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 10,
          backdropFilter: "blur(1px)",
        }}>
          <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, letterSpacing: 1, textShadow: "0 1px 4px #000" }}>✏️ {label}</span>
        </div>
      )}
    </div>
  );
}

function ImageUpload({ onImage, children, style }) {
  const ref = useRef();
  return (
    <>
      <input ref={ref} type="file" accept="image/*" style={{ display: "none" }}
        onChange={e => {
          const f = e.target.files[0];
          if (f) { const url = URL.createObjectURL(f); onImage(url); }
        }} />
      <div style={style} onClick={() => ref.current.click()}>{children}</div>
    </>
  );
}

function TextEdit({ value, onChange, style, multiline }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  if (editing) {
    const props = {
      autoFocus: true,
      value: draft,
      onChange: e => setDraft(e.target.value),
      onBlur: () => { onChange(draft); setEditing(false); },
      onKeyDown: e => { if (e.key === "Enter" && !multiline) { onChange(draft); setEditing(false); } },
      style: {
        ...style,
        background: "rgba(0,0,0,0.8)",
        border: "2px solid #3b82f6",
        color: "#fff",
        outline: "none",
        borderRadius: 4,
        padding: "2px 6px",
        minWidth: 80,
        resize: "none",
      }
    };
    return multiline ? <textarea rows={2} {...props} /> : <input {...props} />;
  }
  return (
    <span style={{ ...style, cursor: "text", borderBottom: "1px dashed rgba(255,255,255,0.3)" }}
      onClick={() => { setDraft(value); setEditing(true); }}
      title="Click to edit"
    >{value}</span>
  );
}

export default function TVGuide() {
  const [channels, setChannels] = useState(defaultChannels);
  const [featured, setFeatured] = useState(defaultFeatured);
  const [sidecards, setSidecards] = useState(defaultSidecards);
  const [glance, setGlance] = useState(defaultGlance);
  const [time] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase();
  });
  const [activeChannel, setActiveChannel] = useState(0);

  const updateSidecard = (id, key, val) =>
    setSidecards(s => s.map(c => c.id === id ? { ...c, [key]: val } : c));
  const updateGlance = (id, key, val) =>
    setGlance(g => g.map(c => c.id === id ? { ...c, [key]: val } : c));

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0a1628 0%, #0d1f3c 40%, #091422 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#fff",
      padding: "28px 36px 36px",
      userSelect: "none",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 28, fontWeight: 300, letterSpacing: -0.5 }}>
          <span style={{ fontWeight: 700 }}>Your TV</span> at {time}
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: "#fff" }}>DIRECTV</div>
      </div>

      {/* Channel Row */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
        {channels.map((ch, i) => (
          <div key={ch.id}
            onClick={() => setActiveChannel(i)}
            style={{
              minWidth: 110, height: 64, borderRadius: 8,
              background: i === activeChannel ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)",
              border: i === activeChannel ? "2px solid #3b82f6" : "2px solid transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", transition: "all 0.15s", flexShrink: 0,
              boxShadow: i === activeChannel ? "0 0 16px rgba(59,130,246,0.4)" : "none",
            }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: i === activeChannel ? "#fff" : "#aaa" }}>
              <TextEdit value={ch.text} onChange={v => setChannels(cs => cs.map((c, j) => j === i ? { ...c, text: v } : c))}
                style={{ fontSize: 16, fontWeight: 800, color: i === activeChannel ? "#fff" : "#aaa" }} />
            </span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ display: "flex", gap: 20, marginBottom: 24 }}>

        {/* Featured Card */}
        <div style={{ flex: "0 0 520px", position: "relative", borderRadius: 10, overflow: "hidden", background: "#111" }}>
          {/* Image Area */}
          <ImageUpload onImage={url => setFeatured(f => ({ ...f, image: url }))}
            style={{ position: "relative", cursor: "pointer" }}>
            <div style={{
              width: "100%", height: 320,
              background: featured.image
                ? `url(${featured.image}) center/cover no-repeat`
                : "linear-gradient(135deg, #1a2a4a 0%, #2a1a3a 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {!featured.image && (
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>🎬</div>
                  Click to upload image
                </div>
              )}
              {/* NEW badge */}
              <div style={{
                position: "absolute", top: 12, left: 12,
                background: "#22c55e", color: "#fff", fontSize: 11, fontWeight: 800,
                padding: "3px 8px", borderRadius: 4, letterSpacing: 1,
              }}>NEW</div>
            </div>

            {/* Ticker */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)",
              padding: "6px 14px", display: "flex", alignItems: "center", gap: 10
            }}>
              <span style={{ background: "#cc0000", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 3 }}>LIVE</span>
              <TextEdit value={featured.ticker}
                onChange={v => setFeatured(f => ({ ...f, ticker: v }))}
                style={{ fontSize: 12, color: "#fff", flex: 1 }} />
            </div>
          </ImageUpload>

          {/* Info below image */}
          <div style={{ padding: "12px 14px", background: "rgba(0,0,0,0.6)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ background: "#22c55e", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 3 }}>LIVE</span>
              <TextEdit value={featured.timeLeft} onChange={v => setFeatured(f => ({ ...f, timeLeft: v }))}
                style={{ fontSize: 12, color: "#ccc" }} />
            </div>
            <TextEdit value={featured.title} onChange={v => setFeatured(f => ({ ...f, title: v }))} multiline
              style={{ display: "block", fontSize: 20, fontWeight: 700, lineHeight: 1.2, marginBottom: 4 }} />
            <TextEdit value={featured.subtitle} onChange={v => setFeatured(f => ({ ...f, subtitle: v }))}
              style={{ fontSize: 12, color: "#9ca3af" }} />
          </div>
        </div>

        {/* Right: More Like Section */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, color: "#9ca3af", marginBottom: 14, fontStyle: "italic" }}>
            More like "<TextEdit value={featured.title} onChange={v => setFeatured(f => ({ ...f, title: v }))}
              style={{ fontSize: 14, color: "#9ca3af", fontStyle: "italic" }} />"
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {sidecards.map(card => (
              <div key={card.id} style={{ flex: 1, borderRadius: 8, overflow: "hidden", position: "relative" }}>
                <ImageUpload onImage={url => updateSidecard(card.id, "image", url)}
                  style={{ cursor: "pointer" }}>
                  <div style={{
                    height: 180,
                    background: card.image ? `url(${card.image}) center/cover no-repeat` : `linear-gradient(160deg, ${card.color}, #111)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    position: "relative",
                  }}>
                    {!card.image && (
                      <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, textAlign: "center" }}>
                        <div style={{ fontSize: 22 }}>📺</div>
                        Upload
                      </div>
                    )}
                    <div style={{
                      position: "absolute", bottom: 8, left: 8,
                      background: "#22c55e", color: "#fff", fontSize: 10, fontWeight: 700,
                      padding: "2px 7px", borderRadius: 3, letterSpacing: 1,
                    }}>LIVE</div>
                  </div>
                </ImageUpload>
                <div style={{ padding: "6px 8px", background: "rgba(0,0,0,0.5)" }}>
                  <TextEdit value={card.title} onChange={v => updateSidecard(card.id, "title", v)}
                    style={{ fontSize: 12, fontWeight: 600, color: "#fff" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Glance Now */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: "#9ca3af", marginBottom: 12, textTransform: "uppercase" }}>
          Glance Now
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {glance.map(item => (
            <div key={item.id} style={{ flex: 1, borderRadius: 8, overflow: "hidden" }}>
              <ImageUpload onImage={url => updateGlance(item.id, "image", url)}
                style={{ cursor: "pointer" }}>
                <div style={{
                  height: 100,
                  background: item.image ? `url(${item.image}) center/cover no-repeat` : `linear-gradient(160deg, ${item.color}, #0a1020)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {!item.image && <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 22 }}>+</span>}
                </div>
              </ImageUpload>
              <div style={{ padding: "5px 8px", background: "rgba(0,0,0,0.45)" }}>
                <TextEdit value={item.title} onChange={v => updateGlance(item.id, "title", v)}
                  style={{ fontSize: 11, fontWeight: 600, color: "#ddd" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div style={{ marginTop: 20, padding: "10px 14px", background: "rgba(255,255,255,0.04)", borderRadius: 8, fontSize: 12, color: "#6b7280", display: "flex", gap: 20 }}>
        <span>✏️ Click any text to edit</span>
        <span>🖼️ Click any image area to upload a photo</span>
        <span>📺 Click channels to switch selection</span>
      </div>
    </div>
  );
}
