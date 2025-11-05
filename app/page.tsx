'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a", color: "#fff" }}>
      {/* Header Navigation */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        backgroundColor: "#111",
        borderBottom: "1px solid #333",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: "bold",
            margin: 0,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            Wut
          </h1>
        </Link>

        {/* Navigation Links */}
        <nav style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/about" style={{
            padding: "10px 20px",
            backgroundColor: "transparent",
            color: "#fff",
            border: "2px solid #667eea",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "500",
            fontSize: "clamp(14px, 2vw, 16px)",
            whiteSpace: "nowrap"
          }}>
            เกี่ยวกับเรา
          </Link>

          <Link href="/contact" style={{
            padding: "10px 20px",
            backgroundColor: "transparent",
            color: "#fff",
            border: "2px solid #764ba2",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "500",
            fontSize: "clamp(14px, 2vw, 16px)",
            whiteSpace: "nowrap"
          }}>
            ติดต่อเรา
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 80px)",
        padding: "20px",
        fontFamily: "sans-serif"
      }}>
        <h2 style={{
          fontSize: "clamp(28px, 6vw, 56px)",
          fontWeight: "bold",
          marginBottom: "20px",
          textAlign: "center",
          lineHeight: "1.2"
        }}>
          ยินดีต้อนรับสู่ My Next.js App 🚀
        </h2>
        
        <p style={{
          fontSize: "clamp(16px, 3vw, 24px)",
          color: "#aaa",
          textAlign: "center",
          maxWidth: "700px",
          lineHeight: "1.6",
          padding: "0 20px"
        }}>
          นี่คือหน้าเว็บต้นที่คุณสร้างเอง
          <br />
          พร้อมสำหรับการพัฒนาแอปพลิเคชั่นที่ยอดเยี่ยม
        </p>

        <div style={{
          marginTop: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "900px",
          width: "100%",
          padding: "0 20px"
        }}>
          {/* Feature Cards */}
          {[
            { icon: "⚡", title: "รวดเร็ว", desc: "ประสิทธิภาพสูงด้วย Next.js" },
            { icon: "🎨", title: "สวยงาม", desc: "ออกแบบที่ทันสมัย" },
            { icon: "🔒", title: "ปลอดภัย", desc: "มาตรฐานความปลอดภัยสูง" }
          ].map((feature, idx) => (
            <div key={idx} style={{
              padding: "30px 20px",
              backgroundColor: "#1a1a1a",
              borderRadius: "12px",
              border: "1px solid #333",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "clamp(40px, 8vw, 48px)", marginBottom: "15px" }}>
                {feature.icon}
              </div>
              <h3 style={{ 
                fontSize: "clamp(18px, 3vw, 22px)", 
                marginBottom: "10px", 
                color: "#fff" 
              }}>
                {feature.title}
              </h3>
              <p style={{ 
                fontSize: "clamp(14px, 2vw, 16px)", 
                color: "#aaa",
                lineHeight: "1.5"
              }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}