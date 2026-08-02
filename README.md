# lingo

Aplicación interactiva de aprendizaje de inglés inspirada en Duolingo. Construida con **Next.js 14**, **React 18**, **TypeScript** y **Tailwind CSS**. Es 100% frontend: todos los datos del usuario se almacenan en `localStorage`.

## Características

- 4 niveles progresivos: Basic Greetings, Countries and Nationalities, Feelings and Emotions, Basic Animals.
- 10 tipos de juegos diferentes.
- Sistema de XP, niveles, vidas, logros y ranking.
- Perfil de usuario editable.
- Modo oscuro y diseño responsive mobile-first.
- Guardado automático en `localStorage`.

## Estructura de carpetas

```
lingo/
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── README.md
├── next-env.d.ts
├── public/
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── lesson/[levelId]/page.tsx
    │   ├── profile/page.tsx
    │   └── ranking/page.tsx
    ├── components/
    │   ├── ui/
    │   ├── layout/
    │   └── games/
    ├── hooks/
    ├── lib/
    └── types/
```

## Instalación

1. Clona o descarga el proyecto.
2. Abre una terminal en la carpeta `lingo`.
3. Instala las dependencias:

```bash
npm install
```

4. Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

5. Abre tu navegador en `http://localhost:3000`.

## Compilación para producción

```bash
npm run build
```

El resultado estático se genera en la carpeta `dist/` gracias a `output: 'export'` en `next.config.js`.

## Notas técnicas

- Los ejercicios y niveles se definen en `src/lib/data.ts`.
- La gestión de progreso está en `src/hooks/useUserProgress.ts` y persiste mediante `src/lib/storage.ts`.
- El audio utiliza la Web Speech API del navegador (`speechSynthesis`).
- El modo oscuro se activa mediante la clase `dark` en el elemento `<html>`.

## Licencia

Uso educativo y personal. Puedes modificar y expandir libremente.
