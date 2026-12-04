import type { Unit } from './types';

/** Unit 4: the basic tactics that win material — loose pieces, forks, pins, skewers, trapped pieces. */
const unit: Unit = {
  id: 'u4',
  title: { en: 'Winning material', de: 'Material gewinnen' },
  about: {
    en: 'Spot loose pieces, count attackers, and win material with forks, pins and skewers.',
    de: 'Lose Figuren erkennen, Angreifer zählen und mit Gabeln, Fesselungen und Spießen Material gewinnen.',
  },
  rating: '800–1000',
  lessons: [
    {
      id: 'u4-hanging',
      title: { en: 'Hanging pieces', de: 'Hängende Figuren' },
      icon: '♙',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Many games are decided by a piece somebody forgot to defend. Before every move, ask: what can I take, and what can my opponent take?',
            de: 'Viele Partien entscheidet eine Figur, die jemand zu decken vergessen hat. Frag dich vor jedem Zug: Was kann ich schlagen, und was kann mein Gegner schlagen?',
          },
        },
        {
          kind: 'move',
          text: { en: 'Black’s bishop on d5 has no defender. Take it!', de: 'Der schwarze Läufer auf d5 hat keinen Beschützer. Schlag ihn!' },
          fen: 'r4rk1/pp3ppp/8/3b4/8/2N5/PPP2PPP/3R1RK1 w - - 0 15',
          line: ['d1d5'],
          also: { 0: ['c3d5'] },
          best: true,
          done: { en: 'A free bishop. Pieces nobody guards are called hanging.', de: 'Ein Läufer umsonst. Figuren, die niemand deckt, nennt man hängend.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'If a piece is defended, count: attackers against defenders. With more attackers you can usually win it. Start capturing with your cheapest piece.',
            de: 'Ist eine Figur gedeckt, zähl: Angreifer gegen Verteidiger. Mit mehr Angreifern gewinnst du sie meistens. Schlag zuerst mit deiner billigsten Figur.',
          },
          fen: 'r2q1rk1/pp3ppp/8/3n4/8/1BN5/PPP2PPP/R2Q1RK1 w - - 0 14',
          arrows: ['c3d5', 'b3d5', 'd1d5', 'd8d5'],
        },
        {
          kind: 'move',
          text: {
            en: 'Three white pieces attack the knight on d5; only the queen defends it. Win the knight!',
            de: 'Drei weiße Figuren greifen den Springer auf d5 an, nur die Dame deckt ihn. Gewinne den Springer!',
          },
          fen: 'r2q1rk1/pp3ppp/8/3n4/8/1BN5/PPP2PPP/R2Q1RK1 w - - 0 14',
          line: ['c3d5'],
          also: { 0: ['b3d5', 'd1d5'] },
          best: true,
          done: { en: 'Three against one: the knight falls.', de: 'Drei gegen einen: Der Springer fällt.' },
        },
        {
          kind: 'quiz',
          text: { en: 'White’s knight takes the pawn on d5. Good idea?', de: 'Der weiße Springer schlägt den Bauern auf d5. Gute Idee?' },
          fen: '8/8/4pn2/3p4/8/2N2B2/8/8 w - - 0 1',
          options: [
            { en: 'Yes, d5 is attacked twice', de: 'Ja, d5 wird zweimal angegriffen' },
            { en: 'No: two attackers, two defenders', de: 'Nein: zwei Angreifer, zwei Verteidiger' },
          ],
          answer: 1,
          why: {
            en: 'After Nxd5 exd5 Bxd5 Nxd5, White has given a knight and a bishop for two pawns.',
            de: 'Nach Sxd5 exd5 Lxd5 Sxd5 hat Weiß Springer und Läufer für zwei Bauern hergegeben.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'Your queen can take the pawn on e5. Should she?', de: 'Deine Dame kann den Bauern auf e5 schlagen. Soll sie?' },
          fen: '8/8/3p4/4p3/8/8/1Q6/8 w - - 0 1',
          options: [
            { en: 'Yes, a pawn is a pawn', de: 'Ja, Bauer ist Bauer' },
            { en: 'No, the d6 pawn takes my queen', de: 'Nein, der Bauer d6 schlägt meine Dame' },
          ],
          answer: 1,
          why: { en: 'Counting is not enough: 9 points for 1 is a terrible deal.', de: 'Zählen allein reicht nicht: 9 Punkte für 1 ist ein schlechtes Geschäft.' },
        },
        {
          kind: 'move',
          text: {
            en: 'Black’s bishop attacks your queen. Before you run: is that bishop even defended?',
            de: 'Der schwarze Läufer greift deine Dame an. Bevor du fliehst: Ist der Läufer überhaupt gedeckt?',
          },
          fen: 'r2qk1nr/ppp1bppp/3p4/4p3/2BnP1b1/2NP4/PPP2PPP/R1BQ1RK1 w kq - 6 7',
          line: ['d1g4'],
          best: true,
          hint: { en: 'Your queen can capture the attacker.', de: 'Deine Dame kann den Angreifer schlagen.' },
          done: { en: 'The attacker was hanging. Always check if a threat is safe.', de: 'Der Angreifer hing. Prüf immer, ob eine Drohung sicher steht.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: find the piece that is hanging.', de: 'Übung: Finde die Figur, die hängt.' },
          themes: ['hangingPiece'],
          min: 800,
          max: 1300,
          count: 3,
        },
      ],
    },
    {
      id: 'u4-forks',
      title: { en: 'Forks', de: 'Gabeln' },
      icon: '♘',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'A fork is one piece attacking two at once. Your opponent can save only one of them. Knights are the masters of the fork.',
            de: 'Eine Gabel ist eine Figur, die zwei auf einmal angreift. Dein Gegner kann nur eine retten. Springer sind die Meister der Gabel.',
          },
          fen: 'r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1',
          arrows: ['c7e8', 'c7a8'],
        },
        {
          kind: 'move',
          text: { en: 'Find the knight jump that checks the king and attacks the rook.', de: 'Finde den Springersprung, der dem König Schach bietet und den Turm angreift.' },
          fen: '2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 30',
          line: ['d5e7', 'g8f8', 'e7c8'],
          best: true,
          done: { en: 'The king had to move, and the rook was yours.', de: 'Der König musste ziehen, und der Turm gehörte dir.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'A fork of king and queen is called a royal fork. The king must step away, and the queen is lost.',
            de: 'Eine Gabel auf König und Dame heißt Familienschach. Der König muss weg, und die Dame ist verloren.',
          },
          fen: '3q4/6k1/4N3/8/8/8/8/6K1 b - - 0 1',
          arrows: ['e6g7', 'e6d8'],
        },
        {
          kind: 'move',
          text: { en: 'Black’s king and queen are a knight’s jump apart. Fork them!', de: 'Schwarzer König und Dame stehen einen Springersprung auseinander. Gabel sie!' },
          fen: 'r2q3k/pp4pp/2p5/4N3/8/8/PPP2PPP/4R1K1 w - - 0 22',
          line: ['e5f7', 'h8g8', 'f7d8'],
          best: true,
          hint: { en: 'Look at the square f7.', de: 'Schau auf das Feld f7.' },
          done: { en: 'A knight for a queen. Royal forks win games.', de: 'Ein Springer für eine Dame. Familienschachs gewinnen Partien.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Pawns fork too. A pawn attacking two pieces is the cheapest fork of all: whatever it takes, you win.',
            de: 'Auch Bauern gabeln. Ein Bauer, der zwei Figuren angreift, ist die billigste Gabel: Was er auch schlägt, du gewinnst.',
          },
          fen: '8/8/8/2n1b3/3P4/8/8/8 w - - 0 1',
          arrows: ['d4c5', 'd4e5'],
        },
        {
          kind: 'move',
          text: {
            en: 'A famous trick: Black gave the knight on e4 and now wins it back with a pawn fork. Find it!',
            de: 'Ein berühmter Trick: Schwarz hat den Springer auf e4 gegeben und holt ihn jetzt mit einer Bauerngabel zurück. Finde sie!',
          },
          fen: 'r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq - 0 5',
          line: ['d7d5'],
          best: true,
          done: { en: 'd5 hits the bishop and the knight. Black gets the piece back.', de: 'd5 greift Läufer und Springer an. Schwarz bekommt die Figur zurück.' },
        },
        {
          kind: 'move',
          text: { en: 'Queens fork too, often with check. Check the king and hit the loose rook.', de: 'Auch Damen gabeln, oft mit Schach. Biete Schach und greif den losen Turm an.' },
          fen: '8/r4pkp/4b1p1/8/8/P7/3Q1PPP/1R4K1 w - - 0 30',
          line: ['d2d4'],
          best: true,
          done: { en: 'Check! The king must move, and then the rook on a7 falls. That’s a queen fork.', de: 'Schach! Der König muss ziehen, danach fällt der Turm auf a7. Das ist eine Damengabel.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Why is a fork with check so strong?', de: 'Warum ist eine Gabel mit Schach so stark?' },
          options: [
            { en: 'The opponent must deal with the check first', de: 'Der Gegner muss sich zuerst um das Schach kümmern' },
            { en: 'A check always wins the game', de: 'Ein Schach gewinnt immer die Partie' },
            { en: 'The king cannot move after a check', de: 'Nach einem Schach kann der König nicht ziehen' },
          ],
          answer: 0,
          why: { en: 'No time to save the other piece, so it simply falls.', de: 'Keine Zeit, die andere Figur zu retten, also fällt sie einfach.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: find the fork.', de: 'Übung: Finde die Gabel.' },
          themes: ['fork'],
          min: 800,
          max: 1300,
          count: 4,
        },
      ],
    },
    {
      id: 'u4-pins',
      title: { en: 'Pins', de: 'Fesselungen' },
      icon: '♗',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The bishop pins the knight on c6 to the king. The knight may not move at all, as that would expose the king. This is an absolute pin.',
            de: 'Der Läufer fesselt den Springer c6 an den König. Der Springer darf gar nicht ziehen, sonst stünde der König im Schach. Das ist eine absolute Fesselung.',
          },
          fen: 'r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
          arrows: ['b5e8'],
        },
        {
          kind: 'learn',
          text: {
            en: 'Here the knight on f6 is pinned to the queen. It may move, but then the queen is lost. That’s a relative pin.',
            de: 'Hier ist der Springer f6 an die Dame gefesselt. Er darf ziehen, aber dann ist die Dame weg. Das ist eine relative Fesselung.',
          },
          fen: 'rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4',
          arrows: ['g5d8'],
        },
        {
          kind: 'quiz',
          text: { en: 'Can the knight on f6 move away here?', de: 'Darf der Springer f6 hier wegziehen?' },
          fen: 'rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4',
          options: [
            { en: 'No, the rules forbid it', de: 'Nein, die Regeln verbieten es' },
            { en: 'Yes, but Black loses the queen', de: 'Ja, aber Schwarz verliert die Dame' },
            { en: 'Yes, and nothing happens', de: 'Ja, und nichts passiert' },
          ],
          answer: 1,
          why: { en: 'Only a pin to the king is absolute. Pins to other pieces just make moving costly.', de: 'Nur eine Fesselung an den König ist absolut. Bei anderen Figuren wird das Wegziehen nur teuer.' },
        },
        {
          kind: 'move',
          text: {
            en: 'Black’s knight on e5 is pinned to the king by your rook. A pinned piece can’t run, so attack it with a pawn!',
            de: 'Der schwarze Springer e5 ist durch deinen Turm an den König gefesselt. Er kann nicht fliehen, also greif ihn mit einem Bauern an!',
          },
          fen: 'r3k2r/ppp2ppp/3b4/4n3/8/2N5/PPP2PPP/R1B1R1K1 w kq - 0 13',
          line: ['f2f4'],
          best: true,
          done: { en: 'The knight is stuck and falls next move.', de: 'Der Springer steckt fest und fällt im nächsten Zug.' },
        },
        {
          kind: 'move',
          text: { en: 'Pin the black queen to her king.', de: 'Fessle die schwarze Dame an ihren König.' },
          fen: 'r3k2r/ppp2ppp/2n1q3/8/8/2N5/PPPQ1PPP/R4RK1 w kq - 0 12',
          line: ['a1e1'],
          also: { 0: ['f1e1'] },
          best: true,
          done: { en: 'The queen can’t leave the e-file. Black must give her up for a rook.', de: 'Die Dame kann die e-Linie nicht verlassen. Schwarz muss sie für einen Turm hergeben.' },
        },
        {
          kind: 'move',
          text: {
            en: 'The f7 pawn seems to guard the knight on g6. But your bishop pins it to the king. Take the knight!',
            de: 'Der Bauer f7 scheint den Springer g6 zu decken. Aber dein Läufer fesselt ihn an den König. Schlag den Springer!',
          },
          fen: 'r1b2rk1/pp2qpp1/2p3np/8/2B5/3Q4/PPP2PPP/R1B2RK1 w - - 0 12',
          line: ['d3g6'],
          best: true,
          done: { en: 'A pinned piece only pretends to defend. It can’t take back.', de: 'Eine gefesselte Figur deckt nur zum Schein. Sie kann nicht zurückschlagen.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: use the pin.', de: 'Übung: Nutze die Fesselung.' },
          themes: ['pin'],
          min: 800,
          max: 1300,
          count: 3,
        },
      ],
    },
    {
      id: 'u4-skewers',
      title: { en: 'Skewers', de: 'Spieße' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'A skewer is a pin turned around: the more valuable piece stands in front. When it steps aside, you take the piece behind it.',
            de: 'Ein Spieß ist eine umgedrehte Fesselung: Die wertvollere Figur steht vorne. Geht sie zur Seite, schlägst du die Figur dahinter.',
          },
          fen: '4q3/3k4/8/1B6/8/8/8/6K1 b - - 0 1',
          arrows: ['b5e8'],
        },
        {
          kind: 'quiz',
          text: { en: 'What is the difference between a pin and a skewer?', de: 'Was ist der Unterschied zwischen Fesselung und Spieß?' },
          options: [
            { en: 'Pin: valuable piece behind. Skewer: in front', de: 'Fesselung: wertvolle Figur hinten. Spieß: vorne' },
            { en: 'Skewers only work with rooks', de: 'Spieße gehen nur mit Türmen' },
            { en: 'There is no difference', de: 'Es gibt keinen Unterschied' },
          ],
          answer: 0,
          why: { en: 'Bishops, rooks and queens can both pin and skewer.', de: 'Läufer, Türme und Damen können fesseln und aufspießen.' },
        },
        {
          kind: 'move',
          text: { en: 'Check the king along the rank and win the rook behind it.', de: 'Biete dem König auf der Reihe Schach und gewinne den Turm dahinter.' },
          fen: '8/8/r3k3/6p1/8/6P1/5PK1/7R w - - 0 45',
          line: ['h1h6', 'e6d5', 'h6a6'],
          best: true,
          done: { en: 'The king stepped aside and the rook was left alone.', de: 'Der König trat zur Seite, und der Turm stand allein da.' },
        },
        {
          kind: 'move',
          text: { en: 'A bishop skewer: check the king, then collect the rook in the corner.', de: 'Ein Läuferspieß: Schach dem König, dann holst du den Turm in der Ecke.' },
          fen: 'r7/8/p1k5/1p3p2/8/2P5/1P3PPP/3B2K1 w - - 0 30',
          line: ['d1f3', 'c6d6', 'f3a8'],
          best: true,
          hint: { en: 'King and rook stand on the same long diagonal.', de: 'König und Turm stehen auf derselben langen Diagonale.' },
          done: { en: 'The long diagonal did the work.', de: 'Die lange Diagonale hat die Arbeit gemacht.' },
        },
        {
          kind: 'quiz',
          text: {
            en: 'Your bishop checks the king, and the queen stands behind the king on the same diagonal. What happens?',
            de: 'Dein Läufer bietet Schach, und die Dame steht hinter dem König auf derselben Diagonale. Was passiert?',
          },
          options: [
            { en: 'The king moves and I win the queen', de: 'Der König zieht, und ich gewinne die Dame' },
            { en: 'The queen protects the king, nothing happens', de: 'Die Dame schützt den König, nichts passiert' },
            { en: 'It is checkmate', de: 'Es ist Schachmatt' },
          ],
          answer: 0,
          why: { en: 'Unless the check can be blocked or the bishop taken, the queen is lost.', de: 'Wenn das Schach nicht verstellt oder der Läufer geschlagen werden kann, ist die Dame verloren.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: find the skewer.', de: 'Übung: Finde den Spieß.' },
          themes: ['skewer'],
          min: 800,
          max: 1300,
          count: 3,
        },
      ],
    },
    {
      id: 'u4-trapped',
      title: { en: 'Trapped pieces and trades', de: 'Gefangene Figuren und Tausch' },
      icon: '♕',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'A piece with no safe square is trapped: attack it and it is lost. Pieces on the edge of the board, far from home, are in the most danger.',
            de: 'Eine Figur ohne sicheres Feld ist gefangen: Greif sie an, und sie ist verloren. Am meisten gefährdet sind Figuren am Rand, weit weg von zu Hause.',
          },
        },
        {
          kind: 'move',
          text: { en: 'Black’s bishop grabbed the a2 pawn. Lock it in with one pawn move!', de: 'Der schwarze Läufer hat den Bauern a2 genommen. Sperr ihn mit einem Bauernzug ein!' },
          fen: '8/5pk1/6p1/7p/8/5N2/bPP2PPP/3K4 w - - 0 30',
          line: ['b2b3'],
          best: true,
          done: { en: 'The bishop has no way out. Your king walks over and eats it.', de: 'Der Läufer kommt nicht mehr raus. Dein König geht hin und frisst ihn.' },
        },
        {
          kind: 'move',
          text: {
            en: 'White’s queen just took on d4. Hit her with a pawn, and the bishop on b3 will be next.',
            de: 'Die weiße Dame hat gerade auf d4 geschlagen. Greif sie mit einem Bauern an, dann ist der Läufer b3 als Nächstes dran.',
          },
          fen: 'r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8',
          line: ['c7c5'],
          best: true,
          done: { en: 'After the queen moves, …Be6 and …c4 shut the bishop in. This trap is called Noah’s Ark.', de: 'Nach dem Damenzug sperren …Le6 und …c4 den Läufer ein. Diese Falle heißt Arche-Noah-Falle.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Trading means swapping pieces of equal value. When you are ahead, trade pieces: the fewer pieces left, the more your extra one counts.',
            de: 'Tauschen heißt, gleich wertvolle Figuren abzugeben. Bist du vorne, tausche Figuren: Je weniger übrig sind, desto mehr zählt deine zusätzliche.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'You are a knight up. Your opponent offers to trade queens. Accept?', de: 'Du hast einen Springer mehr. Dein Gegner bietet den Damentausch an. Annehmen?' },
          options: [
            { en: 'Yes, trades help the side that is ahead', de: 'Ja, Tausch hilft der Seite, die vorne liegt' },
            { en: 'No, never trade queens', de: 'Nein, nie die Damen tauschen' },
          ],
          answer: 0,
          why: { en: 'When you are behind it’s the other way round: keep pieces on and look for chances.', de: 'Liegst du hinten, ist es umgekehrt: Behalte Figuren auf dem Brett und such nach Chancen.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Which trade loses material?', de: 'Welcher Tausch verliert Material?' },
          options: [
            { en: 'Bishop for knight', de: 'Läufer gegen Springer' },
            { en: 'Rook for knight', de: 'Turm gegen Springer' },
            { en: 'Queen for queen', de: 'Dame gegen Dame' },
          ],
          answer: 1,
          why: { en: 'A rook is worth about 5, a knight about 3.', de: 'Ein Turm ist etwa 5 wert, ein Springer etwa 3.' },
        },
        {
          kind: 'move',
          text: { en: 'You are a knight up. Trade the queens!', de: 'Du hast einen Springer mehr. Tausch die Damen!' },
          fen: '6k1/pp3ppp/8/4p3/3q4/2N5/PP3PPP/3Q2K1 w - - 0 25',
          line: ['d1d4'],
          done: { en: 'Without queens Black has no counterplay, and your extra knight decides.', de: 'Ohne Damen hat Schwarz kein Gegenspiel, und dein Mehrspringer entscheidet.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: catch the trapped piece.', de: 'Übung: Fang die gefangene Figur.' },
          themes: ['trappedPiece'],
          min: 900,
          max: 1400,
          count: 3,
        },
      ],
    },
    {
      id: 'u4-test',
      title: { en: 'Unit test', de: 'Abschlusstest' },
      icon: '★',
      test: { pass: 6 },
      steps: [
        {
          kind: 'move',
          text: { en: 'Count attackers and defenders, then win the knight on e4.', de: 'Zähl Angreifer und Verteidiger, dann gewinne den Springer e4.' },
          fen: '4r1k1/pp3ppp/2p5/8/4n3/2N5/PPP2PPP/4R1K1 w - - 0 22',
          line: ['c3e4'],
          also: { 0: ['e1e4'] },
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'Black chased your knight with …a6. Where should it jump?', de: 'Schwarz hat deinen Springer mit …a6 verjagt. Wohin soll er springen?' },
          fen: 'r3kb1r/1p3ppp/p3pn2/1N6/8/8/PPP2PPP/R1B1KB1R w KQkq - 0 10',
          line: ['b5c7'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'Pin the black queen to her king.', de: 'Fessle die schwarze Dame an ihren König.' },
          fen: 'r4r1k/ppp2p1p/4bqp1/8/8/2P1B3/PP2QPPP/3R2K1 w - - 0 18',
          line: ['e3d4'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'Win the black rook with a skewer.', de: 'Gewinne den schwarzen Turm mit einem Spieß.' },
          fen: '8/6p1/8/3k3r/8/8/5PPP/R5K1 w - - 0 40',
          line: ['a1a5'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'Find the pawn fork.', de: 'Finde die Bauerngabel.' },
          fen: 'r2qkbnr/ppp2ppp/2npb3/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq - 1 5',
          line: ['d4d5'],
          best: true,
        },
        {
          kind: 'quiz',
          text: { en: 'A rook attacks a knight, and behind the knight stands the king. What is this?', de: 'Ein Turm greift einen Springer an, und hinter dem Springer steht der König. Was ist das?' },
          options: [
            { en: 'A skewer', de: 'Ein Spieß' },
            { en: 'A pin', de: 'Eine Fesselung' },
            { en: 'A fork', de: 'Eine Gabel' },
          ],
          answer: 1,
        },
        {
          kind: 'quiz',
          text: { en: 'A pawn is attacked twice and defended twice. Can you win it?', de: 'Ein Bauer wird zweimal angegriffen und zweimal gedeckt. Kannst du ihn gewinnen?' },
          options: [
            { en: 'Yes', de: 'Ja' },
            { en: 'Usually not', de: 'Meistens nicht' },
          ],
          answer: 1,
        },
        {
          kind: 'quiz',
          text: { en: 'You are a rook down. Should you trade pieces?', de: 'Du hast einen Turm weniger. Solltest du Figuren tauschen?' },
          options: [
            { en: 'Yes, as many as possible', de: 'Ja, so viele wie möglich' },
            { en: 'No, keep pieces on and fight', de: 'Nein, Figuren behalten und kämpfen' },
          ],
          answer: 1,
        },
      ],
    },
  ],
};

export default unit;
