import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  // Browsers that run the scenes, not the inline bootstrap: that is shipped as
  // text (`buildSceneTierBootstrap`) and stays ES5-safe on its own.
  target: 'es2020',
});
