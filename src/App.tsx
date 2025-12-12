import { useState, type CSSProperties } from "react";

interface Account {
  username: string;
  title: string;
  description: string;
  color: string;
  avatar: string;
  profileUrl: string; // Add TikTok profile URL
}

function App() {
  const accounts: Account[] = [
    {
      username: "ChamroeunDCC",
      title: "MLBB • Franco Gameplay",
      description:
        "Gameplay videos of MLBB focusing on Franco hooks, tutorials, ranked moments and highlights.",
      color: "#ff3b5c",
      avatar:
        "https://p16-sign-sg.tiktokcdn.com/tos-alisg-avt-0068/45b48dd75bdaff66286e8e7182f09a99~tplv-tiktokx-cropcenter:100:100.jpeg?dr=14579&refresh_token=14319fb7&x-expires=1765724400&x-signature=QBiRa9rPsfbdQbdXDHXZltZa%2BUc%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=sg1",
      profileUrl: "https://www.tiktok.com/@ChamroeunDCC",
    },
    {
      username: "DarkC",
      title: "Guitar Covers",
      description:
        "Guitar covers, relaxing sounds, and aesthetic music content.",
      color: "#3a3aff",
      avatar:
        "https://p19-common-sign-useastred.tiktokcdn-eu.com/tos-useast2a-avt-0068-giso/dcb0ef937c96f43e791cd40622399d40~tplv-tiktokx-cropcenter:100:100.jpeg?dr=14579&refresh_token=0307d025&x-expires=1765724400&x-signature=9GeL%2F8e11ScpeQaxe6%2BNLrsIN3E%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=sg1",
      profileUrl: "https://www.tiktok.com/@darkc2205",
    },
    {
      username: "ZeroWeber",
      title: "Frontend Coding Tips",
      description:
        "React, frontend techniques, coding tips, developer lifestyle, and helpful tutorials.",
      color: "#00c98d",
      avatar:
        "https://p16-sign-sg.tiktokcdn.com/tos-alisg-avt-0068/2b2fe58e4d481a3faaad0e0382bd2378~tplv-tiktokx-cropcenter:720:720.jpeg?dr=14579&refresh_token=605514f5&x-expires=1765724400&x-signature=MzjQGML6X9acV6TWlP9TCS6udGo%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=my ",
      profileUrl: "https://www.tiktok.com/@zero.weber",
    },
  ];

  const [selected, setSelected] = useState<Account | null>(null);

  // ---------- STYLES ----------
  const container: CSSProperties = {
    width: "100%",
    minHeight: "100vh",
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "#0b0b0b",
    color: "white",
    boxSizing: "border-box",
  };

  const title: CSSProperties = {
    fontSize: "36px",
    fontWeight: 700,
    marginBottom: "25px",
    background: "linear-gradient(45deg, #ff3b5c, #3a3aff, #00c98d)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    textAlign: "center",
  };

  const cardContainer: CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    width: "100%",
    maxWidth: "1100px",
  };

  const card: CSSProperties = {
    width: "260px",
    padding: "20px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(10px)",
    cursor: "pointer",
    textAlign: "center",
    transition: "all 0.3s ease",
  };

  const avatarWrapper: CSSProperties = {
    width: "90px",
    height: "90px",
    margin: "auto",
    borderRadius: "50%",
    overflow: "hidden",
    border: "3px solid #fff",
    marginBottom: "12px",
  };

  const avatar: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const modalOverlay: CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  };

  const modalContent: CSSProperties = {
    background: "#1b1b1b",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "500px",
    width: "90%",
    textAlign: "center",
    boxShadow: "0 0 20px rgba(0,0,0,0.5)",
    animation: "fadeIn 0.3s ease-in-out",
  };

  const button: CSSProperties = {
    marginTop: "15px",
    padding: "10px 20px",
    background: "#ff3b5c",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  };

  return (
    <div style={container}>
      <h1 style={title}>My TikTok Accounts</h1>

      {/* Cards */}
      <div style={cardContainer}>
        {accounts.map((acc) => (
          <div
            key={acc.username}
            style={{ ...card, border: `2px solid ${acc.color}` }}
            onClick={() => setSelected(acc)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={avatarWrapper}>
              <img src={acc.avatar} alt={acc.username} style={avatar} />
            </div>
            <h2>{acc.username}</h2>
            <p style={{ opacity: 0.7 }}>{acc.title}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div style={modalOverlay} onClick={() => setSelected(null)}>
          <div style={modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={avatarWrapper}>
              <img src={selected.avatar} style={avatar} />
            </div>
            <h2 style={{ color: selected.color }}>{selected.username}</h2>
            <p style={{ fontSize: "18px", opacity: 0.85 }}>{selected.title}</p>
            <p style={{ maxWidth: "400px", margin: "10px auto", opacity: 0.9 }}>
              {selected.description}
            </p>
            <button
              style={button}
              onClick={() => window.open(selected.profileUrl, "_blank")}
            >
              View Profile
            </button>
            <button
              style={{ ...button, background: "#555", marginLeft: "10px" }}
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
