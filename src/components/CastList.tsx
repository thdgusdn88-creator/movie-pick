import type { CastMember } from "../type";

type Props = {
  cast: CastMember[];
};

export default function CastList({ cast }: Props) {
  return (
    <section id="cast" className="mt-12">
      <h3 className="mb-3 text-xl font-bold text-white">출연진</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold text-white">{cast[0].name}</p>
          <p className="text-sm text-slate-400">{cast[0].role}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold text-white">{cast[1].name}</p>
          <p className="text-sm text-slate-400">{cast[1].role}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold text-white">{cast[2].name}</p>
          <p className="text-sm text-slate-400">{cast[2].role}</p>
        </div>
      </div>
    </section>
  );
}
