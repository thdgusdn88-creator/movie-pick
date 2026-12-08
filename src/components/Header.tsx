export default function Header() {
  return (
    <header className="border-b border-white/10 bg-black/40">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <h1 className="text-xl font-extrabold tracking-wide text-amber-400">
          MOVIE PICK
        </h1>
        <nav className="flex gap-4 text-sm text-slate-200">
          <a href="#intro" className="hover:text-amber-400">
            소개
          </a>
          <a href="#cast" className="hover:text-amber-400">
            출연진
          </a>
          <a href="#reviews" className="hover:text-amber-400">
            리뷰
          </a>
        </nav>
      </div>
    </header>
  );
}
