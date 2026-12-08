import type { Movie } from "../type";
import { formatRuntime } from "../utils/movie";

type Props = {
  movies: Movie[];
};

export default function RecommendedMovies({ movies }: Props) {
  return (
    <section className="mt-12">
      <h3 className="mb-3 text-xl font-bold text-white">함께 보면 좋은 영화</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="overflow-hidden rounded-xl bg-slate-800">
          <div className={`h-28 bg-gradient-to-br ${movies[0].posterColor}`} />
          <div className="p-4">
            <p className="font-bold text-white">{movies[0].title}</p>
            <p className="text-sm text-slate-400">
              {movies[0].genre} · {formatRuntime(movies[0].runtime)}
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl bg-slate-800">
          <div className={`h-28 bg-gradient-to-br ${movies[1].posterColor}`} />
          <div className="p-4">
            <p className="font-bold text-white">{movies[1].title}</p>
            <p className="text-sm text-slate-400">
              {movies[1].genre} · {formatRuntime(movies[1].runtime)}
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl bg-slate-800">
          <div className={`h-28 bg-gradient-to-br ${movies[2].posterColor}`} />
          <div className="p-4">
            <p className="font-bold text-white">{movies[2].title}</p>
            <p className="text-sm text-slate-400">
              {movies[2].genre} · {formatRuntime(movies[2].runtime)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
