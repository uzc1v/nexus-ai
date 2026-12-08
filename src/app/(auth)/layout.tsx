import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7FA] px-4 dark:bg-neutral-950">
      <Link href="/" className="mb-8 flex items-center gap-2 font-semibold text-[#171717] dark:text-white">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2997FF]">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl">NEXUS AI</span>
      </Link>
      {children}
    </div>
  );
}
