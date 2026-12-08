export function formatRuntime(minutes) {
  const m = Math.floor(minutes / 60);
  const s = minutes % 60;
  return `${m}시간 ${s}분`;
}
export function getAverageRating(reviews) {
  const total = reviews.reduce((s, p) => s + p.rating, 0);
  return total / reviews.length;
}
export function getAgeBadgeClass(ageRating) {
  if (ageRating === "전체") {
    return "bg-green-500 text-white";
  }
  if (ageRating === "12세") {
    return "bg-yellow-500 text-black";
  }
  if (ageRating === "15세") {
    return "bg-orange-500 text-white";
  }
  if (ageRating === "19세") {
    return "bg-red-500 text-white";
  }
}
