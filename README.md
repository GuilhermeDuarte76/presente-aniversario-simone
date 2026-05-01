# Presente de Aniversário — Simone Duarte

Site interativo criado como presente de aniversário para Simone Duarte, reunindo mensagens carinhosas de toda a família em uma experiência visual elegante.

## Tecnologias

- **React 18** + **Vite 5**
- **Tailwind CSS 3** com paleta personalizada
- **Framer Motion** — animações de scroll e entrada
- **Embla Carousel** — carrossel de mensagens da família
- **Vercel** — hospedagem e deploy contínuo

## Estrutura do Projeto

```
src/
├── App.jsx                 # Componente raiz
├── main.jsx                # Entry point React
├── index.css               # Estilos globais (Tailwind)
└── components/
    ├── Hero.jsx            # Seção de abertura animada
    ├── FamilyCarousel.jsx  # Carrossel com mensagens da família
    ├── JoseSection.jsx     # Seção memorial — José (pai)
    ├── Closing.jsx         # Encerramento
    └── FloralOrb.jsx       # Ornamento SVG decorativo
public/
└── avatares/               # Fotos dos membros da família
```

## Como Rodar Localmente

```bash
npm install
npm run dev
```

Acesse em `http://localhost:5173`.

## Build para Produção

```bash
npm run build
npm run preview
```

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Build otimizado em `/dist` |
| `npm run preview` | Prévia do build de produção |
| `npm run lint` | Validação com ESLint |

## Funcionalidades

- Carrossel interativo com mensagens de 8 membros da família
- Mensagem de voz da Luna (neta) com visualizador de waveform
- Seção memorial ao pai José, com foto revelada por interação
- Animações suaves guiadas por scroll (Framer Motion)
- Design responsivo, mobile-first
- Navegação por teclado (setas) no carrossel
