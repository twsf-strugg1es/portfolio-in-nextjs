import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Ahmad's Portfolio",
  description: "A personal portfolio website built with Next.js",
};

type LayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-grow max-w-6xl mx-auto w-full p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
