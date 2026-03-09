import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/AuthContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

export const metadata: Metadata = {
  title: "ShotStats — Баскетбольная статистика бросков",
  description: "Трансляция, загрузка видео и история сессий",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Manrope:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/theme-vars.css" />
        <link rel="stylesheet" href="/tailwind.css" />
      </head>
      <body className="min-h-screen antialiased bg-[var(--theme-bg)] text-[var(--theme-text)]" style={{ fontFamily: 'var(--ds-font-body)' }}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem("basketball-tracker-theme");if(t==="light")document.documentElement.classList.remove("dark");else document.documentElement.classList.add("dark");})();`,
          }}
        />
        <ThemeProvider>
          <LocaleProvider>
            <AuthProvider>{children}</AuthProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
