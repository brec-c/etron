# Etron

An Electron desktop app.

## Getting Started

Install dependencies:

```sh
npm install
```

Run the app:

```sh
npm start
```

## Project Structure

| File          | Purpose                                      |
|---------------|----------------------------------------------|
| `main.js`     | Main process — creates the browser window    |
| `preload.js`  | Preload script — bridges main and renderer   |
| `index.html`  | App UI markup                                |
| `styles.css`  | App styles                                   |
| `renderer.js` | Renderer process — client-side logic         |
