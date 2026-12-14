# MonoMate history

How MonoMate was built, day by day. Saved versions on GitHub start on 24 November 2026; everything
before that is written down here from the work log, because no copies of the older code were kept.

## 14 December 2026
- **Bullet against bots:** three new time controls (1 min, 1 | 1 and 2 | 1). Bots answer much faster
  in bullet.
- **Online play works again on the website and in the Windows app.** Logging in with Lichess never
  finished there, because Lichess now cuts the link between its login page and the window that
  opened it. The page Lichess returns to now completes the login itself; on the website the login
  opens in the same tab (phones block pop-ups).
- **Meme moments** only come in coach games and in game review, no longer in games against bots.
- **Bots play at their real level.** The bots from Pip to Kenji were much too strong for their
  ratings: they hardly ever left a piece hanging. Their mistakes are now tuned to real games of
  players at each level (Lichess open database, checked with scripts/bot-calibration.ts): they
  sometimes make a natural-looking move without checking your answer, and miss free pieces about
  as often as people do. Vex, Titan and Whiskas are unchanged.

## 4 December 2026
- **Bots react to the game.** Every bot now talks during the game, not just Whiskas: it gets nervous
  when you are better, refuses to resign when you are crushing it, and gloats when you blunder.
  Its face changes to match. New lines in each bot's voice, in English and German.
- **Win animation:** when you beat a bot, the board flashes and a dark wave runs across it before
  the result screen opens.
- **Meme moments** (new switch in Me → settings, on by default):
  - **Laser eyes:** throw away a won game (leave a piece hanging or miss your mate) and the bot
    takes revenge. Its face drops onto the board, it says "Fuck you!" (Pip, a kid, just goes
    "Pew pew pew!"), and lasers from its eyes blow up your piece.
  - **Horror ending:** checkmate a bot and, half the time, the lights go out. The bot's face turns
    dark with red eyes, its king glows pink, and it whispers a creepy line.
  - New sounds for both (scripts/make-meme-sounds.py) and new voice lines in English and German.
- Changed the laser eyes: now the **coach** does it, not the bots. Blunder in a coach game, or reach
  one of your blunders in game review, and the coach screams "Fuck you!" in its angry voice, fires
  lasers at your piece, and the board fills up with rooks. The bots no longer swear.
- Remade the coach's blunder rage to match the meme clip frame by frame: the coach just says
  "Fuck you!", a white flash with a loud boom, its eyes start glowing, yellow lightning from its
  picture blows up your piece, a flash into a black screen with a board full of rooks (and the
  enemy king in the corner), a last flash fading to black, then back to the game and the coach's
  explanation. New boom sound; the old face-over-the-board version is gone.
- Remade the horror ending to match its meme clip too. It now comes when you **miss a checkmate in
  one** against a bot (no longer when you win): as your piece lands the lights cut out, the whole
  screen stays where it is but almost black, the bot's picture turns into a warped ghost with
  staring eyes, the king you didn't mate is solid pink, and a pink cross marks the square your piece
  went to. No words, just 10 seconds of new eerie music; then the lights come back and the game
  goes on. Winning shows the normal win animation again. The bots' creepy "haunt" lines are gone.
- Horror moment matched to the clip's dark frame, colour by colour: a pure black screen where only
  the bot's pieces glow dusty pink (all of them, also in your row of captured pieces), your own
  pieces are faint outlines, the light squares and coordinates are barely there, the bot's ghost is
  very dim, and the cross is pink too.
- New music for the horror moment: the closest free match to the meme clip's music. Out of 123
  slow, eerie tracks by Kevin MacLeod (free to use, CC BY 4.0), 10 seconds of "Satiate" came out
  closest (a dense, pulsing low band with eerie notes above). Credited in Me → settings and the README.
- Creepier horror music: 10 seconds of "The Dread" by Kevin MacLeod (CC BY 4.0), the most
  dissonant of the 123 eerie tracks (a dark drone with clashing tones), instead of "Satiate".
- The horror moment now also comes in **coach games**: miss a mate in one and the lights go out,
  with the coach's picture turning into the ghost. (If that move was also a blunder, you get the
  horror moment instead of the laser rage, never both.)
- The horror moment also plays in **game review**, on your move that let a mate in one slip
  (instead of the laser rage). After a horror moment the coach no longer explains that move, in
  review or in a coach game: the game just goes on.
