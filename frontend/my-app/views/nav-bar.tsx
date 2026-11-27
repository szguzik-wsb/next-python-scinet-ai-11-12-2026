import Link from "next/link";
import type { NavItemModel } from "@/models/types";
import { styles } from "./styles";

export function NavBar({ items }: { readonly items: readonly NavItemModel[] }) {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {items.map((item) =>
          item.fullReload ? (
            <a key={item.label} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ) : (
            <Link key={item.label} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ),
        )}
      </nav>
    </header>
  );
}
