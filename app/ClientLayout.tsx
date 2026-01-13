"use client";

import Sidebar from "./components/sidebar";
import Membership from "./components/membership";
import { useUIStore } from "./ZustandStore/store";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isProfileModalOpen } = useUIStore();

  return (
    <div className="flex flex-col sm:flex-row overflow-hidden">
      <div
        className={`
        ${isProfileModalOpen ? "hidden sm:block" : "block"}
        `}
        >
        <Sidebar />
    </div>
      <main className="flex-1">{children}</main>
        <Membership />
    </div>
  );
}
