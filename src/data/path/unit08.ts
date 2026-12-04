import type { Unit } from './types';

/** Unit 8: strategy. Pawn structure, outposts, open files, weak squares and making a plan. */
const unit: Unit = {
  id: 'u8',
  title: { en: 'Strategy', de: 'Strategie' },
  about: {
    en: 'Pawn structure, outposts, open files, weak squares and how to make a plan.',
    de: 'Bauernstruktur, Vorposten, offene Linien, schwache Felder und wie man einen Plan macht.',
  },
  rating: '1600–1800',
  lessons: [
    {
      id: 'u8-pawns',
      title: { en: 'Pawn structure', de: 'Bauernstruktur' },
      icon: '♙',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Pawns can’t move back, so every pawn move shapes the rest of the game. White’s d4 pawn has no friends on the c- or e-file: it is isolated.',
            de: 'Bauern können nicht zurück, darum prägt jeder Bauernzug die ganze Partie. Der weiße d4-Bauer hat keine Nachbarn auf der c- oder e-Linie: Er ist isoliert.',
          },
          fen: 'r1br2k1/pp2qppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R2Q1RK1 w - - 4 12',
          marks: ['d4'],
        },
        {
          kind: 'learn',
          text: {
            en: 'An isolated pawn gives you open lines and the e5 square for a knight: good for attacking. But no pawn can defend it, and d5 in front of it is a perfect blockade square.',
            de: 'Ein isolierter Bauer bringt offene Linien und das Feld e5 für einen Springer: gut zum Angreifen. Aber kein Bauer kann ihn decken, und d5 davor ist ein ideales Blockadefeld.',
          },
          fen: 'r1br2k1/pp2qppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R2Q1RK1 w - - 4 12',
          marks: ['d5', 'e5'],
          arrows: ['f3e5'],
        },
        {
          kind: 'learn',
          text: {
            en: 'Doubled pawns stand on the same file, like White’s c3 and c4. They are clumsy and hard to defend, but here White got the bishop pair and the half-open b-file for them.',
            de: 'Doppelbauern stehen auf derselben Linie, wie die weißen Bauern c3 und c4. Sie sind schwerfällig und schwer zu decken, aber Weiß hat dafür das Läuferpaar und die halboffene b-Linie.',
          },
          fen: 'rnbq1rk1/pp1p1ppp/4pn2/2p5/2PP4/P1P1P3/5PPP/R1BQKBNR w KQ - 1 7',
          marks: ['c3', 'c4'],
        },
        {
          kind: 'learn',
          text: {
            en: 'Black’s d6 pawn is backward: its neighbours have gone, so no pawn can ever protect it. And d5 in front of it is a hole White would love to own.',
            de: 'Der schwarze d6-Bauer ist rückständig: Seine Nachbarn sind weg, kein Bauer kann ihn je decken. Und d5 davor ist ein Loch, das Weiß gern besetzen möchte.',
          },
          fen: 'rnbq1rk1/1p2bppp/p2p1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQ1RK1 w - - 4 9',
          marks: ['d6', 'd5'],
        },
        {
          kind: 'quiz',
          text: { en: 'What do you call a pawn with no friendly pawns on the files next to it?', de: 'Wie heißt ein Bauer, der auf den Nachbarlinien keine eigenen Bauern hat?' },
          options: [
            { en: 'Isolated', de: 'Isoliert' },
            { en: 'Backward', de: 'Rückständig' },
            { en: 'Doubled', de: 'Doppelbauer' },
          ],
          answer: 0,
          why: { en: 'With no neighbours, only pieces can defend it.', de: 'Ohne Nachbarn können ihn nur Figuren decken.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'A passed pawn has no enemy pawns in front of it or on the files beside it. Only pieces can stop it, so remember: passed pawns must be pushed!',
            de: 'Ein Freibauer hat keine gegnerischen Bauern vor sich oder auf den Nachbarlinien. Nur Figuren können ihn stoppen, darum gilt: Freibauern müssen laufen!',
          },
          fen: '8/5pk1/6p1/3P3p/7P/6P1/5PK1/8 w - - 0 1',
          arrows: ['d5d8'],
        },
        {
          kind: 'move',
          text: { en: 'Your b-pawn is passed. Find the move that wins the race against the black king.', de: 'Dein b-Bauer ist frei. Finde den Zug, der das Wettrennen gegen den schwarzen König gewinnt.' },
          fen: '8/8/8/7p/1P4k1/8/6K1/8 w - - 0 1',
          line: ['b4b5'],
          best: true,
          hint: { en: 'Draw a square from the pawn to the last rank. Can the king still step into it?', de: 'Zeichne ein Quadrat vom Bauern bis zur letzten Reihe. Kann der König noch hineintreten?' },
          done: { en: 'Right! After b5 the king is outside the pawn’s square and can never catch it.', de: 'Richtig! Nach b5 steht der König außerhalb des Quadrats und holt den Bauern nie ein.' },
        },
        {
          kind: 'move',
          text: { en: 'Three pawns against three, but you can force a passed pawn. Find the breakthrough!', de: 'Drei Bauern gegen drei, aber du kannst einen Freibauern erzwingen. Finde den Durchbruch!' },
          fen: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
          line: ['b5b6', 'c7b6', 'a5a6', 'b7a6', 'c5c6'],
          best: true,
          hint: { en: 'Give up the middle pawn first.', de: 'Gib zuerst den mittleren Bauern.' },
          done: { en: 'The classic breakthrough: the c-pawn runs through and queens.', de: 'Der klassische Durchbruch: Der c-Bauer läuft durch und wird zur Dame.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: make your pawns count.', de: 'Übung: Lass deine Bauern zählen.' },
          themes: ['advancedPawn'],
          min: 1600,
          max: 2000,
          count: 3,
        },
      ],
    },
    {
      id: 'u8-outposts',
      title: { en: 'Outposts and bishops', de: 'Vorposten und Läufer' },
      icon: '♘',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'An outpost is a square in the enemy half that no enemy pawn can ever attack, best guarded by your own pawn. A knight planted there, like this one on d5, is a monster.',
            de: 'Ein Vorposten ist ein Feld in der gegnerischen Hälfte, das kein gegnerischer Bauer je angreifen kann, am besten von einem eigenen Bauern gedeckt. Ein Springer dort, wie auf d5, ist ein Monster.',
          },
          fen: 'r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 1 10',
          orientation: 'w',
          marks: ['d5'],
        },
        {
          kind: 'quiz',
          text: { en: 'Which marked square is a real outpost for White’s knights?', de: 'Welches markierte Feld ist ein echter Vorposten für die weißen Springer?' },
          fen: 'rnbq1rk1/1p2bppp/p2p1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQ1RK1 w - - 4 9',
          marks: ['d5', 'f5', 'b5'],
          options: [
            { en: 'd5', de: 'd5' },
            { en: 'f5', de: 'f5' },
            { en: 'b5', de: 'b5' },
          ],
          answer: 0,
          why: {
            en: 'A knight on b5 is hit by the a6 pawn, and on f5 by …g6. On d5 no black pawn can ever touch it.',
            de: 'Auf b5 greift der a6-Bauer an, auf f5 kommt …g6. Auf d5 kann ihn kein schwarzer Bauer je vertreiben.',
          },
        },
        {
          kind: 'move',
          text: { en: 'Your e3 knight can jump to a great outpost, and it comes with a threat. Find it!', de: 'Dein Springer auf e3 kann auf einen starken Vorposten springen, und das mit Drohung. Finde den Zug!' },
          fen: 'r1bn1r2/1p3pk1/p2pnqp1/2p1p1Np/2B1P2P/P1PPN3/1P3PP1/R2QR1K1 w - - 5 18',
          line: ['e3d5', 'e6g5', 'd5f6'],
          best: true,
          hint: { en: 'Black’s c- and e-pawns have already passed d5.', de: 'Die schwarzen c- und e-Bauern sind schon an d5 vorbei.' },
          done: { en: 'The knight on d5 hit the queen, and she had no good square left.', de: 'Der Springer auf d5 griff die Dame an, und sie hatte kein gutes Feld mehr.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'A bishop is bad when its own pawns stand on its colour. Black’s d7 bishop bites on its pawns on d5 and e6, while White’s d3 bishop has open diagonals.',
            de: 'Ein Läufer ist schlecht, wenn die eigenen Bauern auf seiner Farbe stehen. Der schwarze Läufer d7 beißt auf d5 und e6, der weiße auf d3 hat freie Diagonalen.',
          },
          fen: '8/pp1bkppp/4p3/3pP3/3P4/3B4/PP2KPPP/8 w - - 0 1',
          marks: ['d7', 'd5', 'e6'],
          arrows: ['d3h7'],
        },
        {
          kind: 'quiz',
          text: { en: 'Your central pawns are fixed on dark squares. Which bishop would you rather keep?', de: 'Deine Zentrumsbauern stehen fest auf dunklen Feldern. Welchen Läufer behältst du lieber?' },
          options: [
            { en: 'The light-squared bishop', de: 'Den weißfeldrigen Läufer' },
            { en: 'The dark-squared bishop', de: 'Den schwarzfeldrigen Läufer' },
          ],
          answer: 0,
          why: {
            en: 'Your pawns already guard the dark squares. The light-squared bishop covers the rest and isn’t blocked.',
            de: 'Deine Bauern decken schon die dunklen Felder. Der weißfeldrige Läufer deckt den Rest und wird nicht blockiert.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'How to fix a bad bishop: trade it off, bring it outside the pawn chain, or slowly move your pawns to the other colour.',
            de: 'Was gegen einen schlechten Läufer hilft: ihn abtauschen, ihn vor die Bauernkette bringen oder die Bauern nach und nach auf die andere Farbe stellen.',
          },
          fen: '8/pp1bkppp/4p3/3pP3/3P4/3B4/PP2KPPP/8 w - - 0 1',
          arrows: ['d7b5'],
        },
        {
          kind: 'quiz',
          text: { en: 'In this endgame, who has the better bishop?', de: 'Wer hat in diesem Endspiel den besseren Läufer?' },
          fen: '8/pp1bkppp/4p3/3pP3/3P4/3B4/PP2KPPP/8 w - - 0 1',
          options: [
            { en: 'White', de: 'Weiß' },
            { en: 'Black', de: 'Schwarz' },
            { en: 'They are equal', de: 'Sie sind gleich' },
          ],
          answer: 0,
          why: {
            en: 'White’s pawns stand on dark squares, so the light bishop is free. Black’s pawns block his own bishop.',
            de: 'Die weißen Bauern stehen auf dunklen Feldern, der weiße Läufer ist frei. Die schwarzen Bauern sperren den eigenen Läufer ein.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: find the strong quiet move.', de: 'Übung: Finde den starken ruhigen Zug.' },
          themes: ['quietMove'],
          min: 1600,
          max: 2000,
          count: 3,
        },
      ],
    },
    {
      id: 'u8-rooks',
      title: { en: 'Open files and the 7th rank', de: 'Offene Linien und die 7. Reihe' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Rooks want open files, files with no pawns on them. Here the c- and d-files are open: whoever puts a rook there first controls them.',
            de: 'Türme wollen offene Linien, also Linien ohne Bauern. Hier sind die c- und die d-Linie offen: Wer zuerst einen Turm dorthin stellt, beherrscht sie.',
          },
          fen: 'r1b2rk1/pp2qppp/2n5/4p3/4P3/2N2N2/PP2QPPP/R4RK1 w - - 0 14',
          arrows: ['f1d1', 'a1c1'],
        },
        {
          kind: 'quiz',
          text: { en: 'Which move puts a white rook on an open file?', de: 'Welcher Zug stellt einen weißen Turm auf eine offene Linie?' },
          fen: 'r1b2rk1/pp2qppp/2n5/4p3/4P3/2N2N2/PP2QPPP/R4RK1 w - - 0 14',
          options: [
            { en: 'Rfe1', de: 'Tfe1' },
            { en: 'Rfd1', de: 'Tfd1' },
            { en: 'Rab1', de: 'Tab1' },
          ],
          answer: 1,
          why: { en: 'The d-file has no pawns at all. The b- and e-files are blocked by pawns.', de: 'Auf der d-Linie steht kein einziger Bauer. Die b- und e-Linie sind durch Bauern versperrt.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'A half-open file has only an enemy pawn on it. White’s c-file is half-open: rooks and queen can pile up against c6.',
            de: 'Eine halboffene Linie hat nur einen gegnerischen Bauern. Die c-Linie ist für Weiß halboffen: Türme und Dame können Druck auf c6 machen.',
          },
          fen: 'r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 9 11',
          orientation: 'w',
          marks: ['c6'],
        },
        {
          kind: 'move',
          text: { en: 'The d-file is open, and Black’s king hides behind the d7 bishop. Make the most of the file!', de: 'Die d-Linie ist offen, und der schwarze König steht hinter dem Läufer d7. Nutze die Linie!' },
          fen: 'r2k4/p1pb1p2/1bp2p1p/5P2/1p3r2/3R1NN1/PPP3PP/1K5R w - - 2 21',
          line: ['h1d1'],
          best: true,
          hint: { en: 'Your second rook belongs on the d-file too.', de: 'Dein zweiter Turm gehört auch auf die d-Linie.' },
          done: { en: 'Doubled rooks on an open file: the d7 bishop can’t be saved.', de: 'Verdoppelte Türme auf der offenen Linie: Der Läufer d7 ist nicht zu retten.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'The 7th rank is a rook’s dream. It attacks unmoved pawns from the side and locks the enemy king on the back rank.',
            de: 'Die 7. Reihe ist der Traum jedes Turms. Er greift ungezogene Bauern von der Seite an und sperrt den gegnerischen König auf der Grundreihe ein.',
          },
          fen: '3r2k1/1R3ppp/p7/8/8/6P1/P4P1P/6K1 w - - 0 1',
          arrows: ['b7f7'],
          marks: ['f7'],
        },
        {
          kind: 'move',
          text: { en: 'Your c7 rook is already strong. Find the move that makes it twice as strong.', de: 'Dein Turm auf c7 ist schon stark. Finde den Zug, der ihn doppelt so stark macht.' },
          fen: '1r3k2/2R2ppp/8/p7/1p6/8/5PPP/3R2K1 w - - 0 1',
          line: ['d1d7'],
          hint: { en: 'The d-file leads straight to the 7th rank.', de: 'Die d-Linie führt direkt auf die 7. Reihe.' },
          done: { en: 'Two rooks on the 7th: f7 and g7 can’t both be held.', de: 'Zwei Türme auf der 7. Reihe: f7 und g7 sind nicht beide zu halten.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Your rook has reached the 7th rank. What does it usually attack there?', de: 'Dein Turm hat die 7. Reihe erreicht. Was greift er dort meistens an?' },
          options: [
            { en: 'Pawns still on their starting squares', de: 'Bauern, die noch auf ihren Startfeldern stehen' },
            { en: 'The enemy queen', de: 'Die gegnerische Dame' },
            { en: 'Nothing, it only defends', de: 'Nichts, er verteidigt nur' },
          ],
          answer: 0,
          why: { en: 'Unmoved pawns sit on the 7th, and only pieces can defend them there.', de: 'Ungezogene Bauern stehen auf der 7. Reihe, und dort können sie nur Figuren decken.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: rooks in action.', de: 'Übung: Türme in Aktion.' },
          themes: ['rookEndgame'],
          min: 1600,
          max: 2000,
          count: 3,
        },
      ],
    },
    {
      id: 'u8-weak',
      title: { en: 'Weak squares and exchanges', de: 'Schwache Felder und Abtausch' },
      icon: '♗',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'A weak square, or hole, is one your pawns can never guard again. After …g6 and without the dark bishop, f6 and h6 are holes next to Black’s king.',
            de: 'Ein schwaches Feld, ein Loch, kann kein eigener Bauer mehr decken. Nach …g6 und ohne den schwarzfeldrigen Läufer sind f6 und h6 Löcher neben dem schwarzen König.',
          },
          fen: 'r1b2rk1/ppq2p1p/1np1p1p1/4P3/8/3B1N2/PPPQ1PPP/R4RK1 w - - 0 15',
          marks: ['f6', 'h6'],
        },
        {
          kind: 'quiz',
          text: { en: 'Why are f6 and h6 so weak here?', de: 'Warum sind f6 und h6 hier so schwach?' },
          fen: 'r1b2rk1/ppq2p1p/1np1p1p1/4P3/8/3B1N2/PPPQ1PPP/R4RK1 w - - 0 15',
          marks: ['f6', 'h6'],
          options: [
            { en: 'No black pawn or bishop can ever guard them', de: 'Kein schwarzer Bauer oder Läufer kann sie je decken' },
            { en: 'They are on an open file', de: 'Sie stehen auf einer offenen Linie' },
            { en: 'White’s king is close to them', de: 'Der weiße König steht in der Nähe' },
          ],
          answer: 0,
          why: { en: 'Pawns can’t go back, so a hole stays a hole. White’s queen and knight will aim at it.', de: 'Bauern können nicht zurück, ein Loch bleibt ein Loch. Weiße Dame und Springer werden es anpeilen.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Every pawn move leaves squares behind. Before you push a pawn, ask which squares it will stop guarding.',
            de: 'Jeder Bauernzug lässt Felder zurück. Frag dich vor jedem Bauernzug, welche Felder er danach nicht mehr deckt.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Trades change everything. Swap off your bad pieces and your opponent’s good ones, and keep the pieces that fight for the weak squares.',
            de: 'Abtausche verändern alles. Tausche deine schlechten Figuren gegen seine guten, und behalte die Figuren, die um die schwachen Felder kämpfen.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'You are a piece up. What are you happy to trade?', de: 'Du hast eine Figur mehr. Was tauschst du gern?' },
          options: [
            { en: 'Pieces', de: 'Figuren' },
            { en: 'Pawns', de: 'Bauern' },
            { en: 'Nothing at all', de: 'Gar nichts' },
          ],
          answer: 0,
          why: {
            en: 'With fewer pieces left, your extra piece counts for more. Keep the pawns: one may become a queen.',
            de: 'Mit weniger Figuren zählt deine Mehrfigur umso mehr. Behalte die Bauern: Einer kann eine Dame werden.',
          },
        },
        {
          kind: 'move',
          text: { en: 'One exchange here wins a piece. Remove the right defender!', de: 'Ein Abtausch gewinnt hier eine Figur. Schalte den richtigen Verteidiger aus!' },
          fen: '2r3k1/pp1q1ppp/4p1n1/3p4/1P1P1b2/P2BBN1P/1P3PP1/R4RK1 w - - 5 20',
          line: ['d3g6', 'h7g6', 'e3f4'],
          best: true,
          hint: { en: 'What protects the bishop on f4?', de: 'Was deckt den Läufer auf f4?' },
          done: { en: 'After Bxg6 nothing guards f4 any more.', de: 'Nach Lxg6 deckt nichts mehr f4.' },
        },
        {
          kind: 'move',
          text: { en: 'The queens face each other. Trade them in a way that wins material.', de: 'Die Damen stehen sich gegenüber. Tausche sie so, dass du Material gewinnst.' },
          fen: 'r4rk1/1p3ppp/p1n2b2/3pN3/3q2b1/2NQ2P1/PP3PBP/R4RK1 w - - 0 17',
          line: ['d3d4', 'c6d4', 'e5g4'],
          best: true,
          hint: { en: 'After the queen trade, which black piece is left alone?', de: 'Welche schwarze Figur steht nach dem Damentausch allein da?' },
          done: { en: 'Black’s queen was the only guard of g4. After the trade, the bishop simply hangs.', de: 'Die schwarze Dame war der einzige Schutz von g4. Nach dem Tausch hängt der Läufer einfach.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: take out the defender.', de: 'Übung: Schalte den Verteidiger aus.' },
          themes: ['capturingDefender'],
          min: 1500,
          max: 1900,
          count: 3,
        },
      ],
    },
    {
      id: 'u8-plan',
      title: { en: 'Making a plan', de: 'Einen Plan machen' },
      icon: '♕',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'No tactic on the board? Then judge the position. Check four things: material, king safety, piece activity and pawn structure.',
            de: 'Keine Taktik auf dem Brett? Dann bewerte die Stellung. Prüfe vier Dinge: Material, Königssicherheit, Aktivität der Figuren und Bauernstruktur.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Then let the position pick the plan: attack where you are stronger, hit the biggest weakness, or improve your worst piece.',
            de: 'Dann wählt die Stellung den Plan: Greif dort an, wo du stärker bist, nimm die größte Schwäche aufs Korn oder verbessere deine schlechteste Figur.',
          },
        },
        {
          kind: 'quiz',
          text: {
            en: 'Black’s king is still in the centre and White is better developed. What should White aim for?',
            de: 'Der schwarze König steht noch im Zentrum, und Weiß ist besser entwickelt. Worauf sollte Weiß zielen?',
          },
          fen: 'r3kb1r/ppp2ppp/2n1b3/q7/3pN3/5N2/PPP2PPP/R1BQR1K1 w kq - 1 10',
          options: [
            { en: 'Open lines and attack the king', de: 'Linien öffnen und den König angreifen' },
            { en: 'Trade queens', de: 'Damen tauschen' },
            { en: 'Push the a-pawn', de: 'Den a-Bauern vorschieben' },
          ],
          answer: 0,
          why: { en: 'A king in the centre is a target. Strike before it can castle.', de: 'Ein König im Zentrum ist ein Ziel. Schlag zu, bevor er rochieren kann.' },
        },
        {
          kind: 'quiz',
          text: {
            en: 'White has two queenside pawns against three. What is the classic plan here?',
            de: 'Weiß hat am Damenflügel zwei Bauern gegen drei. Was ist hier der klassische Plan?',
          },
          fen: 'r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 9 11',
          orientation: 'w',
          options: [
            { en: 'Push b4 and b5 to create a weak pawn', de: 'b4 und b5 ziehen, um einen schwachen Bauern zu schaffen' },
            { en: 'Storm with g4 and g5', de: 'Mit g4 und g5 stürmen' },
            { en: 'Trade all the rooks', de: 'Alle Türme tauschen' },
          ],
          answer: 0,
          why: {
            en: 'This minority attack forces a trade that leaves Black with a weak c- or d-pawn on a half-open file.',
            de: 'Dieser Minoritätsangriff erzwingt einen Tausch, nach dem Schwarz einen schwachen c- oder d-Bauern auf halboffener Linie hat.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'With the kings on opposite sides it’s a race. Throw your pawns at the enemy king: speed counts more than anything.',
            de: 'Stehen die Könige auf verschiedenen Seiten, ist es ein Wettrennen. Wirf deine Bauern gegen den gegnerischen König: Tempo zählt mehr als alles andere.',
          },
          fen: 'r2q1rk1/pp1bppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 5 10',
          arrows: ['h2h4', 'h4h5'],
        },
        {
          kind: 'quiz',
          text: { en: 'White castled long, Black short. Which plan fits White?', de: 'Weiß hat lang rochiert, Schwarz kurz. Welcher Plan passt zu Weiß?' },
          fen: 'r2q1rk1/pp1bppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 5 10',
          options: [
            { en: 'Push the h-pawn to open the h-file', de: 'Den h-Bauern vorschieben und die h-Linie öffnen' },
            { en: 'Push the a- and b-pawns', de: 'Die a- und b-Bauern vorschieben' },
            { en: 'Wait and shuffle pieces', de: 'Abwarten und Figuren hin und her ziehen' },
          ],
          answer: 0,
          why: { en: 'Your pawns there don’t shield your own king, so they’re free to attack.', de: 'Diese Bauern schützen deinen König nicht, also dürfen sie angreifen.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Still not sure? Find your worst piece and ask where it would be happy. Then take it there, step by step.',
            de: 'Immer noch unsicher? Such deine schlechteste Figur und frag, wo sie glücklich wäre. Dann bring sie Schritt für Schritt dorthin.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'You are Black. Which is your worst piece?', de: 'Du spielst Schwarz. Welche ist deine schlechteste Figur?' },
          fen: 'r1b1kb1r/pp3ppp/1qn1p3/3pPn2/3P4/5N2/PPN1BPPP/R1BQK2R b KQkq - 4 9',
          options: [
            { en: 'The c8 bishop', de: 'Der Läufer c8' },
            { en: 'The f5 knight', de: 'Der Springer f5' },
            { en: 'The b6 queen', de: 'Die Dame b6' },
          ],
          answer: 0,
          why: { en: 'Black’s pawns on d5 and e6 stand on light squares and wall in the c8 bishop.', de: 'Die schwarzen Bauern d5 und e6 stehen auf hellen Feldern und mauern den Läufer c8 ein.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: turn your advantage into a win.', de: 'Übung: Mach aus deinem Vorteil einen Sieg.' },
          themes: ['advantage'],
          min: 1600,
          max: 2000,
          count: 3,
        },
      ],
    },
    {
      id: 'u8-test',
      title: { en: 'Unit test', de: 'Abschlusstest' },
      icon: '★',
      test: { pass: 8 },
      steps: [
        {
          kind: 'quiz',
          text: { en: 'What kind of pawn is White’s marked pawn?', de: 'Was für ein Bauer ist der markierte weiße Bauer?' },
          fen: 'r1br2k1/pp2qppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R2Q1RK1 w - - 4 12',
          marks: ['d4'],
          options: [
            { en: 'Isolated', de: 'Isoliert' },
            { en: 'Passed', de: 'Frei' },
            { en: 'Doubled', de: 'Doppelbauer' },
          ],
          answer: 0,
        },
        {
          kind: 'quiz',
          text: { en: 'Which bishop is the bad one?', de: 'Welcher Läufer ist der schlechte?' },
          fen: '8/pp1bkppp/4p3/3pP3/3P4/3B4/PP2KPPP/8 w - - 0 1',
          options: [
            { en: 'Black’s bishop on d7', de: 'Der schwarze Läufer auf d7' },
            { en: 'White’s bishop on d3', de: 'Der weiße Läufer auf d3' },
          ],
          answer: 0,
        },
        {
          kind: 'move',
          text: { en: 'You are Black. Only one king move stops the a-pawn. Find it!', de: 'Du spielst Schwarz. Nur ein Königszug hält den a-Bauern auf. Finde ihn!' },
          fen: '8/8/8/8/P7/5k2/8/6K1 b - - 0 1',
          line: ['f3e4'],
          best: true,
          hint: { en: 'Step into the pawn’s square.', de: 'Tritt in das Quadrat des Bauern.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Why is d5 such a good square for White’s knight?', de: 'Warum ist d5 so ein gutes Feld für den weißen Springer?' },
          fen: 'r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 1 10',
          orientation: 'w',
          marks: ['d5'],
          options: [
            { en: 'No black pawn can ever attack it', de: 'Kein schwarzer Bauer kann es je angreifen' },
            { en: 'It is on the edge of the board', de: 'Es liegt am Brettrand' },
            { en: 'It gives check', de: 'Es gibt Schach' },
          ],
          answer: 0,
        },
        {
          kind: 'move',
          text: { en: 'Black’s c3 knight is pinned on the c-file. Find the strongest way to use it.', de: 'Der schwarze Springer c3 ist auf der c-Linie gefesselt. Finde den stärksten Weg, das zu nutzen.' },
          fen: '8/2r5/p1r5/Pp1p1pk1/1B1P2p1/2n1P1P1/2R3K1/7R w - - 0 45',
          line: ['h1c1', 'c6c4', 'c2c3'],
          best: true,
          hint: { en: 'Bring the idle rook to the c-file.', de: 'Bring den untätigen Turm auf die c-Linie.' },
        },
        {
          kind: 'quiz',
          text: { en: 'You are a pawn up in an endgame. Which trades help you?', de: 'Du hast im Endspiel einen Bauern mehr. Welche Abtausche helfen dir?' },
          options: [
            { en: 'Trading pieces', de: 'Figuren tauschen' },
            { en: 'Trading pawns', de: 'Bauern tauschen' },
            { en: 'No trades at all', de: 'Gar nicht tauschen' },
          ],
          answer: 0,
        },
        {
          kind: 'move',
          text: { en: 'You are Black. Find the queen trade that wins material.', de: 'Du spielst Schwarz. Finde den Damentausch, der Material gewinnt.' },
          fen: '6k1/5pp1/2r4p/N2q4/8/1Q4PP/2R2P1K/8 b - - 4 45',
          line: ['d5b3', 'a5b3', 'c6c2'],
          best: true,
          hint: { en: 'Which white piece guards the c2 rook?', de: 'Welche weiße Figur deckt den Turm c2?' },
        },
        {
          kind: 'quiz',
          text: { en: 'The kings have castled on opposite sides. What matters most?', de: 'Die Könige haben auf verschiedene Seiten rochiert. Was zählt am meisten?' },
          options: [
            { en: 'The speed of your pawn storm', de: 'Das Tempo deines Bauernsturms' },
            { en: 'Keeping all your pawns at home', de: 'Alle Bauern zu Hause lassen' },
            { en: 'Trading queens early', de: 'Früh die Damen tauschen' },
          ],
          answer: 0,
        },
        {
          kind: 'puzzles',
          text: { en: 'Two more positions to finish the unit.', de: 'Noch zwei Stellungen zum Abschluss.' },
          themes: ['advantage'],
          min: 1600,
          max: 2000,
          count: 2,
        },
      ],
    },
  ],
};

export default unit;
