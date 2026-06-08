import { cookies } from "next/headers";
import { authenticateToken } from "@/lib/token";
import Navbar from "@/components/Navbar";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;
  const payload = token ? authenticateToken(token) : null;
  const userEmail = payload?.email ?? "";

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-[#030712] text-zinc-100">
      <Navbar userEmail={userEmail} />
      <div className="flex-1 flex flex-col w-full max-w-7xl mx-auto px-4 md:px-8 py-8 animate-fadeIn">
        {children}
      </div>
    </div>
  );
}
