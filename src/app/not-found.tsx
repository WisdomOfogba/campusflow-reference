import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-4 py-16 md:px-8">
      <h1 className="font-display text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">This page doesn&rsquo;t exist. Your tasks are safe.</p>
      <Link href="/" className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary-hover">
        Go to Today
      </Link>
    </div>
  );
}
