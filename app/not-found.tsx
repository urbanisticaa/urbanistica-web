import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-8">
      <div className="max-w-3xl text-center">

        <p className="text-[22px] text-white/40 mb-6">
          404
        </p>

        <h1
          className="
            text-[72px]
            leading-[0.95]
            tracking-[-0.05em]
            brand-gradient
          "
        >
          Looks like you're exploring
          <br />
          uncharted territory.
        </h1>

        <p
          className="
            mt-10
            text-[24px]
            leading-[1.7]
            text-white/75
            font-light
          "
        >
          The page you're looking for
          <br />
          doesn't exist or has moved.
        </p>

        <Link
          href="/"
          className="
            inline-flex
            items-center
            gap-3
            mt-16
            text-[22px]
            brand-gradient
            transition-all
            duration-300
            hover:gap-5
          "
        >
          ← Back Home
        </Link>

      </div>
    </main>
  );
}