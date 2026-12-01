# Anniversary surprise 💌

A small, mobile-friendly website to send your partner as a link:

1. **PIN lock** (our date and time)
2. **Do you love me?** (the No button runs away)
3. **Box of memories** opens into six cards, unlocked in order:
   - **Poems**: a swipeable deck of every poem
   - **Photos**: one stack per month; tap a stack to spread it out
   - **Our songs**: Spotify players for our memorable songs
   - **Rate me**: 12 questions with animated stars
   - **Claw game**: a claw machine where the grand prize is the ring box
   - **A letter**: an envelope that opens into the letter

UI credits: Picture Preview Card by janisar-hyder and star rating by elijahgummer,
both from Uiverse.io (MIT). Credits are kept at the top of the adapted files.

## Make it yours

- **General text** (questions, game, titles): `src/content.js`
- **Private things**, kept only on your computer in `private/` (never uploaded):
  - `private/poems.js`: the poems
  - `private/letter.js`: the letter and the date you got together
  - `private/photos.js` + `private/media/`: the monthly photo stacks
  - `private/songs.js`: our songs (Spotify track ids)
  - `private/pin.txt`: the PIN

## Privacy: everything private is locked with the PIN

`npm run encrypt` (it also runs automatically with `npm run dev`, `build` and `deploy`)
encrypts the poems, letter, photos and songs with AES-256, using a key made from the PIN
(PBKDF2, 310,000 rounds). Only the encrypted `public/vault/` folder is published, so
nobody can read them from the repo or the site's files without the PIN.

After editing anything in `private/`, run `npm run encrypt` (or just `npm run dev`).

## Run locally

```bash
npm install
npm run dev
```

## Publish on GitHub Pages

Option A, one command (no workflow needed):

```bash
npm install
npm run deploy
```

This builds the site and pushes it to a `gh-pages` branch. Then in the repo's
**Settings → Pages**, set **Source** to **Deploy from a branch**, branch `gh-pages`.

Option B, automatic on every push: copy `.github/workflows/deploy.yml` into the repo and set
**Settings → Pages → Source** to **GitHub Actions**.

The site goes live at `https://<your-username>.github.io/<repo-name>/`. Free GitHub Pages needs
the repository to be public.

Progress through the gifts is saved in the browser, so reopening the link picks up where they left off.
