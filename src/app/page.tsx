import Image from "next/image";

/**
 * Reference placeholder. The complete CampusFlow application replaces this page as the
 * canonical prompts (campusflow-workshop/prompts) are run in this repository.
 */
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <Image
        src="/assets/logos/campusflow-logo.svg"
        alt="CampusFlow"
        width={334}
        height={64}
        priority
        className="h-10 w-auto self-start dark:hidden"
      />
      <Image
        src="/assets/logos/campusflow-logo-dark.svg"
        alt="CampusFlow"
        width={334}
        height={64}
        priority
        className="hidden h-10 w-auto self-start dark:block"
      />
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        CampusFlow reference build
      </h1>
      <p className="max-w-prose text-muted-foreground">
        Instructor reference. The finished application is built here by running
        the workshop prompts in order. Progress is tracked in{" "}
        <code className="font-mono text-sm">prompts/README.md</code>.
      </p>
    </main>
  );
}