- Coach rage: the board full of rooks is gone (it didn't make sense); after the lightning there's
  one last white flash fading to black, then back to the game. The coach now says "Fuck you."
  flat and calm in its normal voice, like in the clip, instead of screaming it.
- The coach's "Fuck you." is now the actual sound from the meme clip (the same for every coach,
  in English and German), instead of each coach's own recorded voice.
- The coach's rage is now a rare surprise: only about 1 blunder in 5 sets it off, and only in
  coach games (no longer in game review). After the rage the coach says nothing more about that
  move (no explanation, no retry); the game just goes on.
- Coach rage: much more fire and lightning, made to look as cheap and over the top as the meme
  clip. Fat bundles of crackling lightning from both eyes with forks and stray strikes, a big,
  ragged, flickering fireball with flame tongues, smoke and sparks, and it lasts longer.
- Coach rage matched 1:1 to the meme clip again, frame by frame: the flashes, lightning and last
  flash now come at the clip's exact times after "Fuck you." (0.86 s, 2.96 s, 5.33 s); the
  lightning is the clip's thin yellow strands from both glowing eyes, strong for a third of a
  second, then fading; the fire is a photo-like stock-style explosion on the piece (new frames,
  scripts/make-explosion.py), gone after 0.9 s. The eyes glow white like in the clip.
- **App themes:** a new Theme picker in Me → settings (instead of the Black theme switch) with five
  themes: Light and Black (the monochrome look), **Green** (dark warm grey with green buttons, a
  green-and-cream board and yellow move highlights, like the big chess sites), **Wood** (cream
  and brown) and **Ocean** (navy and blue). Each theme comes with its board (new Green board);
  you can still pick another board. In German too.
- **The app icon follows the theme** on iPhone and Android: the classic icon for Light, and the
  same pawn tile in each theme's colours for Black, Green, Wood and Ocean (iPhone shows a short
  "icon changed" note). Made by scripts/make-icons.swift; switched with expo-alternate-app-icons.
- Fixed on iPhone: in the dark themes the status bar (clock, battery) was black on black.
- **Learning path** (Learn tab → PATH): learn chess from the first move to grandmaster level in
  short lessons. 10 units, 60 lessons, 455 steps: the pieces, check and mate, first mates, winning
  material, opening principles, tactics, endgames, strategy, calculation and grandmaster ideas
  (prophylaxis, exchange sacrifices, triangulation, opposite bishops). The coach explains on a
  board; you make the moves, answer quick questions, play "capture every pawn" drills and solve
  practice puzzles (from the Lichess puzzle database). Missed tasks come back at the end of a
  lesson. XP, a daily streak, a test at the end of every unit, and "jump here" to test out of
  units you already know. All text is new, in English and German; every position, move and
  "best move" is checked automatically with Stockfish (scripts/check-path.ts).
- **New home screen:** your streak, your rating, the learning path (next lesson, CONTINUE) and the
  daily puzzle (on a small board) up top; then Play Online as the big button, Play Bots and Play
  with Coach, and small tiles for Pass & Play, Chess Clock and Chess.com Review. It fills the
  phone screen without scrolling; on wide screens it is two columns (play on the left, learning
  path and daily puzzle on the right). The Analysis board stays in its tab.
- Home screen brought in line with the design: a flame next to the streak, the daily puzzle on a
  clean little board (no coordinates) with its theme right under it ("Mate in 2 · White"), the
  next lessons as a full-width grid of icons, and a shorter Play Bots line.
- **Settings in one place:** a new Settings screen, opened with the gear on the home screen and at
  the top of the Me tab. Theme and board, language and sound, your coach (with the coach
  switches), board and games, bots and online, reset and credits. The Me tab now only shows
  you: profile, Lichess and chess.com, rating, stats, bots defeated and your games.
- Home: no more empty space in the daily puzzle card. The card is a bit wider so the board is
  bigger, with the puzzle's theme and rating right under it and SOLVE level with CONTINUE.
