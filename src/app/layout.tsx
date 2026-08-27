import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Sans_Arabic, Outfit } from "next/font/google";
import { LanguageProvider } from "@/lib/language";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "اسمك — أعمالك",
  description: "قالب معرض أعمال. استبدل الاسم والنصوص والصور بملفك الشخصي.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${outfit.variable} ${arabic.variable}`} suppressHydrationWarning>
      <body>
        <Script id="locale-boot" strategy="beforeInteractive">
          {
            "try{var l=localStorage.getItem('portfolio-locale');if(l==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr'}else{document.documentElement.lang='ar';document.documentElement.dir='rtl'}}catch(e){document.documentElement.lang='ar';document.documentElement.dir='rtl'}try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0)}}catch(e){}"
          }
        </Script>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
