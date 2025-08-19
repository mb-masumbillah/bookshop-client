import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "BookShop",
  description:
    "BookShop – আপনার অনলাইন book shop, যেখানে সহজেই বিভিন্ন বই কিনতে পারবেন। Buy books online with a smooth and reliable shopping experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body lang="en" className={roboto.className} cz-shortcut-listen="true">
        {children}
      </body>
    </html>
  );
}
