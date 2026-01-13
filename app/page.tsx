import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen flex-col container items-center justify-center space-y-8">
        <h1 className="text-center text-4xl border-b-2 border-b-gray-300 pb-2 font-bold tracking-tight text-balance">
          Welcome to JobFlow
        </h1>
        <Button asChild>
          <Link href="/dashboard">Dashboard</Link>
        </Button>
      </main>
    </div>
  );
}
