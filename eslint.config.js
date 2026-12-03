// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: [
      'dist/*',
      // Maquette HTML du loader (prototype de design, pas du code de l'app).
      'assets/animation-chargement-mofon-aina/**',
      // Données brutes et script de seed du backend séparé (dépend de Prisma).
      'source/**',
    ],
  },
  {
    // Scripts de build exécutés par Node (CommonJS).
    files: ['scripts/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        __dirname: 'readonly',
        __filename: 'readonly',
        Buffer: 'readonly',
        console: 'readonly',
        module: 'writable',
        process: 'readonly',
        require: 'readonly',
      },
    },
  },
]);
