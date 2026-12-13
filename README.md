# Oriente Motors

Site da Oriente Motors: há 5 anos especialistas em carros chineses (BYD, GWM, CAOA Chery, Geely, Omoda, Jaecoo, GAC e Leapmotor). React + Vite, sem dependências extras.

## Executar

```bash
npm install
npm run dev
```

## Estrutura

- `src/data.js`: todo o conteúdo editável (WhatsApp, contato, capítulos do hero, marcas, estoque, diferenciais)
- `src/components/ScrollHero.jsx`: hero preso na tela; a rolagem troca 5 capítulos, e os carros entram pela direita e saem pela esquerda com as rodas girando
- `src/components/CarSilhouette.jsx`: silhuetas em SVG usadas até chegarem as fotos reais
- `src/App.jsx` / `src/App.css`: demais seções e estilos

## Trocar silhuetas por fotos

1. Salve PNGs recortados (fundo transparente, carro virado para a **esquerda**, ~2000px de largura) em `public/cars/`.
2. Em `src/data.js`, preencha `image: '/cars/nome.png'` no capítulo do hero.
3. Para usar vídeo no fundo de um capítulo, preencha `video: '/videos/nome.mp4'`: ele avança conforme a rolagem.

## Pendências

- Número de WhatsApp real em `WHATSAPP` (`src/data.js`)
- Endereço, horário e e-mail em `CONTACT`
- Estoque real em `INVENTORY`
