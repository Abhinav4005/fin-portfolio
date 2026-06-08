import { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Login | FinApp Portfolio Dashboard",
  description: "Securely sign in to your FinApp portfolio to view live stock performance.",
};

export default function LoginPage() {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center min-h-screen bg-[#030712] overflow-hidden px-4">
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-500/10 blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-teal-500/10 blur-[100px] pointer-events-none"></div>

      <LoginForm />
    </div>
  );
}
