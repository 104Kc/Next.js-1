'use client';

import Link from 'next/link';

export default function About() {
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
            backgroundColor: "#667eea",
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
            เกี่ยวกับเรา 📖
          </h1>
          <p style={{
            fontSize: "clamp(16px, 3vw, 20px)",
            color: "#aaa",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.8",
            padding: "0 20px"
          }}>
            เราคือทีมที่สร้างสรรค์เว็บแอปพลิเคชั่นที่ทันสมัย 
            ด้วยเทคโนโลยี Next.js และความมุ่งมั่นในการพัฒนา
          </p>
        </div>

        {/* Story Section */}
        <div style={{
          backgroundColor: "#1a1a1a",
          borderRadius: "16px",
          padding: "clamp(30px, 5vw, 60px)",
          marginBottom: "40px",
          border: "1px solid #333"
        }}>
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            marginBottom: "20px",
            color: "#667eea"
          }}>
            เรื่องราวของเรา 🚀
          </h2>
          <p style={{
            fontSize: "clamp(14px, 2.5vw, 18px)",
            color: "#ccc",
            lineHeight: "1.8",
            marginBottom: "20px"
          }}>
            เราเริ่มต้นจากความมุ่งมั่นที่จะสร้างเว็บแอปพลิเคชั่นที่มีคุณภาพ 
            ด้วยทีมงานที่มีประสบการณ์และความเชี่ยวชาญในเทคโนโลยีสมัยใหม่
          </p>
          <p style={{
            fontSize: "clamp(14px, 2.5vw, 18px)",
            color: "#ccc",
            lineHeight: "1.8"
          }}>
            เราเชื่อว่าเทคโนโลยีที่ดีควรเข้าถึงได้ง่าย และสร้างประสบการณ์ที่ดีให้กับผู้ใช้งาน
            จากปรัชญานี้ เราจึงพัฒนาโซลูชั่นที่ตอบโจทย์ทุกความต้องการ
          </p>
        </div>

        {/* Values Section */}
        <div style={{ marginBottom: "40px" }}>
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            marginBottom: "30px",
            textAlign: "center",
            color: "#764ba2"
          }}>
            คุณค่าของเรา 💎
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px"
          }}>
            {[
              {
                icon: "🎯",
                title: "มุ่งเน้นคุณภาพ",
                desc: "เราใส่ใจในทุกรายละเอียด เพื่อสร้างผลงานที่มีคุณภาพสูงสุด"
              },
              {
                icon: "💡",
                title: "นวัตกรรม",
                desc: "ติดตามเทคโนโลยีใหม่ๆ และนำมาประยุกต์ใช้อย่างสร้างสรรค์"
              },
              {
                icon: "🤝",
                title: "ความร่วมมือ",
                desc: "ทำงานเป็นทีม รับฟังความคิดเห็น และพัฒนาไปด้วยกัน"
              }
            ].map((value, idx) => (
              <div key={idx} style={{
                backgroundColor: "#1a1a1a",
                borderRadius: "12px",
                padding: "30px 20px",
                border: "1px solid #333",
                textAlign: "center"
              }}>
                <div style={{ fontSize: "clamp(40px, 8vw, 56px)", marginBottom: "15px" }}>
                  {value.icon}
                </div>
                <h3 style={{ 
                  fontSize: "clamp(18px, 3vw, 24px)", 
                  marginBottom: "15px", 
                  color: "#fff" 
                }}>
                  {value.title}
                </h3>
                <p style={{ 
                  fontSize: "clamp(14px, 2vw, 16px)", 
                  color: "#aaa", 
                  lineHeight: "1.6" 
                }}>
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div style={{
          backgroundColor: "#1a1a1a",
          borderRadius: "16px",
          padding: "clamp(30px, 5vw, 60px)",
          border: "1px solid #333",
          textAlign: "center",
          marginBottom: "40px"
        }}>
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            marginBottom: "20px",
            color: "#667eea"
          }}>
            ทีมงานของเรา 👥
          </h2>
          <p style={{
            fontSize: "clamp(14px, 2.5vw, 18px)",
            color: "#ccc",
            lineHeight: "1.8",
            maxWidth: "700px",
            margin: "0 auto"
          }}>
            เราประกอบด้วยทีมนักพัฒนา นักออกแบบ และผู้เชี่ยวชาญด้านต่างๆ 
            ที่พร้อมจะสร้างสรรค์ผลงานที่ยอดเยี่ยมให้กับคุณ
          </p>
        </div>

        {/* CTA Section */}
        <div style={{
          textAlign: "center",
          marginTop: "60px"
        }}>
          <h3 style={{
            fontSize: "clamp(20px, 3.5vw, 28px)",
            marginBottom: "25px",
            color: "#fff",
            lineHeight: "1.4"
          }}>
            พร้อมที่จะเริ่มต้นโปรเจกต์กับเราแล้วหรือยัง?
          </h3>
          <Link href="/contact" style={{
            display: "inline-block",
            padding: "14px 35px",
            backgroundColor: "#667eea",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontSize: "clamp(16px, 2.5vw, 18px)",
            fontWeight: "500"
          }}>
            ติดต่อเราเลย →
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "30px 20px",
        borderTop: "1px solid #333",
        color: "#666",
        fontSize: "clamp(12px, 2vw, 14px)",
        marginTop: "40px"
      }}>
        <p>© 2024 Wut. All rights reserved.</p>
      </footer>
    </div>
  );
}