# Mivon

**Make Knowledge Stay.**

Mivon is an offline-first learning and knowledge retention app designed to help you understand concepts deeply, remember what you learn, and build lasting knowledge through active recall and intelligent revision.

Rather than simply helping you consume information, Mivon focuses on helping you retain it.

## Features

- **Active Recall** – Reinforce understanding by retrieving information from memory.
- **Knowledge Tracking** – Track individual knowledge components and identify areas that need improvement.
- **Intelligent Revision** – Resurface previously learned concepts at appropriate intervals.
- **AI-Assisted Learning** – Generate questions, explanations, and learning materials.
- **Offline-First Architecture** – Keep essential learning data accessible even without an internet connection.
- **Cross-Platform** – Built with React Native and Expo for Android and iOS.

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application framework |
| Expo | Development and native tooling |
| TypeScript | Type safety |
| Expo Router | File-based navigation |
| NativeWind | Styling |
| Supabase | Authentication, database and backend services |
| SQLite | Local data persistence |
| Python API | AI and learning-related backend functionality |

## Getting Started

### Prerequisites

- Node.js
- npm
- Android Studio (for Android emulator development)
- Expo development build

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd kaizen
```

Install dependencies:

```bash
npm install
```

Configure your environment variables using the project's environment configuration.

### Run the application

Start the Expo development server:

```bash
npx expo start
```

For Android development:

```bash
npx expo run:android
```

You can also connect an existing development build to the Metro bundler.

## Project Structure

```text
src/
└── app/          # Application routes and screens

assets/           # Images, icons and other assets
android/          # Native Android project
```

## Development

Mivon uses Expo Router for file-based navigation. Most application screens and routes are located inside `src/app`.

The project is designed around modular development, keeping application functionality separate and maintainable as the platform grows.

## Project Vision

Learning doesn't end when you understand something. It ends when you can remember it, explain it, and apply it.

Mivon aims to make that process more effective by combining learning science, intelligent revision, and accessible technology.

---

**Mivon** — Make Knowledge Stay.