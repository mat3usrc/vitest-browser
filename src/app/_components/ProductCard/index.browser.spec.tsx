import { expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import { ProductCard } from ".";

it("product card states", async () => {
  await render(
    <ProductCard
      title="Plano Pro"
      price="R$ 99,90/mês"
      description="Para equipes que precisam de recursos avançados."
      highlight
    />
  );

  await expect(page.getByTestId("product-card")).toMatchScreenshot(
    "product-card-states"
  );
});
