# Pedro Fernandes Advocacia — Site Profissional

Este projeto é um site moderno, elegante e expansível para o escritório Pedro Fernandes Advocacia, desenvolvido com React, Vite e TypeScript.

## Estrutura
- **Header fixo** com menu e botão de contato (WhatsApp ou formulário)
- **Seção de destaque (Hero)** com chamada de impacto
- **Sobre**: biografia, formação, OAB, experiência
- **Áreas de Atuação**: cards para cada área jurídica
- **Diferenciais**: atendimento, experiência, transparência
- **Depoimentos** (opcional)
- **Artigos/Blog** (opcional)
- **Formulário de Contato** e botão WhatsApp
- **Rodapé**: contatos, endereço, redes sociais, OAB

## Visual
- Cores: preto, branco, cinza, dourado ou azul-marinho
- Tipografia: títulos serifados, corpo sans-serif
- Layout limpo, responsivo, com espaço em branco

## Funcionalidades
- Responsivo (mobile/tablet)
- Botão fixo de WhatsApp
- SEO básico, Google Analytics, Google Maps (pontos prontos para integração)

---
Este projeto serve como base para personalização e expansão conforme as necessidades do escritório.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