- The horror moment now also comes, rarely, after a **blunder**: about 1 blunder in 10, in bot
  games and coach games (in coach games when the coach doesn't rage). A missed mate in one still
  always brings it.
- **Coach comments fit the game again.** After your opponent's move the coach now reacts to
  what really happened: a threat, a check, a capture ("They took a piece. Can you take back?"),
  a take-back after your capture ("A trade."), or a quiet move. Opening remarks only come right
  when a new named opening is reached, not twenty moves later (it used to say "Ah, a proper
  opening" when the bot took your knight). New lines for all four coaches, normal and roast,
  in English and German.
- The coach no longer praises a move that gives away material in a won position (it called
  hanging your queen "excellent" because your winning chances barely moved): 3+ points dropped
  compared with the best line now counts as an inaccuracy.
- Bots no longer gloat or complain about a plain take-back in a trade.
- Puzzles: the buttons under the board after a wrong move no longer get cut off. Retry and
  Solution have their own row, with Close and Next / More puzzles below; the broken-looking close
  button is fixed.
- Coach Sage now teaches every learning-path lesson and reads each step aloud, says the "right"
  and hint lines, in English and German (recorded voices; chess notation is spoken as words).

## 30 November 2026
- **Bot pictures** and **Bot chat** switches in Me → settings. Turn off the bots' portraits (a letter
  is shown instead) and/or everything bots say: greetings, comments during the game and end-of-game
  lines, in text and voice. The coach keeps talking in coach games.

## 24 November 2026
- **Website:** the whole game now runs in the browser at https://monomate.pages.dev, free on Cloudflare
  Pages. On iPhone, "Add to Home Screen" gives it an app icon and full screen.
- Web fixes: fonts were missing on the website; text fields pushed buttons off the screen in browsers.
- Project saved to GitHub, with this history.
- **Release 1.0.0** on GitHub with the Android APK and Windows installer to download.
- Repository made public: https://github.com/andreinero/monomate

## 23 November 2026
- **Chess clock** for games on a real board: tap your half after your move, time controls from
  1 to 60 minutes with increment, pause, reset, screen stays on, buzz when time runs out.
- Game review scoring tuned to match other chess sites more closely: rating-aware win chances,
  new accuracy formula, better detection of missed wins ("Miss").

## 21–22 November 2026
- Faster coach games on iPhone: after a good move the coach no longer holds up the bot.
- Reported: the German coach calls every piece "Springer". Not reproduced yet (see Open issues).

## 20 November 2026
- Bot strength fix after a bot played far above its rating.
- Rougher German roast lines.

## 19 November 2026
- **German language:** all screens, coach texts and recorded voice lines.

## 18 November 2026
- **Windows version** (installer), shown in a phone-shaped window.
- **Chess.com games:** link your chess.com username and review your games in MonoMate.
- **Online play fixes:** room for chat text, clear message for a Lichess ban or cooldown.
- **Focus mode:** hides the opponent's name, picture and rating in online games.
- **Friends list** synced with Lichess, with challenges sent from MonoMate.
- Game analysis and coach brought closer to how strong chess sites judge moves.
- Coach no longer blames you for the opponent's mistakes; it says what *they* should have played.
- Faster review loading; coach and bot no longer talk or move over each other.
- Fixed dragging pieces highlighting the whole board on Windows. Whiskas the cat got stronger.

## 17 November 2026
- Whiskas says philosophical lines.
- Roast mode made much harsher; the coach screams on blunders. Shorter coach lines.
- Speed fixes on real phones; fixed a bot repeating its line and an Android sound bug.

## 16 November 2026
- **Name: MonoMate.**
- **Rating system:** pick your starting rating once; after that it only changes with rated games.
- **Online play through Lichess:** log in, play rated games, one combined account view.
- **Profile picture:** choose your own photo, with MonoMate's own picker screen.
- **Game review:** board-scan animation while analysing, coach explains each mistake,
  inaccuracy and blunder, and what would have been better.
- **Roast mode** for the coach, with many funny lines.
- **Whiskas, the cat bot:** shows a rating of 1 but plays like a grandmaster.
- Last-move arrows and black hint arrows in the app's style; bigger board.
- Deeper, more pleasant wooden move sounds; coach voice fixes (pauses, not cutting off, no overlap).
- Smarter low-rated bots (they now take a free queen).

## 15 November 2026
- **First version:** iPhone and Android app with a chess board, bots with personalities and
  the Stockfish engine, and a coach.
- Minimal black-and-white brutalist design with move animations.
- 10-minute game clock and move sounds.
- Human-sounding recorded voices for the coach and bots instead of robot speech.

## Open issues
- German coach reportedly says "Springer" for every piece (spoken and written). Needs an example
  screenshot or sentence to reproduce.
