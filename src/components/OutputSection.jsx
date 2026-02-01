export default function OutputSection({ children, title }) {
  return (
    <div className="category-wrapper">
      <h2 className="subtitle">{title}</h2>
      {children}
    </div>
  );
}
