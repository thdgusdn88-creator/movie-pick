import { movies } from "./data/movies";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Footer from "./components/Footer";

export default function App() {
  const mainMovie = movies[0];
  const recommended = movies.slice(1);

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <MovieInfo movie={mainMovie} />
        <Synopsis text={mainMovie.synopsis} />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <RecommendedMovies movies={recommended} />
      </main>
      <Footer />
    </div>
  );
}
