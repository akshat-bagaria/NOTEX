# NoteX 📝

A simple, clean note-taking app built with React. Create notes with a title and description, view them as cards, and delete the ones you no longer need — all saved right in your browser.

## Features

- ✏️ Create notes with a title and description
- 🗂️ View all notes as styled cards
- 🗑️ Delete notes you don't need anymore
- 💾 Notes persist across visits using `localStorage`
- 🧭 Routed with React Router — Home and About pages

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [react-icons](https://react-icons.github.io/react-icons/)

## Getting Started

Clone the repo and install dependencies:

```bash
git clone <your-repo-url>
cd notes-app
npm install
```

Run the dev server:

```bash
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   └── Card.jsx
├── pages/
│   ├── Home.jsx
│   └── About.jsx
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## License

This project is open source and available for personal or educational use.