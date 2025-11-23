# SPLK-1001 Exam Prep App

A modern, responsive web application designed to help users prepare for the Splunk Core Certified User (SPLK-1001) exam.

## 🚀 Features

- **Interactive Quiz**: Practice with 190+ real-world questions.
- **Instant Feedback**: Get immediate results with detailed explanations and references.
- **Jump to Question**: Quickly navigate to any question using the grid view.
- **Performance Analysis**:
  - View your final score.
  - Identify weak areas with a topic-wise breakdown.
  - "Topics to Revise" highlights areas needing improvement (< 70% accuracy).
- **Dark Mode**: Fully supports system dark mode and manual toggling.
- **Mobile Responsive**: Optimized for phone and tablet screens.

## 🛠️ Tech Stack

- **Frontend**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Heroicons (via SVG)

## 📦 Installation & Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd Splunk_Core
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the app**:
    Visit `http://localhost:5173` in your browser.

## 📂 Project Structure

- `src/components/`: React components (QuestionCard, QuizManager, ResultView).
- `src/data/`: Contains `questions.json` with the exam data.
- `src/index.css`: Tailwind directives and custom styles.

## 📝 Disclaimer

This application is for educational purposes only. Practice questions are sourced from public resources and are not affiliated with Splunk Inc.
