"use client";

import Link from "next/link";
import { awaitingCount } from "@/lib/actions";
import { useAppState } from "@/lib/store";
import styles from "./BottomNav.module.css";

export type NavTab = "discover" | "matches" | "messages" | "profile";

interface BottomNavProps {
  active: NavTab;
}

const TABS: { id: NavTab; label: string; href: string; icon: string }[] = [
  { id: "discover", label: "Discover", href: "/a", icon: "/icons/nav-discover.svg" },
  { id: "matches", label: "Matches", href: "/a/matches", icon: "/icons/nav-matches.svg" },
  { id: "messages", label: "Messages", href: "/a/messages", icon: "/icons/nav-messages.svg" },
  { id: "profile", label: "Profile", href: "/a/profile", icon: "/icons/nav-profile.svg" },
];

export default function BottomNav({ active }: BottomNavProps) {
  // The badge counts invitations still waiting for an answer, so it drops when the tester replies to one
  const unreadCount = awaitingCount(useAppState());
  return (
    <nav className={styles.nav}>
      {TABS.map((tab) => (
        <Link key={tab.id} href={tab.href} className={tab.id === active ? styles.activeTab : styles.tab}>
          <span className={styles.iconWrap}>
            <span className={styles.icon} style={{ maskImage: `url(${tab.icon})` }} />
            {tab.id === "messages" && unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
          </span>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
