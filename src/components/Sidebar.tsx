"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaTachometerAlt, FaPlusCircle, FaCog, FaSignOutAlt } from "react-icons/fa";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: <FaTachometerAlt /> },
    { name: "Input", href: "/dashboard/input", icon: <FaPlusCircle /> },
    { name: "Setting", href: "/dashboard/setting", icon: <FaCog /> },
    { name: "Logout", href: "/dashboard/logout", icon: <FaSignOutAlt />, color: "text-red-500" },
  ];

  return (
    <aside className="w-64 bg-white shadow-2xl p-6 flex flex-col gap-4 rounded-r-2xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Menu</h2>
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-2 rounded-lg transition-all
                ${isActive ? "bg-purple-500 text-white shadow-lg" : "hover:bg-purple-100"}
                ${item.color ?? ""}
              `}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
