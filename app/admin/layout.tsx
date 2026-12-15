import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin Suite — CBS CUSAT", template: "%s | Admin · CBS CUSAT" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-admin-theme="dark"
      className="admin-shell min-h-screen bg-[#070a10] text-[#f3f5f8] antialiased font-sans selection:bg-[#d4af37] selection:text-[#070a10]"
    >
      {children}
    </div>
  );
}
