import { expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { ProductCard } from ".";

it("product card states", async () => {
  const screen = await render(
    <div
      style={{
        display: "flex",
        gap: 24,
        padding: 24,
        background: "#f3f4f6",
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
  );

  await expect
    .element(screen.baseElement)
    .toMatchScreenshot("product-card-states");
});
