import type { Movie } from "../type";
import {
  formatRuntime,
  getAverageRating,
  getAgeBadgeClass,
} from "../utils/movie";

type Props = {
  movie: Movie;
};

export default function MovieInfo({ movie }: Props) {
  const average = getAverageRating(movie.reviews);

  return (
    <section className="flex flex-col gap-6 md:flex-row md:items-center">
      {/* 포스터 */}
      <div
        className={`flex h-96 w-full shrink-0 items-end rounded-2xl bg-gradient-to-br p-5 shadow-xl md:w-60 ${movie.posterColor}`}
      >
        <span className="text-xl font-bold text-white">{movie.title}</span>
      </div>

      {/* 기본 정보 */}
      <div>
        <div className="mb-3 flex gap-2 text-xs font-bold">
          <span
            className={`rounded-full px-3 py-1 ${getAgeBadgeClass(movie.ageRating)}`}
          >
            {movie.ageRating}
          </span>
          <span
            className={`rounded-full px-3 py-1 ${
              movie.status === "상영중"
                ? "bg-amber-400 text-black"
                : "bg-slate-600 text-white"
            }`}
          >
            {movie.status}
          </span>
        </div>
        <h2 className="text-4xl font-bold text-white">{movie.title}</h2>
        <p className="mt-3 text-slate-300">
          {movie.year} · {movie.genre} · {formatRuntime(movie.runtime)}
        </p>
        <p className="mt-3 text-slate-400">감독 {movie.director}</p>
        <p className="mt-3">
          <span className="text-2xl font-bold text-amber-400">★ {average}</span>
          <span className="ml-2 text-sm text-slate-400">
            / 5 (리뷰 {movie.reviews.length}개)
          </span>
        </p>
      </div>
    </section>
  );
}
