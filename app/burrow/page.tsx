import Link from "next/link";

export const metadata = {
  title: "Burrow | Fouad",
  description: "How a WireGuard-style VPN tunnel works, explained through a Go project.",
};

export default function BurrowPage() {
  return (
    <main className="fixed inset-0 z-[1000] flex flex-col bg-gray-50 dark:bg-gray-900">
      <div className="border-b border-black/10 px-4 py-3 dark:border-white/10">
        <Link href="/#hobby" className="text-sm font-medium">
          ← Back to portfolio
        </Link>
      </div>
      <iframe
        src="https://tunnel-veil-vpn.lovable.app/"
        title="How a VPN tunnel works"
        className="w-full flex-1 border-0"
      />
    </main>
  );
}