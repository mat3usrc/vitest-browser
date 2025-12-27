// Carousel.visual.test.tsx
import { expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import { Carousel } from ".";

const SLIDES = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"];

it("carousel initial state", async () => {
  await render(
    <div className="p-8 bg-slate-50 min-h-screen flex items-center justify-center">
      <Carousel slides={SLIDES} />
    </div>
  );

  // await screen.findByTestId("carousel");
  // await new Promise((r) => requestAnimationFrame(r));
  // await new Promise((r) => setTimeout(r, 150));

  await expect
    .element(page.getByTestId("carousel"))
    .toMatchScreenshot("carousel-initial");
});

// it("carousel com mais slides", async () => {
//   const MANY_SLIDES = Array.from({ length: 6 }, (_, i) => `Slide ${i + 1}`);

//   const screen = await render(
//     <div className="p-8 bg-slate-50 min-h-screen flex items-center justify-center">
//       <Carousel slides={MANY_SLIDES} />
//     </div>
//   );

//   await screen.findByTestId("carousel");
//   await new Promise((r) => requestAnimationFrame(r));
//   await new Promise((r) => setTimeout(r, 150));

//   await expect
//     .element(screen.baseElement)
//     .toMatchScreenshot("carousel-many-slides");
// });
