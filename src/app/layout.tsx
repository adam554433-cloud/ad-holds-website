import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AD Holds LLC — E-Commerce Product Partner",
  description: "AD Holds LLC is a trusted e-commerce operator with 5+ years of experience and 50,000+ satisfied customers, specializing in consumer products and premium supplements.",
  keywords: "AD Holds LLC, e-commerce, supplements, consumer products, manufacturing partner",
  openGraph: {
    title: "AD Holds LLC — E-Commerce Product Partner",
    description: "5+ years. 50,000+ customers. Your trusted product development & e-commerce partner.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
