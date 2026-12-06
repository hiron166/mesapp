"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

export default function LiveTabs() {
  const { liveId } = useParams<{ liveId: string }>();
  const pathname = usePathname();

  const tabs = [
    { label: "リスト", href: `/lives/${liveId}/reservations`, activeClass: "bg-[#DC143C] text-white" },
    { label: "座席表", href: `/lives/${liveId}/seats`, activeClass: "bg-[#143CDD] text-white" },
  ];

  return(
    <nav className="flex gap-2">
      {tabs.map((tab)=>(
        <Link
          key={tab.href}
          href={tab.href}
          className={`px-4 py-2 rounded-md ${
            pathname === tab.href
              ? tab.activeClass
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  )
}
