import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Maiba Studio",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="studio-admin">{children}</div>;
}
