# Basic Calculator

A simple browser-based calculator built with HTML, CSS and JavaScript. This is a minimal example intended for learning and small demos.

Files:
- index.html — the UI for the calculator
- styles.css — basic styling
- script.js — calculator logic (supports keyboard input)

Features:
- Basic arithmetic: +, -, *, /
- Parentheses and decimal numbers
- Clear (C), backspace, and equals (=)
- Keyboard support (digits, operators, Enter to evaluate, Backspace, Escape to clear)

Usage:
1. Clone the repository:
   git clone https://github.com/rtn123/calculator.git
2. Open index.html in your browser (double-click or serve via a static server).

Notes on safety:
For simplicity the implementation uses eval() after a simple whitelist check. Do not use this code as-is on a server or with untrusted input. For production use, replace evaluateExpression() with a proper expression parser.

Contributing:
Feel free to open issues or PRs to add features (memory, history, keyboard layout improvements, mobile styling, etc.).
