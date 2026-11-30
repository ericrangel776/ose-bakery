import type { Metadata } from "next";
import { StoreProvider } from "@/lib/store";
import SiteChrome from "@/components/SiteChrome";
import SiteFooter from "@/components/SiteFooter";
// Self-hosted fonts from npm (@fontsource). They get bundled with the site,
// so builds don't need to reach Google Fonts and visitors never hit Google.
// "full" Fraunces includes the SOFT/WONK axes the headings use.
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "OSE Bakery", template: "OSE — %s" },
  description: "Cookies, cupcakes and cakes, baked to order. Build your own dessert box. Order anytime, 24/7.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <SiteChrome footer={<SiteFooter />}>{children}</SiteChrome>
        </StoreProvider>
      </body>
    </html>
  );
}
