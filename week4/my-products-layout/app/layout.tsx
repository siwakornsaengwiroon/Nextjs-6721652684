import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "สินค้าทั้งหมด | ร้านค้าของเรา",
  description: "รายการสินค้าและสถานะสินค้าคงเหลือ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th">
      <body>
        <div className="site-layout">
          <header className="navbar" id="home">
            <a className="logo" href="#home">ร้านค้าของเรา</a>
            <nav aria-label="เมนูหลัก">
              <a href="#home">หน้าแรก</a>
              <a href="#products">สินค้า</a>
              <a href="#about">เกี่ยวกับเรา</a>
              <a href="#about">ติดต่อ</a>
            </nav>
          </header>
          <main>{children}</main>
          <footer id="about">© 2026 ร้านค้าของเรา</footer>
        </div>
      </body>
    </html>
  );
}
