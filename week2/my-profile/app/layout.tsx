import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ศิวกร แสงวิรุณ | Personal Profile",
  description: "ประวัติส่วนตัวและความสนใจของศิวกร แสงวิรุณ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
