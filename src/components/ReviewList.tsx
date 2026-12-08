import type { Review } from "../type";
import { getAverageRating } from "../utils/movie";

type Props = {
  reviews: Review[];
};

// 평점 숫자 → ★★★★☆
function stars(rating: number): string {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

export default function ReviewList({ reviews }: Props) {
  return (
    <section id="reviews" className="mt-12">
      <h3 className="mb-3 text-xl font-bold text-white">
        관객 리뷰{" "}
        <span className="text-sm text-amber-400">
          평균 {getAverageRating(reviews)}
        </span>
      </h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">{stars(reviews[0].rating)}</p>
          <p className="my-2 text-slate-100">{reviews[0].comment}</p>
          <p className="text-xs text-slate-500">{reviews[0].author}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">{stars(reviews[1].rating)}</p>
          <p className="my-2 text-slate-100">{reviews[1].comment}</p>
          <p className="text-xs text-slate-500">{reviews[1].author}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">{stars(reviews[2].rating)}</p>
          <p className="my-2 text-slate-100">{reviews[2].comment}</p>
          <p className="text-xs text-slate-500">{reviews[2].author}</p>
        </div>
      </div>
    </section>
  );
}
