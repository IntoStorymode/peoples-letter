# Technical notes

How the card is put together, how to test it and how to host it. For the friendly step-by-step guide, see [README.md](README.md).

## The files you change

| File | What it is |
|---|---|
| `card.config.js` | Charity name, donation link, why it matters, default message, colours |
| `game.js` | The game. Right now it's a blank placeholder. |
| `assets/` | Your own images, sounds and fonts; refer to them as `assets/filename` |

Leave `index.html`, `shell.js`, `style.css` and `make-link.html` alone. They're the envelope.

## The one rule for your game

`game.js` must keep a function called `startGame(stage, cardComplete)`:

- draw your game **inside `stage`**
- call **`cardComplete()`** when the player reaches the end

Keep it short: about 1–2 minutes to play, tap only, works on a phone.

For a small working example, play [Light the Tree](https://playablestories.github.io/PlayableWishes/examples/light-the-tree/) and read its code in `examples/light-the-tree/game.js`.

The full rules for AI coding agents live in `AGENTS.md`: which files to edit, the game contract, and how to test. Claude Code reads them through `CLAUDE.md`.

## Testing it

Open `index.html` in a browser. To see a personalised card, add this to the end of the address:

```
?to=Sam&from=Ali&msg=Merry%20Christmas
```

Or open `make-link.html`, fill in the form and copy the link.

If your game loads files from `assets/`, or something doesn't work when opened straight from the folder, run a small local server instead:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/?to=Sam&from=Ali

## Working locally with Claude Code

1. Clone your copy of the repo and go into its folder.
2. Run `claude` in that folder. It reads the project rules from `CLAUDE.md` and `AGENTS.md`.
3. When you're happy with the game, commit and push to `main`.
4. GitHub Pages updates your card in a minute or two.

## Sending it

Host the folder anywhere that serves plain web files, such as **Replit** (Deploy) or **GitHub Pages**. Then use `make-link.html` to make one link per person.

itch.io isn't recommended for this one, because the personalised part of the link may get lost inside itch's embed.

## About the donation

The card never handles money. It only links to the charity's **own** donation page. Put that address in `card.config.js` as `charity.url`.
