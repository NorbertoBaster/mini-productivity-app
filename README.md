Mini Productivity App – Advanced To-Do List

A modern, responsive, and feature-rich to-do application built with vanilla JavaScript, HTML, and CSS.
Designed as a portfolio project to showcase state management, persistence, dynamic UI, and thoughtful UX design.

🌟 Features

Add, edit, and delete tasks with inline editing

Set task priorities: Low, Medium, High

Assign due dates with automatic overdue highlighting

Filter tasks: All, Active, Completed

Sort tasks by Created Date, Due Date, or Priority

Dark mode with persistence

Animated progress bar showing task completion

Fully responsive and accessible

🛠️ Tech Stack

HTML5, CSS3 (with CSS variables for theming)

Vanilla JavaScript (ES6+)

localStorage for state persistence

Responsive design for mobile and desktop

Accessibility with semantic markup and ARIA attributes

🚀 Usage

Clone the repository:

git clone https://github.com/<username>/mini-productivity-app.git

Open index.html in your browser.

Add tasks, assign priorities and due dates, toggle completion, switch dark mode, and see your progress visually.

💡 Design Decisions

State-Driven Rendering: All UI elements are derived from a single source of truth (state object) to minimize bugs and improve maintainability.

Derived Overdue & Sorting Logic: Overdue tasks and sorting are computed dynamically, avoiding redundant state.

Inline Editing & Keyboard-Friendly: Double-click a task to edit, press Enter to save, Escape to cancel — improving UX and accessibility.

Dark Mode & Transitions: Uses CSS variables and smooth transitions for a modern, professional look.

Progress Bar: Visualizes completed tasks dynamically to enhance productivity feedback.

Responsive & Accessible: Designed for all screen sizes with semantic HTML and ARIA attributes.

📸 Screenshots

🌐 Live Demo

View Live App
