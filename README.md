# Randomizer

A simple, private web application to pick random items from a list. Paste your items, choose how many to pick, and get an unbiased selection without anything leaving your browser.

![Randomizer Screenshot](public/images/screenshot1.png)

## Features

- Paste a list (one item per line) and pick any number of items from it.
- Unbiased Fisher-Yates shuffle with validation for empty lists, decimals, non-numbers, and out-of-range picks.
- Copy selected items to the clipboard and stop celebration confetti at any time.
- Responsive layout with accessible labels, live region announcements, error alerts, and reduced-motion support.
- System, light, and dark themes plus adjustable background animation speed.

## 🚀 What's Included

- **Next.js 16**
- **React 19**
- **TypeScript 5**
- **Tailwind CSS 4**
- **Shadcn UI**
- **App Directory**
- **System, Light & Dark Mode**

## 🏁 Getting Started

### Prerequisites

- **Bun**: Version 1.3.3 or higher OR
- **Node.js**: Version 20.18.0 or higher

### Installation

1. **Clone the Repository**:
    ```bash
    git clone https://github.com/nkitan/randomize.git
    cd randomize
    ```

2. **Install Dependencies**:
    ```bash
    npm install
    # or with Yarn
    yarn install
    # or with pnpm
    pnpm install
    # or with Bun
    bun install
    ```

3. **Run Development Server**:
    ```bash
    npm run dev
    # or with Yarn
    yarn dev
    # or with pnpm
    pnpm dev
    # or with Bun
    bun dev
    ```

4. **Build for Production**:
    ```bash
    npm run build
    # or with Yarn
    yarn build
    # or with pnpm
    pnpm build
    # or with Bun
    bun run build
    ```

### 🐳 Docker Setup

To use Docker, make sure Docker is installed on your machine. Then, build and run the Docker container:

```bash
docker build . -t randomize
# or if using Bun
docker build . -t randomize -f Dockerfile.bun

docker run -p 3000:3000 randomize
```

### Project Structure

```text
randomize/
├── src/
│   ├── app/            # Next.js App Router pages (page.tsx is the randomizer, layout.tsx root layout)
│   ├── components/     # shadcn/ui components, settings, and registry demos
│   ├── hooks/          # Custom React hooks
│   └── lib/            # Utilities (cn, randomizer logic, etc.)
├── tests/              # Node test runner unit tests
├── public/images/      # Screenshots
├── Dockerfile          # Node production image
├── Dockerfile.bun      # Bun production image
└── package.json        # Scripts: dev / build / start / lint / type-check
```

### Development

```bash
npm run dev          # development server (Turbopack)
npm run type-check   # tsc --noEmit
npm run lint         # eslint over src/
npm test             # unit tests for the randomizer logic (Node 22.18+/24+)
npm run build        # production build
npm start            # serve the production build
```

### License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<p style="text-align: center;"> With ❤️ from 🇮🇳 </p>