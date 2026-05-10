# Italian Cuisine React

This project converts the original Italian Cuisine HTML template into a React app powered by Vite.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Use these project settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

The `vercel.json` file already rewrites all routes to `index.html`, so React Router works on refresh and direct links.