"use client";

// Decides which pages show the header/footer, matching the prototype:
// checkout hides both; Build a Box and Login hide the footer.

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import CartDrawer from "./CartDrawer";

const NO_FOOTER = ["/checkout", "/build", "/login"];

export default function SiteChrome({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const isCheckout = pathname === "/checkout";
  return (
    <>
      {!isCheckout && <SiteHeader />}
      {children}
      {!NO_FOOTER.includes(pathname) && footer}
      <CartDrawer />
    </>
  );
}
