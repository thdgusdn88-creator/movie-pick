type Props = {
  text: string;
};

export default function Synopsis({ text }: Props) {
  return (
    <section id="intro" className="mt-12">
      <h3 className="mb-3 text-xl font-bold text-white">줄거리</h3>
      <p className="leading-relaxed text-slate-300">{text}</p>
    </section>
  );
}
