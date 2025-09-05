# Tic-Tac-Toe-Game
Tic-Tac-Toe Game
A classic Tic-Tac-Toe game built entirely within a single HTML file. This project is great for beginners as it demonstrates how to combine HTML for structure, CSS for styling, and JavaScript for game logic, all in one place.

Features
Two-Player Turns: The game alternates between "O" and "X" for two players.

Winning & Draw Detection: It automatically detects when a player has won or if the game is a draw.

New Game Functionality: Players can easily start a new game at any time with the "New Game" or "Reset Game" buttons.

Responsive Design: The game board is built to adjust its size and layout for different screen sizes, including mobile devices.

Getting Started
This project is a single, self-contained file. You don't need to install anything! Just follow these simple steps to run the game on your computer.

Step 1: Save the File
Copy the entire code and save it into a new file named TicTacToe.html.

Step 2: Open in a Browser
Open the TicTacToe.html file with any modern web browser like Chrome, Firefox, or Safari. The game will be ready to play immediately.

Code Explanation
The code is organized into three main sections: HTML, CSS, and JavaScript.

1. HTML (<body>...</body>)
This part of the code defines the structure of the game.

The <div class="game"> acts as the container for the 9 game buttons. Each <button class="box"> represents a single square on the board.

The <div class="msg-container"> is a pop-up message that shows the winner or a draw. It starts with the hide class, which makes it invisible. This class is removed by the JavaScript when the game is over.

The New Game and Reset Game buttons are a simple way for players to restart the game.

2. CSS (<style>...<style>)
The styling is embedded directly in the <style> tag, using a combination of standard CSS and Tailwind CSS classes.

Layout: The body uses flexbox (flex, justify-center, items-center) to center all the game elements on the page.

Game Board: The .game class creates a 3x3 grid for the board using CSS Grid. The width and height properties ensure the board is responsive.

Interactive Buttons: The .box buttons have a clean, modern design with rounded corners, a subtle shadow, and a hover effect that changes the background color.

Marks: The .x-mark and .o-mark classes are used by JavaScript to change the color of the text to red and green, respectively.

Winning State: When a winning line is found, JavaScript adds the .winning-box class to the winning squares, highlighting them with a yellow background.

3. JavaScript (<script>...<script>)
This is the brain of the game, controlling all the logic.

State Variables: The code uses let turnO = true; to keep track of the current player and let count = 0; to count the number of moves. This is how the game knows whether it's Player O's or Player X's turn and when to check for a draw.

Winning Patterns: The winPatterns array is a list of all the possible winning combinations. The game logic checks against this array to see if a win has occurred.

Game Functions:

resetGame(): This function is called by the New Game and Reset Game buttons. It clears the board, re-enables all buttons, and hides the winner message.

checkWinner(): This function is called after every move. It loops through the winPatterns to check if the values in the corresponding boxes are a match.

showWinner(): This function displays the winner message and disables the game board when a win is detected.

Event Listeners: The forEach loop on the boxes adds a click event listener to each button. This is what makes the game interactive.

Troubleshooting & Common Beginner Errors
"The game doesn't appear on the page."

Problem: The browser can't read the code correctly.

Solution: Make sure the file is saved with the .html extension and not as a plain text file.

"The styling is missing."

Problem: The Tailwind CSS CDN link or the <style> tag is missing or broken.

Solution: Check that the <script src="https://cdn.tailwindcss.com"></script> link is correctly included in the <head> section of the file.

"The buttons don't do anything when I click them."

Problem: The JavaScript logic is not running.

Solution: Ensure the entire <script> block is present at the end of the <body> tag. Also, check that the IDs and class names (#reset-btn, #new-btn, .box, .msg-container, etc.) in your JavaScript code exactly match the names in your HTML. A single typo will prevent the event listeners from working.

"The winner message doesn't go away."

Problem: The resetGame function might have a bug.

Solution: Verify that the line msgContainer.classList.add("hide"); is called inside your resetGame() function to hide the message pop-up.

I hope this helps you get your project off to a great start. Once you get a handle on this, let me know if you want to explore adding more features to your game!
