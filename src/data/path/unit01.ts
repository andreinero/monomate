import type { Unit } from './types';

/** Unit 1: the board and how every piece moves. For complete beginners. */
const unit: Unit = {
  id: 'u1',
  title: { en: 'The pieces', de: 'Die Figuren' },
  about: { en: 'The board, and how every piece moves and captures.', de: 'Das Brett, und wie jede Figur zieht und schlägt.' },
  rating: '0–400',
  lessons: [
    {
      id: 'u1-board',
      title: { en: 'The board and the rook', de: 'Das Brett und der Turm' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The board has 64 squares: 8 columns called files (a to h) and 8 rows called ranks (1 to 8). Every square has a name, like e4.',
            de: 'Das Brett hat 64 Felder: 8 Spalten, die Linien (a bis h), und 8 Reihen (1 bis 8). Jedes Feld hat einen Namen, zum Beispiel e4.',
          },
          fen: '8/8/8/8/8/8/8/8 w - - 0 1',
          marks: ['e4'],
        },
        {
          kind: 'quiz',
          text: { en: 'What is the name of the marked square?', de: 'Wie heißt das markierte Feld?' },
          fen: '8/8/8/8/8/8/8/8 w - - 0 1',
          marks: ['g5'],
          options: [
            { en: 'g5', de: 'g5' },
            { en: 'e5', de: 'e5' },
            { en: 'g4', de: 'g4' },
          ],
          answer: 0,
          why: { en: 'Find the file first (g), then the rank (5).', de: 'Erst die Linie suchen (g), dann die Reihe (5).' },
        },
        {
          kind: 'learn',
          text: {
            en: 'This is how a game starts. White’s pieces stand on ranks 1 and 2, Black’s on 7 and 8. White always moves first.',
            de: 'So beginnt jede Partie. Die weißen Figuren stehen auf den Reihen 1 und 2, die schwarzen auf 7 und 8. Weiß zieht immer zuerst.',
          },
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        },
        {
          kind: 'learn',
          text: {
            en: 'The rook moves in straight lines: up, down, left or right, as far as it likes. It cannot jump over other pieces.',
            de: 'Der Turm zieht gerade: nach oben, unten, links oder rechts, so weit er will. Über andere Figuren springen kann er nicht.',
          },
          fen: '8/8/8/8/3R4/8/8/8 w - - 0 1',
          arrows: ['d4d8', 'd4d1', 'd4a4', 'd4h4'],
        },
        {
          kind: 'collect',
          text: {
            en: 'Capture every black pawn with your rook. To capture, move onto the pawn’s square.',
            de: 'Schlage alle schwarzen Bauern mit deinem Turm. Zum Schlagen ziehst du auf das Feld des Bauern.',
          },
          fen: '8/1p6/8/8/8/8/1R4p1/8 w - - 0 1',
          par: 3,
          done: { en: 'Nice! Rooks love open lines.', de: 'Schön! Türme lieben offene Linien.' },
        },
        {
          kind: 'collect',
          text: { en: 'Again: clear the board with your rook. Find the shortest way.', de: 'Noch einmal: Räum das Brett mit deinem Turm ab. Finde den kürzesten Weg.' },
          fen: '8/6p1/8/2p5/8/8/8/2R3p1 w - - 0 1',
          par: 4,
        },
        {
          kind: 'move',
          text: { en: 'Capture the black rook with your rook.', de: 'Schlage den schwarzen Turm mit deinem Turm.' },
          fen: 'k7/8/8/8/3r4/8/8/K2R4 w - - 0 1',
          line: ['d1d4'],
          done: { en: 'Captured! The black rook leaves the board.', de: 'Geschlagen! Der schwarze Turm verlässt das Brett.' },
        },
      ],
    },
    {
      id: 'u1-bishop-queen',
      title: { en: 'Bishop and queen', de: 'Läufer und Dame' },
      icon: '♗',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The bishop moves diagonally, as far as it likes. So it always stays on squares of one colour.',
            de: 'Der Läufer zieht schräg, so weit er will. Darum bleibt er immer auf Feldern einer Farbe.',
          },
          fen: '8/8/8/8/3B4/8/8/8 w - - 0 1',
          arrows: ['d4h8', 'd4a7', 'd4a1', 'd4g1'],
        },
        {
          kind: 'collect',
          text: { en: 'Capture all the pawns with your bishop.', de: 'Schlage alle Bauern mit deinem Läufer.' },
          fen: '8/8/5p2/8/8/8/1p6/4B3 w - - 0 1',
          par: 3,
        },
        {
          kind: 'quiz',
          text: { en: 'Your bishop stands on a dark square. Which squares can it ever reach?', de: 'Dein Läufer steht auf einem dunklen Feld. Welche Felder kann er je erreichen?' },
          options: [
            { en: 'Only dark squares', de: 'Nur dunkle Felder' },
            { en: 'Only light squares', de: 'Nur helle Felder' },
            { en: 'Any square', de: 'Jedes Feld' },
          ],
          answer: 0,
          why: { en: 'Diagonals never change colour.', de: 'Diagonalen wechseln nie die Farbe.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'The queen is the strongest piece: she moves like a rook and a bishop together, in any straight line or diagonal.',
            de: 'Die Dame ist die stärkste Figur: Sie zieht wie Turm und Läufer zusammen, gerade oder schräg in jede Richtung.',
          },
          fen: '8/8/8/8/3Q4/8/8/8 w - - 0 1',
          arrows: ['d4d8', 'd4h8', 'd4h4', 'd4g1', 'd4d1', 'd4a1', 'd4a4', 'd4a7'],
        },
        {
          kind: 'collect',
          text: { en: 'Clear the board with your queen.', de: 'Räum das Brett mit deiner Dame ab.' },
          fen: '8/1p4p1/8/8/4p3/8/8/Q7 w - - 0 1',
          par: 3,
        },
        {
          kind: 'move',
          text: { en: 'Capture the black knight with your bishop.', de: 'Schlage den schwarzen Springer mit deinem Läufer.' },
          fen: '7k/8/8/2n5/8/8/8/K5B1 w - - 0 1',
          line: ['g1c5'],
        },
      ],
    },
    {
      id: 'u1-knight',
      title: { en: 'The knight', de: 'Der Springer' },
      icon: '♘',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The knight jumps in an L: two squares one way, then one square to the side. It is the only piece that can jump over others.',
            de: 'Der Springer springt im L: zwei Felder in eine Richtung, dann eins zur Seite. Als einzige Figur kann er über andere springen.',
          },
          fen: '8/8/8/8/3N4/8/8/8 w - - 0 1',
          marks: ['c6', 'e6', 'f5', 'f3', 'e2', 'c2', 'b3', 'b5'],
        },
        {
          kind: 'quiz',
          text: { en: 'How many squares can a knight in the middle of an empty board jump to?', de: 'Auf wie viele Felder kann ein Springer in der Mitte eines leeren Bretts springen?' },
          options: [
            { en: '4', de: '4' },
            { en: '8', de: '8' },
            { en: '6', de: '6' },
          ],
          answer: 1,
          why: { en: 'Eight, which is why knights like the centre. In a corner it has only two.', de: 'Acht, darum mögen Springer die Mitte. In der Ecke hat er nur zwei.' },
        },
        {
          kind: 'collect',
          text: { en: 'Hop around and capture both pawns with your knight.', de: 'Spring herum und schlage beide Bauern mit deinem Springer.' },
          fen: '8/8/8/3p4/8/8/8/1N4p1 w - - 0 1',
          par: 5,
        },
        {
          kind: 'collect',
          text: { en: 'A knight can jump over pieces. Capture all three pawns.', de: 'Ein Springer springt über Figuren. Schlage alle drei Bauern.' },
          fen: '8/8/8/2p5/8/2p1p3/8/3N4 w - - 0 1',
          par: 5,
        },
        {
          kind: 'move',
          text: { en: 'Your knight can capture the black queen. Find the jump!', de: 'Dein Springer kann die schwarze Dame schlagen. Finde den Sprung!' },
          fen: 'k7/8/8/3q4/8/4N3/8/K7 w - - 0 1',
          line: ['e3d5'],
          done: { en: 'A knight for a queen: a great deal.', de: 'Ein Springer für eine Dame: ein tolles Geschäft.' },
        },
      ],
    },
    {
      id: 'u1-king-pawn',
      title: { en: 'King and pawns', de: 'König und Bauern' },
      icon: '♔',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The king moves one square in any direction. He is the most important piece: if he is trapped, the game is lost.',
            de: 'Der König zieht ein Feld in jede Richtung. Er ist die wichtigste Figur: Wird er gefangen, ist die Partie verloren.',
          },
          fen: '8/8/8/8/3K4/8/8/8 w - - 0 1',
          marks: ['c5', 'd5', 'e5', 'c4', 'e4', 'c3', 'd3', 'e3'],
        },
        {
          kind: 'collect',
          text: { en: 'Take a walk with your king and capture both pawns.', de: 'Geh mit deinem König spazieren und schlage beide Bauern.' },
          fen: '8/8/8/8/5p2/8/1p6/3K4 w - - 0 1',
          par: 6,
        },
        {
          kind: 'learn',
          text: {
            en: 'Pawns move straight forward, one square at a time. From their starting square they may move two. They never move backwards.',
            de: 'Bauern ziehen geradeaus nach vorn, ein Feld pro Zug. Vom Startfeld dürfen sie zwei Felder ziehen. Rückwärts geht es nie.',
          },
          fen: '8/8/8/8/8/8/4P3/8 w - - 0 1',
          arrows: ['e2e4'],
          marks: ['e3', 'e4'],
        },
        {
          kind: 'learn',
          text: {
            en: 'But pawns capture differently: one square diagonally forward. This pawn can take the knight or the bishop.',
            de: 'Bauern schlagen aber anders: ein Feld schräg nach vorn. Dieser Bauer kann den Springer oder den Läufer schlagen.',
          },
          fen: '8/8/8/3n1b2/4P3/8/8/8 w - - 0 1',
          arrows: ['e4d5', 'e4f5'],
        },
        {
          kind: 'move',
          text: { en: 'Capture the rook with your pawn.', de: 'Schlage den Turm mit deinem Bauern.' },
          fen: 'k7/8/8/8/5r2/4P3/8/K7 w - - 0 1',
          line: ['e3f4'],
        },
        {
          kind: 'learn',
          text: {
            en: 'A pawn that reaches the last rank turns into a queen, rook, bishop or knight. Almost always you pick a queen.',
            de: 'Ein Bauer, der die letzte Reihe erreicht, wird zu Dame, Turm, Läufer oder Springer. Fast immer nimmt man die Dame.',
          },
          fen: '8/4P3/8/8/8/8/8/8 w - - 0 1',
          arrows: ['e7e8'],
        },
        {
          kind: 'move',
          text: { en: 'Push your pawn to the end of the board and make a new queen.', de: 'Schieb deinen Bauern bis ans Ende und mach eine neue Dame.' },
          fen: 'k7/6P1/8/8/8/8/8/K7 w - - 0 1',
          line: ['g7g8q'],
          also: { 0: ['g7g8r'] },
          done: { en: 'A new queen! That is called promotion.', de: 'Eine neue Dame! Das nennt man Umwandlung.' },
        },
      ],
    },
    {
      id: 'u1-values',
      title: { en: 'What pieces are worth', de: 'Was Figuren wert sind' },
      icon: '♕',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Pieces have rough values: pawn 1, knight 3, bishop 3, rook 5, queen 9. The king is priceless. Use them to judge a trade.',
            de: 'Figuren haben ungefähre Werte: Bauer 1, Springer 3, Läufer 3, Turm 5, Dame 9. Der König ist unbezahlbar. Damit bewertest du Tausche.',
          },
          fen: '8/8/8/8/8/8/8/1N1BRQ1P w - - 0 1',
        },
        {
          kind: 'quiz',
          text: { en: 'You can take a rook, but you lose your knight for it. Good trade?', de: 'Du kannst einen Turm schlagen, verlierst dafür aber deinen Springer. Guter Tausch?' },
          options: [
            { en: 'Yes: 5 for 3', de: 'Ja: 5 für 3' },
            { en: 'No: 3 for 5', de: 'Nein: 3 für 5' },
            { en: 'It is equal', de: 'Es ist gleich' },
          ],
          answer: 0,
          why: { en: 'You win 5 points and give 3, so you are 2 up.', de: 'Du gewinnst 5 Punkte und gibst 3 – du hast 2 mehr.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Which is worth more: a bishop and a knight, or a rook?', de: 'Was ist mehr wert: Läufer und Springer oder ein Turm?' },
          options: [
            { en: 'The rook', de: 'Der Turm' },
            { en: 'Bishop and knight', de: 'Läufer und Springer' },
          ],
          answer: 1,
          why: { en: '3 + 3 = 6, more than the rook’s 5.', de: '3 + 3 = 6, mehr als die 5 des Turms.' },
        },
        {
          kind: 'move',
          text: { en: 'A piece is hanging: nobody defends it. Take it for free!', de: 'Eine Figur hängt: Niemand deckt sie. Schlag sie umsonst!' },
          fen: 'r1b1kbnr/pppp1ppp/2n5/4p1q1/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq - 1 4',
          line: ['c1g5'],
          best: true,
          done: { en: 'The queen was free. Always check what you can take.', de: 'Die Dame war umsonst. Schau immer, was du schlagen kannst.' },
        },
        {
          kind: 'move',
          text: { en: 'Two black pieces are free. Take the one worth more.', de: 'Zwei schwarze Figuren sind frei. Nimm die wertvollere.' },
          fen: '3r2k1/5pp1/7p/8/n2Q4/8/8/6K1 w - - 0 1',
          line: ['d4d8'],
          best: true,
          hint: { en: 'Rook 5, knight 3.', de: 'Turm 5, Springer 3.' },
          done: { en: 'Right: the rook is worth more than the knight.', de: 'Richtig: Der Turm ist mehr wert als der Springer.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: find the free piece.', de: 'Übung: Finde die freie Figur.' },
          themes: ['hangingPiece'],
          min: 400,
          max: 1000,
          count: 3,
        },
      ],
    },
    {
      id: 'u1-test',
      title: { en: 'Unit test', de: 'Abschlusstest' },
      icon: '★',
      test: { pass: 5 },
      steps: [
        {
          kind: 'collect',
          text: { en: 'Clear the board with your rook.', de: 'Räum das Brett mit deinem Turm ab.' },
          fen: '8/8/1p4p1/8/8/8/6p1/1R6 w - - 0 1',
          par: 3,
        },
        {
          kind: 'collect',
          text: { en: 'Clear the board with your knight.', de: 'Räum das Brett mit deinem Springer ab.' },
          fen: '8/8/8/8/2p5/8/3p4/N7 w - - 0 1',
          par: 3,
        },
        {
          kind: 'quiz',
          text: { en: 'How does a pawn capture?', de: 'Wie schlägt ein Bauer?' },
          options: [
            { en: 'One square straight forward', de: 'Ein Feld geradeaus' },
            { en: 'One square diagonally forward', de: 'Ein Feld schräg nach vorn' },
            { en: 'Like a king', de: 'Wie ein König' },
          ],
          answer: 1,
        },
        {
          kind: 'quiz',
          text: { en: 'Which piece is worth the most (not counting the king)?', de: 'Welche Figur ist am meisten wert (ohne König)?' },
          options: [
            { en: 'Rook', de: 'Turm' },
            { en: 'Queen', de: 'Dame' },
            { en: 'Knight', de: 'Springer' },
          ],
          answer: 1,
        },
        {
          kind: 'move',
          text: { en: 'Take the free piece.', de: 'Schlag die freie Figur.' },
          fen: '4k3/8/8/2b5/8/8/8/2R1K3 w - - 0 1',
          line: ['c1c5'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'Make a new queen.', de: 'Mach eine neue Dame.' },
          fen: '8/1P5k/8/8/8/8/8/6K1 w - - 0 1',
          line: ['b7b8q'],
        },
      ],
    },
  ],
};

export default unit;
