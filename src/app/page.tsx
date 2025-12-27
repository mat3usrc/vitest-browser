import { ProductCard } from "./_components/ProductCard";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-full font-sans">
      <main>
        <div
          style={{
            display: "flex",
            gap: 24,
            padding: 24,
          }}
        >
          <ProductCard
            title="Plano Básico"
            price="R$ 39,90/mês"
            description="Ideal para quem está começando."
          />
          <ProductCard
            title="Plano Pro"
            price="R$ 99,90/mês"
            description="Para equipes que precisam de recursos avançados."
            highlight
          />
        </div>
      </main>
    </div>
  );
}
