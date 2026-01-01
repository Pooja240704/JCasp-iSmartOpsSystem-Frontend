/**
 * Auth Layout - Layout for authentication pages
 */

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <body className="min-h-screen bg-[#F9FAF9] flex items-center justify-center">
      {children}
    </body>
  );
}

