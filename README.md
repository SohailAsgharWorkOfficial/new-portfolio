# 💻 VS Code Developer Portfolio

<div align="center">

### A Hyper-Realistic Developer Portfolio Built Inside Visual Studio Code

A modern, fully interactive developer portfolio that recreates the experience of **Visual Studio Code** in the browser. Built with **Next.js**, **React**, and **Tailwind CSS**, it allows developers to showcase their skills, projects, experience, education, GitHub activity, and contact information through an immersive IDE-style interface.

[✨ Features](#-features) • [🛠️ Tech Stack](#️-tech-stack) • [🚀 Getting Started](#-getting-started) • [⌨️ Shortcuts](#️-keyboard-shortcuts) • [📂 Project Structure](#-project-structure)

</div>

---

## 🌟 Why This Portfolio?

Traditional developer portfolios can feel repetitive. This project transforms your portfolio into an **interactive coding environment** inspired by the developer experience of Visual Studio Code.

Instead of simply scrolling through sections, visitors can explore your professional profile through:

* 🖥️ A realistic VS Code-inspired interface
* 📂 Interactive file navigation
* 💻 A functional terminal
* 🔍 Command Palette navigation
* 🎨 Multiple developer-focused themes
* 📊 GitHub profile and contribution information
* ⌨️ Keyboard shortcuts
* 📱 Responsive layouts for different screen sizes

The goal is to make your portfolio feel less like a traditional website and more like an **interactive developer workspace**.

---

## ✨ Features

### 🖥️ Authentic VS Code Interface

The portfolio recreates the familiar VS Code workspace with:

* Title Bar
* Activity Bar
* File Explorer
* Open Tabs
* Code Editor
* Terminal
* Status Bar
* VS Code-inspired icons and interactions

---

### 💻 Interactive Terminal

Visitors can interact with a built-in terminal and execute portfolio-related commands.

Example commands:

```bash
help
about
skills
projects
experience
education
contact
github
clear
```

The terminal also supports:

* Command history
* Arrow Up / Down navigation
* Custom command handlers
* Interactive output
* Clear-screen functionality

---

### 📂 Dynamic File Explorer

Your portfolio information is represented as virtual development files:

```text
home.tsx
about.html
projects.js
education.json
experience.ts
contact.css
github.md
```

Visitors can navigate through these files just like they would inside VS Code.

---

### 🔍 Command Palette

Press:

```text
Ctrl + Shift + P
```

to open the Command Palette.

Use it to quickly navigate between different sections and portfolio files without manually browsing the interface.

---

### 📊 GitHub Integration

Connect your GitHub profile to display developer activity and portfolio information.

Possible GitHub-powered content includes:

* Profile information
* Repository highlights
* Repository statistics
* Contribution activity
* GitHub profile links

Configure your GitHub username through an environment variable.

---

### 🎨 Multi-Theme Engine

Switch between multiple developer-inspired themes to customize the look and feel of the portfolio.

Included theme styles can include:

* 🌑 VS Code Dark
* 🟡 Ayu
* 🧛 Dracula
* ❄️ Nord
* 🦉 Night Owl

The theme system is designed to make the portfolio feel familiar to developers while remaining visually polished.

---

### 📱 Fully Responsive

The interface is designed to work across:

* 📱 Mobile devices
* 📲 Tablets
* 💻 Laptops
* 🖥️ Desktop monitors

The IDE layout adapts to smaller screens while maintaining the core portfolio experience.

---

## 🛠️ Tech Stack

| Technology       | Purpose                                      |
| ---------------- | -------------------------------------------- |
| **Next.js**      | React framework and application architecture |
| **React**        | Interactive UI components                    |
| **Tailwind CSS** | Styling and responsive design                |
| **CSS Modules**  | Component-specific styling                   |
| **TypeScript**   | Type-safe development                        |
| **React Icons**  | Developer and interface icons                |
| **GitHub API**   | GitHub profile and repository data           |

### Core Technologies

* [Next.js](https://nextjs.org/)
* [React](https://react.dev/)
* [Tailwind CSS](https://tailwindcss.com/)
* [React Icons](https://react-icons.github.io/react-icons/)
* TypeScript
* GitHub API

---

## 🚀 Getting Started

Follow the steps below to run the portfolio locally.

### Prerequisites

Make sure you have the following installed:

* **Node.js 18+**
* **npm**

You can verify your Node.js installation with:

```bash
node --version
```

And npm:

```bash
npm --version
```

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/vscode-portfolio.git
```

Navigate into the project:

```bash
cd vscode-portfolio
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure Environment Variables

GitHub integration is optional.

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_GITHUB_USERNAME=your_github_username
```

Replace:

```text
your_github_username
```

with your actual GitHub username.

> ⚠️ Never commit `.env.local` or other files containing private API keys or secrets.

---

### 4. Start the Development Server

```bash
npm run dev
```

The application should start at:

```text
http://localhost:3000
```

Open the URL in your browser and explore the interactive VS Code portfolio.

---

## ⌨️ Keyboard Shortcuts

The portfolio supports keyboard shortcuts inspired by VS Code.

| Shortcut               | Action                      |
| ---------------------- | --------------------------- |
| `Ctrl` + `` ` ``       | Toggle Interactive Terminal |
| `Ctrl` + `Shift` + `P` | Open Command Palette        |
| `g` → `h`              | Go to Home                  |
| `g` → `a`              | Go to About                 |
| `g` → `p`              | Go to Projects              |
| `g` → `e`              | Go to Education             |
| `g` → `c`              | Go to Contact               |
| `g` → `g`              | Go to GitHub                |

### Quick Navigation

```text
g → h    Home
g → a    About
g → p    Projects
g → e    Education
g → c    Contact
g → g    GitHub
```

---

## 💻 Terminal Commands

The integrated terminal allows visitors to interact with your portfolio.

### Available Commands

```bash
help
about
skills
projects
experience
education
contact
github
clear
```

### Example

```bash
$ skills

Frontend
  React.js
  Next.js
  TypeScript
  HTML
  CSS

Backend
  Node.js
  Express.js

Database
  MongoDB
  MySQL
```

The available commands can be customized according to your personal portfolio.

---

## 📂 Project Structure

```text
vscode-portfolio/
│
├── app/
│   ├── about/
│   ├── contact/
│   ├── education/
│   ├── experience/
│   ├── github/
│   ├── projects/
│   └── page.tsx
│
├── components/
│   ├── ActivityBar/
│   ├── CommandPalette/
│   ├── Explorer/
│   ├── Terminal/
│   ├── Titlebar/
│   ├── Tabsbar/
│   └── StatusBar/
│
├── data/
│   ├── projects.ts
│   ├── skills.ts
│   └── experience.ts
│
├── public/
│   ├── icons/
│   ├── images/
│   └── assets/
│
├── styles/
│   └── globals.css
│
├── types/
│   └── index.ts
│
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

> The exact folder structure may vary depending on your implementation.

---

## 🎨 Customization

This portfolio is designed to be easily customized for your own developer profile.

### 👤 Personal Information

Update your personal information inside the relevant pages or data files.

For example:

```text
app/about/page.tsx
app/education/page.tsx
app/experience/page.tsx
app/contact/page.tsx
```

You can customize:

* Name
* Professional title
* Bio
* Skills
* Education
* Work experience
* Contact information
* Social media links

---

### 🚀 Projects

Add or modify projects inside:

```text
data/projects.ts
```

or:

```text
app/projects/page.tsx
```

Example project structure:

```ts
{
  title: "My Project",
  description: "A modern web application.",
  technologies: ["Next.js", "React", "MongoDB"],
  github: "https://github.com/username/project",
  live: "https://example.com"
}
```

---

### 💻 Terminal Commands

Customize terminal functionality inside:

```text
components/Terminal.tsx
```

You can add your own commands such as:

```bash
resume
blog
services
certifications
experience
```

---

### 🎨 Themes

Customize the available themes and colors through your theme configuration and global styles.

You can create your own developer theme or add additional VS Code-inspired themes.

---

## 📦 Production Build

Before deploying the application, create a production build:

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

---

## ☁️ Deployment

This portfolio can be deployed on several modern hosting platforms.

### Vercel

Recommended for Next.js applications.

Typical deployment workflow:

```bash
npm run build
```

Then connect the repository to Vercel.

### Other Platforms

The project can also be deployed using platforms such as:

* Netlify
* GitHub Pages
* Other Node.js-compatible hosting platforms

> If the application uses Next.js server-side functionality or dynamic GitHub API integration, make sure the selected hosting platform supports the required Next.js features.

---

## 🔐 Environment Variables

The project currently supports the following environment variable:

| Variable                      | Required | Description                                      |
| ----------------------------- | -------- | ------------------------------------------------ |
| `NEXT_PUBLIC_GITHUB_USERNAME` | Optional | GitHub username used for profile/repository data |

Example:

```env
NEXT_PUBLIC_GITHUB_USERNAME=SOHAILASGHARWORKOFFICIAL
```

---

## 🧪 Development

Run the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

Lint the project if a lint script is configured:

```bash
npm run lint
```

---

## 🧭 Portfolio Navigation

The portfolio is organized around a familiar developer workflow:

```text
VS Code Portfolio
│
├── 🏠 Home
├── 👨‍💻 About
├── 🛠️ Skills
├── 💼 Experience
├── 🚀 Projects
├── 🎓 Education
├── 🐙 GitHub
└── 📧 Contact
```

---

## 🤝 Contributing

Contributions, improvements, and suggestions are welcome.

### Fork the repository

```bash
git clone https://github.com/your-username/vscode-portfolio.git
```

Create a new branch:

```bash
git checkout -b feature/improvement
```

Make your changes and commit:

```bash
git add .
git commit -m "feat: improve portfolio interface"
```

Push your branch:

```bash
git push origin feature/improvement
```

Then open a Pull Request.

---

## 🐛 Issues & Suggestions

Found a bug or have an idea for improving the portfolio?

Feel free to open a GitHub Issue with:

* A clear title
* Description of the problem
* Steps to reproduce
* Screenshots if applicable
* Suggested solution

---

## 📜 License

This project is available for personal and educational use.

If you modify or redistribute the project, please consider maintaining appropriate attribution to the original project.

---

## ⭐ Support

If you found this project useful or inspiring, consider giving the repository a ⭐ on GitHub.

It helps support the project and encourages further development.

---

<div align="center">

### 💻 Built for Developers, Inspired by Developers

**Code your portfolio.**

**Don't just showcase your work — let people experience it.**

</div>
