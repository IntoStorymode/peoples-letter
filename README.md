# Tidy the Shelf: a Christmas card for The People's Letters

**A playable Christmas card for The People's Letters, a worker-owned co-operative bookshop and community hub in Bethnal Green, built on diversity and
collective care.**

[Play the card](https://playablestories.github.io/peoples-letter/) ·
[Make a personal link](https://playablestories.github.io/peoples-letter/make-link.html)

Whoever you send it to opens a white envelope, reads your message and tidies a messy bookshelf.
At the end, they're invited to join the shop's campaign: **2,000 books sold before the year ends**.

## How it plays

The feeling is cosy and unhurried. There's no wrong way to sort, and you can't win or lose.

1. **A messy shelf.** 20 books start shuffled and crooked across three shelves, under twinkling
   fairy lights, a sprig of holly and a dusting of snow.
2. **Tap, then tap.** Tap a book to pick it up. The line at the top shows its title, author
   and category, and "★ Bestseller" for the 5 bestsellers. Then tap another book to slide it in
   just before that one, tap a dotted gap to put it at the end of a shelf, or tap it again to put
   it back. Each shelf holds up to 9 books.
3. **"I think I've finished."** This button is always there. The shop takes one guess at how you
   sorted the shelf. **"Yes, that's it!"** ends the card, and **"Not yet"** lets you keep tidying.
4. **The last screen** tells you about The People's Letters, and **Buy a book** opens their
   [campaign post on Instagram](https://www.instagram.com/nikitalksclass/p/DgkCBx5iBSP/?hl=en).

### How the shop guesses (no AI)

The shop reads the shelf like a page: top shelf left to right, then the next shelf down. Each
way of sorting gets a score from 0 (messy) to 1 (all done). The highest score above 0.5 wins.

| The shop asks | What it looks for |
|---|---|
| Alphabetical, A to Z? | Titles in order, either direction, ignoring "The" and "A" |
| By author's surname? | Surnames in order, either direction |
| By category? | The share of books standing next to a book of the same kind |
| By colour, like a rainbow? | How close the spine-to-spine colours are to a smooth rainbow |
| Bestsellers first? / All the bestsellers together? | The biggest group of bestsellers together on one shelf: all 5 together scores 1.0 on the top shelf, 0.8 on the middle and 0.6 on the bottom |
| Hmm, I can't quite tell… by which one you'd lend your neighbour? | Nothing scores above 0.5, including a shelf that's still messy |

All of this lives in `game.js`, under "THE SHOP'S GUESS".

### The books

All 20 books and authors are made up, chosen to suit a radical, community-minded bookshop:
politics, poetry, queer and migrant stories, kids' books, zines and cookbooks. They're listed at
the top of `game.js`, each with a title, author, category and spine colour. Add `best: true` to
make a book a bestseller.

## Sending it

1. Open [make-link.html](https://playablestories.github.io/peoples-letter/make-link.html).
2. Type who it's for, who it's from and a message, then copy the link.
3. Send one link per person.

You can also add the details to the address yourself:
`https://playablestories.github.io/peoples-letter/?to=Sam&from=Ali&msg=Merry%20Christmas`

## Changing it

| To change… | Edit |
|---|---|
| The shop's name, link or message on the last screen | `card.config.js` (`charity`) |
| The default greeting and the card's colours | `card.config.js` (`defaults`, `colours`) |
| The books, the shelf, the decorations or the shop's guesses | `game.js` |

The campaign message says "over 1,000" books sold. Update it in `card.config.js` as sales grow.

Changes merged into `main` go live on the card a minute or two later (it's served by GitHub
Pages). To try it on your own computer first, run `python3 -m http.server 8000` in this folder,
then open http://localhost:8000/?to=Sam&from=Ali

The rules for AI coding helpers are in `AGENTS.md`. More technical notes, such as the game
contract, testing and hosting, are in [TECHNICAL.md](TECHNICAL.md).

## Make your own

This card is built on [PlayableWishes](https://github.com/PlayableStories/PlayableWishes), a
template for Christmas cards that are little games, each pointing to a cause you care about.
The envelope is already made, and you build the game inside it with an AI helper. Start from the
template's README.
