import "./globals.css";

export const metadata = { title: "Blackjack", description: "MAC Projects Blackjack" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-dvh w-full overflow-hidden" suppressHydrationWarning>
      <body className="h-dvh w-full bg-black text-white overflow-hidden flex flex-col" suppressHydrationWarning>
        <div className="mx-auto w-full max-w-[420px] sm:max-w-[520px] md:max-w-[1100px] px-4 sm:px-6 md:px-8">
          {children}
        </div>
      </body>
    </html>
  );
}