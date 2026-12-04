import type { Unit } from './types';

/** Unit 6: the sharper tactics — discoveries, double check, deflection, decoy, removing the defender, in-between moves. */
const unit: Unit = {
  id: 'u6',
  title: { en: 'Tactics II', de: 'Taktik II' },
  about: {
    en: 'Discovered and double checks, deflection, decoys, removing the defender, in-between moves and mate in 2.',
    de: 'Abzug und Doppelschach, Ablenkung, Hinlenkung, Beseitigung des Verteidigers, Zwischenzüge und Matt in 2.',
  },
  rating: '1200–1400',
  lessons: [
    {
      id: 'u6-discovered',
      title: { en: 'Discovered attacks', de: 'Abzugsangriffe' },
      icon: '♗',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'A discovered attack: one piece steps aside and opens a line for the piece behind it. Now two pieces can attack at the same time.',
            de: 'Ein Abzugsangriff: Eine Figur geht zur Seite und öffnet die Linie für die Figur dahinter. Jetzt können zwei Figuren gleichzeitig angreifen.',
          },
          fen: '4q3/8/8/8/4N3/8/8/4R3 w - - 0 1',
          arrows: ['e4d6', 'e1e8'],
        },
        {
          kind: 'quiz',
          text: {
            en: 'Your knight jumps away from e4. Which black piece is then attacked by your rook?',
            de: 'Dein Springer springt von e4 weg. Welche schwarze Figur greift dann dein Turm an?',
          },
          fen: '4q1k1/5ppp/8/8/4N3/8/5PPP/4R1K1 w - - 0 1',
          options: [
            { en: 'The queen on e8', de: 'Die Dame auf e8' },
            { en: 'The king on g8', de: 'Den König auf g8' },
            { en: 'The pawn on f7', de: 'Den Bauern auf f7' },
          ],
          answer: 0,
          why: {
            en: 'The knight was blocking the e-file. Once it moves, the rook sees all the way to e8.',
            de: 'Der Springer hat die e-Linie versperrt. Sobald er zieht, sieht der Turm bis nach e8.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'You’re Black. Your rook on d8 stares at White’s queen, but your own knight is in the way. Move it with check!',
            de: 'Du spielst Schwarz. Dein Turm auf d8 zielt auf die weiße Dame, aber dein Springer steht im Weg. Zieh ihn mit Schach!',
          },
          fen: 'r2r2k1/pbq2ppp/1p6/1B6/3n4/2N5/PPPQ1PPP/R4RK1 b - - 0 1',
          line: ['d4f3'],
          best: true,
          hint: { en: 'Which knight jump attacks the white king?', de: 'Welcher Springersprung greift den weißen König an?' },
          done: {
            en: 'Check! After gxf3 your rook takes the queen on d2.',
            de: 'Schach! Nach gxf3 schlägt dein Turm die Dame auf d2.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'If the uncovered piece gives check, it’s a discovered check. The piece that moved may go almost anywhere, because the check must be answered first.',
            de: 'Gibt die freigelegte Figur Schach, ist es ein Abzugsschach. Die gezogene Figur darf fast überallhin, denn zuerst muss das Schach pariert werden.',
          },
          fen: '3qk3/8/8/4N3/8/8/8/4R3 w - - 0 1',
          arrows: ['e5c6', 'e1e8', 'c6d8'],
        },
        {
          kind: 'move',
          text: {
            en: 'This trap really happens in games. Your queen and the black king share the e-file. Find the knight move that wins the queen.',
            de: 'Diese Falle passiert wirklich in Partien. Deine Dame und der schwarze König stehen auf der e-Linie. Finde den Springerzug, der die Dame gewinnt.',
          },
          fen: 'rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5',
          line: ['e5c6'],
          best: true,
          hint: { en: 'Uncover the check and attack d8 at the same time.', de: 'Gib Abzugsschach und greif gleichzeitig d8 an.' },
          done: {
            en: 'Discovered check! Black has to block it, and then Nxd8 picks up the queen.',
            de: 'Abzugsschach! Schwarz muss es abwehren, danach holt Sxd8 die Dame.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'Why is a discovered check so dangerous?', de: 'Warum ist ein Abzugsschach so gefährlich?' },
          options: [
            { en: 'The check must be answered, so the moving piece can grab something', de: 'Das Schach muss pariert werden, also kann die gezogene Figur etwas holen' },
            { en: 'It is always checkmate', de: 'Es ist immer matt' },
            { en: 'You may move two pieces at once', de: 'Du darfst zwei Figuren auf einmal ziehen' },
          ],
          answer: 0,
          why: {
            en: 'Your opponent is busy with the check, so the piece that moved gets a free hit.',
            de: 'Dein Gegner ist mit dem Schach beschäftigt, also bekommt die gezogene Figur einen freien Schlag.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: uncover an attack.', de: 'Übung: Deck einen Angriff auf.' },
          themes: ['discoveredAttack', 'discoveredCheck'],
          min: 1200,
          max: 1600,
          count: 4,
        },
      ],
    },
    {
      id: 'u6-double',
      title: { en: 'Double check', de: 'Doppelschach' },
      icon: '♘',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'In a double check, two pieces give check at once. You can’t block two lines or capture two pieces, so the king must move.',
            de: 'Beim Doppelschach geben zwei Figuren gleichzeitig Schach. Zwei Linien sperren oder zwei Figuren schlagen geht nicht, also muss der König ziehen.',
          },
          fen: '4k3/8/3N4/8/8/8/8/4R3 b - - 0 1',
          arrows: ['d6e8', 'e1e8'],
        },
        {
          kind: 'quiz',
          text: { en: 'Your king is in double check. What can you do?', de: 'Dein König steht im Doppelschach. Was kannst du tun?' },
          options: [
            { en: 'Capture one of the checking pieces', de: 'Eine der Schach gebenden Figuren schlagen' },
            { en: 'Block one of the checks', de: 'Eines der Schachs abdecken' },
            { en: 'Only move the king', de: 'Nur den König ziehen' },
          ],
          answer: 2,
          why: {
            en: 'Capturing or blocking stops just one check. Only a king move can escape both.',
            de: 'Schlagen oder Dazwischenziehen stoppt nur ein Schach. Nur ein Königszug entkommt beiden.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'The black king is stuck at home and the e-file is open behind your knight. Jump with double check — it’s mate!',
            de: 'Der schwarze König steckt zu Hause fest, und hinter deinem Springer ist die e-Linie offen. Spring mit Doppelschach – das ist matt!',
          },
          fen: 'r1bqkb1r/pp1n1ppp/2p5/8/4N3/8/PPP2PPP/R1BQR1K1 w kq - 0 1',
          line: ['e4d6'],
          goal: 'mate',
          best: true,
          done: {
            en: 'Mate! Black could capture the knight, but not both checking pieces at once.',
            de: 'Matt! Schwarz könnte den Springer schlagen, aber nicht beide Angreifer zugleich.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'Double check doesn’t have to be mate to win. Find the knight jump that checks twice and also hits the black queen.',
            de: 'Ein Doppelschach muss nicht matt sein, um zu gewinnen. Finde den Springersprung, der doppelt Schach gibt und die Dame angreift.',
          },
          fen: 'r1b1k2r/pppq1ppp/2n5/8/4N3/8/PPP2PPP/R1BQR1K1 w kq - 0 1',
          line: ['e4f6', 'e8d8', 'f6d7'],
          best: true,
          hint: { en: 'gxf6 is not allowed in a double check.', de: 'gxf6 ist im Doppelschach nicht erlaubt.' },
          done: {
            en: 'The king had to step aside, and the queen fell.',
            de: 'Der König musste ausweichen, und die Dame fiel.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Knight plus long-range piece is the classic double check team. Look for it whenever a knight stands in front of your rook, queen or bishop.',
            de: 'Springer plus Langschrittler ist das klassische Doppelschach-Team. Achte darauf, wenn ein Springer vor deinem Turm, deiner Dame oder deinem Läufer steht.',
          },
          fen: '7k/8/8/4N3/8/8/1B6/8 w - - 0 1',
          arrows: ['b2h8', 'e5f7'],
        },
        {
          kind: 'move',
          text: {
            en: 'Mate in 2! Start with a double check, then the knight finishes alone.',
            de: 'Matt in 2! Beginne mit einem Doppelschach, dann setzt der Springer allein matt.',
          },
          fen: 'r4r1k/pp1q1p1p/2n5/4N3/8/8/PB3PPP/R4RK1 w - - 0 1',
          line: ['e5f7', 'h8g8', 'f7h6'],
          goal: 'mate',
          best: true,
          hint: { en: 'Take on f7: knight and bishop both check h8.', de: 'Schlag auf f7: Springer und Läufer geben beide Schach auf h8.' },
          done: {
            en: 'The king had one square, g8, and the knight followed it there. Beautiful!',
            de: 'Der König hatte nur g8, und der Springer ist ihm gefolgt. Wunderschön!',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: double check.', de: 'Übung: Doppelschach.' },
          themes: ['doubleCheck'],
          min: 1200,
          max: 1700,
          count: 3,
        },
      ],
    },
    {
      id: 'u6-deflection',
      title: { en: 'Deflection and decoy', de: 'Ablenkung und Hinlenkung' },
      icon: '♕',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Many pieces have a job, like guarding a square or another piece. Deflection forces the guard away, often with a capture it can’t ignore.',
            de: 'Viele Figuren haben eine Aufgabe, etwa ein Feld oder eine Figur zu decken. Die Ablenkung zwingt den Wächter weg, oft mit einem Schlag, den er nicht ignorieren kann.',
          },
          fen: '3r2k1/5ppp/3q4/8/8/8/8/4R3 w - - 0 1',
          marks: ['d6', 'e8'],
        },
        {
          kind: 'move',
          text: {
            en: 'The black rook guards both the queen and the back rank. Give it one job too many!',
            de: 'Der schwarze Turm deckt die Dame und die Grundreihe. Gib ihm eine Aufgabe zu viel!',
          },
          fen: '3r2k1/pp3ppp/3q4/8/5Q2/8/PP3PPP/4R1K1 w - - 0 1',
          line: ['f4d6'],
          best: true,
          hint: { en: 'What happens if the rook leaves d8?', de: 'Was passiert, wenn der Turm d8 verlässt?' },
          done: {
            en: 'If Rxd6, then Re8 is mate. The rook can’t do both jobs, so the queen is simply gone.',
            de: 'Nach Txd6 ist Te8 matt. Der Turm schafft nicht beide Aufgaben, also ist die Dame einfach weg.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'A piece that must guard two things at once is called…', de: 'Eine Figur, die zwei Dinge gleichzeitig decken muss, nennt man …' },
          options: [
            { en: 'Overloaded', de: 'Überlastet' },
            { en: 'Pinned', de: 'Gefesselt' },
            { en: 'Trapped', de: 'Eingesperrt' },
          ],
          answer: 0,
          why: {
            en: 'An overloaded piece is the perfect target for deflection: pull it away from one job.',
            de: 'Eine überlastete Figur ist das perfekte Ziel für Ablenkung: Lock sie von einer Aufgabe weg.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'A decoy (attraction) does the opposite: a sacrifice lures a piece, often the king, onto a bad square where a fork or mate is waiting.',
            de: 'Die Hinlenkung macht das Gegenteil: Ein Opfer lockt eine Figur, oft den König, auf ein schlechtes Feld, wo eine Gabel oder ein Matt wartet.',
          },
          fen: '5rk1/8/1q6/4N3/8/8/8/5R2 w - - 0 1',
          arrows: ['f1f8', 'e5d7'],
          marks: ['f8'],
        },
        {
          kind: 'move',
          text: {
            en: 'Lure the king to f8 with a sacrifice, then fork king and queen.',
            de: 'Lock den König mit einem Opfer nach f8, dann gabel König und Dame.',
          },
          fen: '5rk1/1p2n1pp/pqp5/4N3/8/2PQ4/PP4PP/5R1K w - - 0 1',
          line: ['f1f8', 'g8f8', 'e5d7'],
          best: true,
          hint: { en: 'Start with Rxf8+. The king has to take back.', de: 'Beginne mit Txf8+. Der König muss zurückschlagen.' },
          done: {
            en: 'Check and attack on b6: the queen is lost. The king went exactly where you wanted.',
            de: 'Schach und Angriff auf b6: Die Dame ist verloren. Der König ging genau dorthin, wo du ihn wolltest.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: deflect and decoy.', de: 'Übung: Ablenken und Hinlenken.' },
          themes: ['deflection', 'attraction'],
          min: 1200,
          max: 1700,
          count: 4,
        },
      ],
    },
    {
      id: 'u6-defender',
      title: { en: 'Removing the defender', de: 'Den Verteidiger beseitigen' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'If a piece is defended only once, capture or chase away its defender. Then the piece hangs, and you can take it.',
            de: 'Ist eine Figur nur einmal gedeckt, schlag oder vertreib ihren Verteidiger. Dann hängt die Figur, und du kannst sie nehmen.',
          },
          fen: '8/8/5n2/3b4/8/8/8/3R4 w - - 0 1',
          arrows: ['f6d5', 'd1d5'],
        },
        {
          kind: 'quiz',
          text: { en: 'Which black piece defends the bishop on d5?', de: 'Welche schwarze Figur deckt den Läufer auf d5?' },
          fen: 'r4rk1/ppq2ppp/5n2/3b2B1/7N/8/PPP1QPPP/3R1RK1 w - - 0 1',
          marks: ['d5'],
          options: [
            { en: 'The knight on f6', de: 'Der Springer auf f6' },
            { en: 'The queen on c7', de: 'Die Dame auf c7' },
            { en: 'The rook on f8', de: 'Der Turm auf f8' },
          ],
          answer: 0,
          why: { en: 'Only the knight guards d5. Your rook on d1 already attacks it.', de: 'Nur der Springer deckt d5. Dein Turm auf d1 greift ihn schon an.' },
        },
        {
          kind: 'move',
          text: {
            en: 'Now use it: take away the defender, and the bishop on d5 falls.',
            de: 'Jetzt nutz es: Nimm den Verteidiger weg, und der Läufer auf d5 fällt.',
          },
          fen: 'r4rk1/ppq2ppp/5n2/3b2B1/7N/8/PPP1QPPP/3R1RK1 w - - 0 1',
          line: ['g5f6'],
          best: true,
          done: {
            en: 'If Black takes back on f6, Rxd5 wins the bishop. A piece up!',
            de: 'Schlägt Schwarz auf f6 zurück, gewinnt Txd5 den Läufer. Eine Figur mehr!',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'A defender may also guard a mating square. Remove it, and the mate comes through.',
            de: 'Ein Verteidiger kann auch ein Mattfeld decken. Beseitige ihn, und das Matt kommt durch.',
          },
          fen: '8/8/3b4/8/6bq/5N2/7P/6K1 b - - 0 1',
          marks: ['h2'],
          arrows: ['g4f3', 'h4h2'],
        },
        {
          kind: 'move',
          text: {
            en: 'You’re Black. The knight on f3 is the only guard of h2, and it attacks your queen. Get rid of it!',
            de: 'Du spielst Schwarz. Der Springer auf f3 ist der einzige Wächter von h2 und greift deine Dame an. Weg mit ihm!',
          },
          fen: 'r4rk1/ppp2ppp/2nb4/8/6bq/3B1N2/PPP2PPP/R1BQ1RK1 b - - 0 1',
          line: ['g4f3'],
          best: true,
          done: {
            en: 'If gxf3, then Qxh2 is mate. White has to give up the queen instead.',
            de: 'Nach gxf3 ist Dxh2 matt. Weiß muss stattdessen die Dame hergeben.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'Your target is defended once and attacked once. What’s the plan?', de: 'Dein Ziel ist einmal gedeckt und einmal angegriffen. Was ist der Plan?' },
          options: [
            { en: 'Capture the target first', de: 'Zuerst das Ziel schlagen' },
            { en: 'Remove the defender, then capture', de: 'Den Verteidiger beseitigen, dann schlagen' },
            { en: 'Wait and see', de: 'Abwarten' },
          ],
          answer: 1,
          why: {
            en: 'Taking first only trades. Remove the defender, and the target is free.',
            de: 'Zuerst schlagen ist nur ein Tausch. Beseitige den Verteidiger, und das Ziel ist frei.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: remove the defender.', de: 'Übung: Beseitige den Verteidiger.' },
          themes: ['capturingDefender'],
          min: 1200,
          max: 1700,
          count: 4,
        },
      ],
    },
    {
      id: 'u6-zwischenzug',
      title: { en: 'In-between moves and mate in 2', de: 'Zwischenzüge und Matt in 2' },
      icon: '♔',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Don’t take back on autopilot. An in-between move (German: Zwischenzug) is a stronger move played first, often a check, before the expected recapture.',
            de: 'Schlag nicht automatisch zurück. Ein Zwischenzug ist ein stärkerer Zug, den du zuerst spielst, oft ein Schach, bevor du zurückschlägst.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'Black just took your queen on e2. Before you take back, is there something even better?',
            de: 'Schwarz hat gerade deine Dame auf e2 geschlagen. Bevor du zurückschlägst: Gibt es etwas noch Besseres?',
          },
          fen: '3r2k1/pp3pp1/7p/8/8/8/PP2qPPP/3R1BK1 w - - 0 1',
          line: ['d1d8'],
          best: true,
          hint: { en: 'Look at the black rook on d8. Who defends it now?', de: 'Schau auf den schwarzen Turm auf d8. Wer deckt ihn jetzt?' },
          done: {
            en: 'Rxd8+ first, Bxe2 next. You end up a whole rook ahead.',
            de: 'Erst Txd8+, dann Lxe2. Am Ende hast du einen ganzen Turm mehr.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'When is an in-between move the strongest?', de: 'Wann ist ein Zwischenzug am stärksten?' },
          options: [
            { en: 'When it’s a check or a threat that must be answered', de: 'Wenn es ein Schach oder eine Drohung ist, die beantwortet werden muss' },
            { en: 'When you are short of time', de: 'Wenn du wenig Zeit hast' },
            { en: 'Always, instead of recapturing', de: 'Immer, statt zurückzuschlagen' },
          ],
          answer: 0,
          why: {
            en: 'A forcing move keeps your opponent busy, so your recapture still waits for you afterwards.',
            de: 'Ein forcierender Zug beschäftigt den Gegner, also wartet dein Zurückschlagen danach noch auf dich.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'In a mate in 2, your first move forces the reply, often with a check or a sacrifice, and your second move mates. Look at checks first.',
            de: 'Bei Matt in 2 erzwingt dein erster Zug die Antwort, oft mit Schach oder Opfer, und dein zweiter Zug setzt matt. Schau zuerst auf Schachgebote.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'Mate in 2. The black king has no escape square on the back rank.',
            de: 'Matt in 2. Der schwarze König hat auf der Grundreihe kein Fluchtfeld.',
          },
          fen: '2r3k1/pp3ppp/8/3Q4/8/8/Pq3PPP/3R2K1 w - - 0 1',
          line: ['d5d8', 'c8d8', 'd1d8'],
          goal: 'mate',
          best: true,
          hint: { en: 'Sacrifice the queen on d8.', de: 'Opfere die Dame auf d8.' },
          done: {
            en: 'The rook had to take, and your other rook mated on the same square.',
            de: 'Der Turm musste schlagen, und dein anderer Turm setzte auf demselben Feld matt.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'You’re Black, mate in 2. Taking the queen is good, but there’s something much better.',
            de: 'Du spielst Schwarz, Matt in 2. Die Dame schlagen ist gut, aber es gibt viel Besseres.',
          },
          fen: '4r1k1/ppQ2ppp/8/4q3/8/8/PP3PPP/3R2K1 b - - 0 1',
          line: ['e5e1', 'd1e1', 'e8e1'],
          goal: 'mate',
          best: true,
          hint: { en: 'Your queen and rook share the e-file.', de: 'Deine Dame und dein Turm stehen auf der e-Linie.' },
          done: {
            en: 'Queen sacrifice, then back-rank mate. Checks first, always!',
            de: 'Damenopfer, dann Grundreihenmatt. Immer zuerst Schachgebote!',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: in-between moves and mate in 2.', de: 'Übung: Zwischenzüge und Matt in 2.' },
          themes: ['intermezzo', 'mateIn2'],
          min: 1200,
          max: 1700,
          count: 4,
        },
      ],
    },
    {
      id: 'u6-test',
      title: { en: 'Unit test', de: 'Abschlusstest' },
      icon: '★',
      test: { pass: 6 },
      steps: [
        {
          kind: 'move',
          text: { en: 'Win the queen with a discovered check.', de: 'Gewinn die Dame mit einem Abzugsschach.' },
          fen: 'r3k2r/ppq2p1p/2n3p1/4B3/8/2N5/PPP2PPP/3RRBK1 w kq - 0 1',
          line: ['e5c7'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You’re Black. Mate in one with a double check.', de: 'Du spielst Schwarz. Matt in einem Zug mit Doppelschach.' },
          fen: 'r1bqr1k1/ppp2ppp/8/2b1n3/8/8/PPPP1PPP/RNBQKB1R b KQ - 0 1',
          line: ['e5d3'],
          goal: 'mate',
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You’re Black. White’s rook has two jobs. Exploit it!', de: 'Du spielst Schwarz. Der weiße Turm hat zwei Aufgaben. Nutz das aus!' },
          fen: '4r1k1/pp3ppp/8/1q6/8/3Q4/PP3PPP/3R2K1 b - - 0 1',
          line: ['b5d3'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You’re Black. Remove a defender and win material.', de: 'Du spielst Schwarz. Beseitige einen Verteidiger und gewinn Material.' },
          fen: '3r1rk1/ppp1qppp/8/7n/3B2b1/5N2/PPQ2PPP/R4RK1 b - - 0 1',
          line: ['g4f3'],
          best: true,
        },
        {
          kind: 'move',
          text: {
            en: 'You’re Black. White just took your queen. Don’t rush to take back!',
            de: 'Du spielst Schwarz. Weiß hat gerade deine Dame geschlagen. Schlag nicht vorschnell zurück!',
          },
          fen: '3r1bk1/pp2Qppp/8/8/8/7P/PP3PP1/3R2K1 b - - 0 1',
          line: ['d8d1'],
          best: true,
        },
        {
          kind: 'move',
          text: {
            en: 'Mate in 2. Decoy a black piece onto g8, and the king is boxed in by its own army.',
            de: 'Matt in 2. Lock eine schwarze Figur nach g8, und der König ist von der eigenen Armee eingesperrt.',
          },
          fen: 'r4r1k/pp1b2pp/1qp4N/8/2Q5/8/PPP3PP/3R3K w - - 0 1',
          line: ['c4g8', 'f8g8', 'h6f7'],
          goal: 'mate',
          best: true,
        },
        {
          kind: 'quiz',
          text: { en: 'Your opponent gives double check. Which move can help?', de: 'Dein Gegner gibt Doppelschach. Welcher Zug kann helfen?' },
          options: [
            { en: 'Block with a bishop', de: 'Mit einem Läufer dazwischenziehen' },
            { en: 'Capture the knight that checks', de: 'Den Schach gebenden Springer schlagen' },
            { en: 'A king move', de: 'Ein Königszug' },
          ],
          answer: 2,
        },
        {
          kind: 'quiz',
          text: {
            en: 'You sacrifice a rook so the king must step onto a square where your knight forks it. What is that idea called?',
            de: 'Du opferst einen Turm, damit der König auf ein Feld muss, wo dein Springer ihn gabelt. Wie heißt diese Idee?',
          },
          options: [
            { en: 'Deflection', de: 'Ablenkung' },
            { en: 'Decoy', de: 'Hinlenkung' },
            { en: 'Zwischenzug', de: 'Zwischenzug' },
          ],
          answer: 1,
        },
      ],
    },
  ],
};

export default unit;
