import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";

export const metadata: Metadata = {
  title: "Admin Studio",
  description: "Private store management for Deepamrit.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
