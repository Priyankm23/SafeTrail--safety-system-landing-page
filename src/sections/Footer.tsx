import { SAFETRAIL_LINKS } from "@/data/safetrail";

export default function Footer() {
  return (
    <footer className="w-full mt-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col gap-2 text-[13px] text-zinc-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-center sm:text-left">
          <span className="font-medium text-zinc-300">Priyank Moradiya</span>
          <a
            href={`mailto:${SAFETRAIL_LINKS.email}`}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            {SAFETRAIL_LINKS.email}
          </a>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-center sm:text-left">
          <span className="font-medium text-zinc-300">Meet Patel</span>
          <a
            href={`mailto:${SAFETRAIL_LINKS.friendEmail}`}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            {SAFETRAIL_LINKS.friendEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
