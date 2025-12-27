// ProductCard.tsx
type ProductCardProps = {
  title: string;
  price: string;
  description: string;
  highlight?: boolean;
};

export function ProductCard({
  title,
  price,
  description,
  highlight,
}: ProductCardProps) {
  return (
    <article
      data-testid="product-card"
      style={{
        borderRadius: 8,
        padding: 16,
        border: highlight ? "2px solid #0ea5e9" : "1px solid #e5e7eb",
        boxShadow: highlight
          ? "0 10px 25px rgba(56,189,248,0.25)"
          : "0 4px 10px rgba(15,23,42,0.08)",
        background: "#ffffff",
        maxWidth: 320,
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          alignItems: "baseline",
        }}
      >
        <h3 style={{ fontSize: 16, fontWeight: 600 }}>{title}</h3>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#0f766e" }}>
          {price}
        </span>
      </header>
      <p style={{ fontSize: 13, color: "#4b5563", lineHeight: 1.4 }}>
        {description}
      </p>
    </article>
  );
}
