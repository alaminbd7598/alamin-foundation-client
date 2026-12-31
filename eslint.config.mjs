import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['.next/**', 'next-env.d.ts'] },
  ...nextVitals,
  ...nextTypescript,
  // Event photos can come from any website, so they use a plain <img>.
  { rules: { '@next/next/no-img-element': 'off', '@next/next/no-page-custom-font': 'off' } },
];

export default config;
