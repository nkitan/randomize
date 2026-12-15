# Randomizer

A simple and fun web application to pick random items from a list.

![Randomizer Screenshot](public/images/screenshot1.png)
*Note: The screenshot above is a placeholder and should be updated to reflect the current state of the application.*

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
    git clone https://github.com/siddharthamaity/nextjs-16-starter-shadcn.git
    cd nextjs-16-starter-shadcn
    ```
    *Note: The clone URL above points to the original template repository. You may want to update this to your own repository URL.*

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

### License

This project is licensed under the MIT License. See the [LICENSE](LICENSE.md) file for details.

---

<p style="text-align: center;"> With ❤️ from 🇮🇳 </p>