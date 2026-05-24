export const ChartCard = ({ title, children, className = '' }) => (
  <section className={`panel section-pad min-h-[320px] ${className}`}>
    <h2 className="text-base font-bold text-slate-950 dark:text-white">{title}</h2>
    <div className="mt-4 h-64">{children}</div>
  </section>
);
