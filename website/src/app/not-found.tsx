import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div>
        <h1 className="text-impact">Lost<span className="text-accent">.</span></h1>
        <p className="mt-4 text-soft">This page has a membership of 0 in every set.</p>
        <Link href="/" className="mt-6 inline-block font-mono text-eyebrow uppercase text-accent underline">Back to the report</Link>
      </div>
    </main>
  );
}
