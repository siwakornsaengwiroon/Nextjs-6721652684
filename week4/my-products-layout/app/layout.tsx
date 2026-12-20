import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ร้าน M shop",
  description: "รายการสินค้าและสถานะสินค้าคงเหลือ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th">
      <body>
        <div className="site-layout">
          <header className="navbar" id="home">
            <Link className="logo" href="/">ร้าน M shop</Link>
            <nav aria-label="เมนูหลัก">
              <Link href="/">หน้าแรก</Link>
              <Link href="/products">สินค้า</Link>
              <Link href="/about">เกี่ยวกับเรา</Link>
              <Link href="/contact">ติดต่อ</Link>
            </nav>
          </header>
          <main>{children}</main>
          <footer id="about">© 2026 ร้าน M shop</footer>
        </div>
      </body>
    </html>
  );
}
