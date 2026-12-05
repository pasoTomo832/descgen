import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="mx-auto max-w-lg space-y-4 px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Checkout canceled</h1>
      <p>You can return to descgen and start a new Checkout session at any time.</p>
      <Link href="/" className="text-cyan-700 underline">Back to descgen</Link>
    </main>
  );
}
