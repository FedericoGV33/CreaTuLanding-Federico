export default function ItemListContainer({ greeting }) {
  return (
    <section className="container-fluid py-4 px-3">
      <h1 className="h3 mb-2">{greeting}</h1>
      <p className="text-secondary">
        (Este texto llega como <strong>prop</strong> desde <code>App.jsx</code>
        .)
      </p>
    </section>
  );
}
