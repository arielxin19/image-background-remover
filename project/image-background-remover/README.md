# BgRemover - Remove Image Background

Free online tool to remove image background in seconds.

## Features

- 📤 Drag & drop or click to upload
- ⚡ AI-powered background removal
- 🔍 Preview original vs processed
- ⬇️ One-click download
- 📱 Responsive design (mobile-friendly)

## Tech Stack

- Next.js 14
- Tailwind CSS
- TypeScript

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/arielxin19/image-background-remover.git
cd image-background-remover
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your remove.bg API key:

```
REMOVE_BG_API_KEY=your_api_key_here
```

Get your free API key from: https://www.remove.bg/api

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production

```bash
npm run build
npm start
```

## Deployment

Deploy to Vercel:

```bash
npm i -g vercel
vercel
```

## License

MIT
