---
tags: [architecture, frontend]
created: 2026-12-04
---

# Frontend

- Framework: **Angular** (standalone components, `ng new comfyui-workflows --style=css --ssr=false --routing=false`)
- Folder: `comfyui-workflows/`
- Styling: plain CSS, global reset in `src/styles.css`
- Current state: white page with a `<header>` containing `<h1>ComfyUI workflows</h1>`

## Commands
```bash
cd comfyui-workflows
npm install
npx ng serve     # http://localhost:4200
npx ng build     # output in dist/
```

## Planned components
- Header / navigation
- Product list → data from [[Workflow Catalog]]
- Product detail
- Cart, checkout → [[Payments Overview]]

Related: [[Backend]] · [[Hosting]] · [[Decisions]]
