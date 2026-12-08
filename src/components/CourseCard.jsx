export default function CourseCard({ icon, title, description, duration, badge }) {
  return (
    <article className="card">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-3xl">{icon}</span>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
          {badge}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-brand-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
      <p className="mt-3 text-sm text-slate-500">⏱ {duration}</p>
      <a href="#" className="mt-4 inline-block font-medium text-brand-600">
        Mulai Belajar →
      </a>
    </article>
  );
}