# Professional Developer Portfolio

A premium, modern portfolio website built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.
Designed for backend developers to showcase their work with a clean, glassmorphism aesthetic.

## 🚀 Features

- **Modern Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS.
- **Animations**: Smooth page transitions and element animations using Framer Motion.
- **Glassmorphism UI**: Premium visual style with backdrop filters and gradients.
- **Dark/Light Mode**: Fully supported with consistent theming.
- **Responsive**: Mobile-first design that looks great on all devices.
- **SEO Optimized**: Meta tags and semantic HTML structure.

## 🛠️ Installation

Since this project relies on Node.js, please ensure you have Node.js (v18+) installed.

1.  **Clone or navigate to the project directory:**
    ```bash
    cd portfolio
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    *Note: If you encounter specific version conflicts, use `npm install --legacy-peer-deps`.*

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in browser:**
    Navigate to [http://localhost:3000](http://localhost:3000).

## 📂 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Root layout with ThemeProvider
│   ├── page.tsx         # Home page (Hero section)
│   ├── about/           # About page
│   ├── projects/        # Projects showcase
│   ├── skills/          # Skills inventory
│   └── contact/         # Contact form
├── components/
│   ├── home/            # Home-specific components (Hero)
│   ├── layout/          # Global layout (Navbar, Footer)
│   └── ui/              # Reusable UI components
├── public/              # Static assets
└── tailwind.config.ts   # Custom animations and colors
```

## 🎨 Customization

- **Colors**: Edit `tailwind.config.ts` to change the `primary` color palette.
- **Content**: Update the text in each page component (`app/page.tsx`, `app/about/page.tsx`, etc.) to match your profile.
- **Images**: Add your profile picture to `public/` and update the `Hero.tsx` component.

## 🚢 Deployment

This project is optimized for deployment on **Vercel**.

1. Push your code to a GitHub repository.
2. Login to Vercel and "Import Project".
3. Select your repository and click "Deploy".
4. Vercel will automatically detect Next.js and build your site.

## 📄 License

MIT
