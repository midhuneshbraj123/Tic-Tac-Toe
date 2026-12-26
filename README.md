# Tic Tac Toe

A simple Tic Tac Toe web game where you play as **X** against a basic computer bot playing as **O**.

## How to Play
1. Open `index.html` in a web browser.
2. Click any empty square (`b1` to `b9`) to place an **X**.
3. The bot automatically places an **O** in the first open square it finds.
4. Get three in a row across, down, or diagonally to win.
5. Click **Play Again** to clear the board and start over.

## How It Works
- The board is made of three rows of buttons inside `index.html`.
- `style.css` centers the page and sets the button sizes and spacing.
- `script.js` handles placing **X**, picking the bot's move (`putO`), checking winning lines (`check`), and resetting the board (`restart`).

## Notes & Next Ideas
- The bot uses simple `if / else if` checks from square 1 to 9, so it is easy to beat.
- Later on, I might add a tie message when all squares are full or a score counter.
<img width="1122" height="502" alt="banner 5" src="https://github.com/user-attachments/assets/64f40026-8cc0-4d55-a255-59a6cf85bad3" />
