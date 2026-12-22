import Link from "next/link";

export const metadata = {
  title: "LSM Tree | Fouad",
  description: "How an LSM tree works, explained through PyramiDB.",
};

export default function LsmTreePage() {
  return (
    <main className="fixed inset-0 z-[1000] flex flex-col bg-gray-50 dark:bg-gray-900">
      <div className="border-b border-black/10 px-4 py-3 dark:border-white/10">
        <Link href="/#hobby" className="text-sm font-medium">
          ← Back to portfolio
        </Link>
      </div>
      <iframe
        src="https://screenshot-exact-replica-286.lovable.app/"
        title="How an LSM tree works"
        className="w-full flex-1 border-0"
      />
    </main>
  );
}