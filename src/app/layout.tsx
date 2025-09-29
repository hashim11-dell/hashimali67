import "./globals.css";

export const metadata = {
  title: "Life Insurance",
  description: "Reliable Life Insurance Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-yellow-700 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">💙 Life Insurance</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">
              Home
            </a>
            <a href="/about" className="hover:underline">
              About
            </a>
            <a href="/contact" className="hover:underline">
              Contact
            </a>
          </nav>
        </header>

        {/* Main */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-200 text-center p-4 mt-6">
          © 2025 Life Insurance Co. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
