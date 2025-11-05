'use client';

import Link from 'next/link';

export default function Contact() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a", color: "#fff" }}>
      {/* Header */}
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
            backgroundColor: "#764ba2",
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
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 20px",
        fontFamily: "sans-serif"
      }}>
        {/* Hero Section */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h1 style={{
            fontSize: "clamp(32px, 6vw, 56px)",
            fontWeight: "bold",
            marginBottom: "20px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: "1.2"
          }}>
            ติดต่อเรา 📧
          </h1>
          <p style={{
            fontSize: "clamp(16px, 3vw, 20px)",
            color: "#aaa",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.8",
            padding: "0 20px"
          }}>
            พร้อมให้คำปรึกษาและรับฟังความต้องการของคุณ
            ติดต่อเราได้ทุกช่องทาง
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "60px"
        }}>
          {/* Contact Info Cards */}
          {[
            {
              icon: "📱",
              title: "โทรศัพท์",
              detail: "02-xxx-xxxx",
              subtext: "จันทร์ - ศุกร์ (9:00 - 18:00 น.)"
            },
            {
              icon: "✉️",
              title: "อีเมล",
              detail: "contact@example.com",
              subtext: "ตอบกลับภายใน 24 ชั่วโมง"
            },
            {
              icon: "📍",
              title: "ที่อยู่",
              detail: "กรุงเทพมหานคร",
              subtext: "ประเทศไทย"
            }
          ].map((info, idx) => (
            <div key={idx} style={{
              backgroundColor: "#1a1a1a",
              borderRadius: "16px",
              padding: "30px 20px",
              border: "1px solid #333",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "clamp(40px, 8vw, 56px)", marginBottom: "15px" }}>
                {info.icon}
              </div>
              <h3 style={{ 
                fontSize: "clamp(18px, 3vw, 24px)", 
                marginBottom: "12px", 
                color: "#667eea",
                fontWeight: "600"
              }}>
                {info.title}
              </h3>
              <p style={{ 
                fontSize: "clamp(16px, 2.5vw, 20px)", 
                color: "#fff", 
                marginBottom: "8px",
                fontWeight: "500",
                wordBreak: "break-word"
              }}>
                {info.detail}
              </p>
              <p style={{ fontSize: "clamp(12px, 2vw, 14px)", color: "#888" }}>
                {info.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div style={{
          backgroundColor: "#1a1a1a",
          borderRadius: "16px",
          padding: "clamp(30px, 5vw, 60px)",
          border: "1px solid #333",
          maxWidth: "800px",
          margin: "0 auto"
        }}>
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            marginBottom: "12px",
            textAlign: "center",
            color: "#667eea"
          }}>
            ส่งข้อความถึงเรา
          </h2>
          <p style={{
            fontSize: "clamp(14px, 2vw, 16px)",
            color: "#aaa",
            textAlign: "center",
            marginBottom: "30px"
          }}>
            กรอกข้อมูลด้านล่าง เราจะติดต่อกลับโดยเร็วที่สุด
          </p>

          <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                color: "#ccc",
                fontSize: "clamp(14px, 2vw, 16px)"
              }}>
                ชื่อ - นามสกุล *
              </label>
              <input
                type="text"
                placeholder="กรอกชื่อของคุณ"
                style={{
                  width: "100%",
                  padding: "14px",
                  backgroundColor: "#0a0a0a",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "clamp(14px, 2vw, 16px)",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                color: "#ccc",
                fontSize: "clamp(14px, 2vw, 16px)"
              }}>
                อีเมล *
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                style={{
                  width: "100%",
                  padding: "14px",
                  backgroundColor: "#0a0a0a",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "clamp(14px, 2vw, 16px)",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                color: "#ccc",
                fontSize: "clamp(14px, 2vw, 16px)"
              }}>
                หัวข้อ *
              </label>
              <input
                type="text"
                placeholder="เรื่องที่ต้องการติดต่อ"
                style={{
                  width: "100%",
                  padding: "14px",
                  backgroundColor: "#0a0a0a",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "clamp(14px, 2vw, 16px)",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                color: "#ccc",
                fontSize: "clamp(14px, 2vw, 16px)"
              }}>
                ข้อความ *
              </label>
              <textarea
                placeholder="รายละเอียดที่ต้องการแจ้ง..."
                rows={6}
                style={{
                  width: "100%",
                  padding: "14px",
                  backgroundColor: "#0a0a0a",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "clamp(14px, 2vw, 16px)",
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "sans-serif",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                padding: "14px 35px",
                backgroundColor: "#667eea",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "clamp(16px, 2.5vw, 18px)",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              ส่งข้อความ 📨
            </button>
          </form>
        </div>

        {/* Social Media Section */}
        <div style={{
          marginTop: "60px",
          textAlign: "center"
        }}>
          <h3 style={{
            fontSize: "clamp(20px, 3.5vw, 28px)",
            marginBottom: "25px",
            color: "#fff"
          }}>
            ติดตามเราได้ที่
          </h3>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "15px",
            maxWidth: "600px",
            margin: "0 auto"
          }}>
            {[
              { icon: "📘", name: "Facebook", color: "#1877f2" },
              { icon: "📷", name: "Instagram", color: "#e4405f" },
              { icon: "🐦", name: "Twitter", color: "#1da1f2" },
              { icon: "💼", name: "LinkedIn", color: "#0077b5" }
            ].map((social, idx) => (
              <div key={idx} style={{
                padding: "12px 20px",
                backgroundColor: "#1a1a1a",
                border: `2px solid ${social.color}`,
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px"
              }}>
                <span style={{ fontSize: "clamp(24px, 4vw, 28px)" }}>{social.icon}</span>
                <span style={{ fontSize: "clamp(14px, 2vw, 16px)", fontWeight: "500" }}>
                  {social.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "30px 20px",
        borderTop: "1px solid #333",
        color: "#666",
        fontSize: "clamp(12px, 2vw, 14px)",
        marginTop: "60px"
      }}>
        <p>© 2024 Wut. All rights reserved.</p>
      </footer>
    </div>
  );
}