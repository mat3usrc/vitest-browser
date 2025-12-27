import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  define: {
    "process.env": {},
  },
  test: {
    setupFiles: ["./test/browser-setup.ts"],
    css: {
      include: /.+/,
    },
    browser: {
      // headless: true,
      enabled: true,
      provider: playwright(),
      instances: [
        {
          browser: "chromium",
          viewport: {
            width: 1280,
            height: 720,
          },
        },
      ],
      // expect: {
      //   toMatchScreenshot: {
      //     comparatorName: "pixelmatch",
      //     comparatorOptions: {
      //       // diferença de cor por pixel (0 = muito estrito, 1 = muito frouxo)
      //       // threshold: 0, // ou 0.15 se tiver mais ruído
      //       // % máxima de pixels diferentes
      //       allowedMismatchedPixelRatio: 0.002, // 0.5%
      //     },
      //   },
      // },
    },
  },
});
