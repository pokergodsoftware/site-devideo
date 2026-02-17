# Dvideo Filmes

Landing page institucional da Dvideo Filmes para divulgacao de servicos de:

- Filmagem de casamentos
- Imagens aereas com drone
- Anuncios em painel de LED

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS (via CDN no `index.html`)
- Lucide React (icones)

## Requisitos

- Node.js 18+ (recomendado Node.js 20+)
- npm

## Como rodar localmente

1. Instale as dependencias:
   ```bash
   npm install
   ```
2. Inicie o ambiente de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse a URL exibida no terminal (normalmente `http://localhost:5173`).

## Build de producao

```bash
npm run build
```

Para testar o build localmente:

```bash
npm run preview
```

## Estrutura do projeto

```text
.
|-- components/    # Componentes da interface
|-- services/      # Servicos auxiliares
|-- App.tsx        # Composicao principal da pagina
|-- index.tsx      # Ponto de entrada React
|-- index.html     # HTML base e configuracao Tailwind CDN
`-- vite.config.ts # Configuracao do Vite
```
