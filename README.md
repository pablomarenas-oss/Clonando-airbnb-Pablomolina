# Clonando-airbnb-Pablomolina
proyecto Clonando la interfaz de Airbnb con Next.js y React

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS v4
- ESLint

## Estructura

```
app/                 # Rutas (App Router), layout y estilos globales
components/
  layout/            # Piezas de maquetación reutilizables (Container, …)
  ui/                # Componentes de UI reutilizables (Button, …)
public/              # Recursos estáticos
```

Importa componentes con el alias `@/`, por ejemplo `import Button from "@/components/ui/Button";`.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
npm run lint
```
