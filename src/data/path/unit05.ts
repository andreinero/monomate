import type { Unit } from './types';

/** Unit 5: how to start a game well — centre, development, king safety, early traps, and what comes next. */
const unit: Unit = {
  id: 'u5',
  title: { en: 'Opening principles', de: 'Eröffnungsgrundsätze' },
  about: {
    en: 'Take the centre, develop your pieces, castle early, and dodge the classic opening traps.',
    de: 'Das Zentrum besetzen, Figuren entwickeln, früh rochieren und den klassischen Eröffnungsfallen ausweichen.',
  },
  rating: '1000–1200',
  lessons: [
    {
      id: 'u5-centre',
      title: { en: 'Fight for the centre', de: 'Kampf ums Zentrum' },
      icon: '♙',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The four squares in the middle, d4, e4, d5 and e5, are the centre. Pieces there reach the most squares, so both sides fight for it from move one.',
            de: 'Die vier Felder in der Mitte, d4, e4, d5 und e5, sind das Zentrum. Figuren dort erreichen die meisten Felder, darum kämpfen beide Seiten ab dem ersten Zug darum.',
          },
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          marks: ['d4', 'e4', 'd5', 'e5'],
        },
        {
          kind: 'move',
          text: { en: 'Make your first move: put a pawn in the centre.', de: 'Mach deinen ersten Zug: Stell einen Bauern ins Zentrum.' },
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          line: ['e2e4'],
          also: { 0: ['d2d4'] },
          done: { en: 'A strong start: the pawn takes space and opens lines for your queen and a bishop.', de: 'Ein starker Start: Der Bauer nimmt Raum und öffnet Linien für Dame und Läufer.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Why are pieces stronger in the centre?', de: 'Warum sind Figuren im Zentrum stärker?' },
          options: [
            { en: 'They reach more squares from there', de: 'Sie erreichen von dort mehr Felder' },
            { en: 'They cannot be captured there', de: 'Dort können sie nicht geschlagen werden' },
            { en: 'The king likes company', de: 'Der König mag Gesellschaft' },
          ],
          answer: 0,
          why: { en: 'From the centre a piece can quickly switch to either side of the board.', de: 'Aus dem Zentrum kann eine Figur schnell auf beide Flügel wechseln.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Two pawns side by side on d4 and e4 are a dream centre. They take away the best squares from the enemy pieces.',
            de: 'Zwei Bauern nebeneinander auf d4 und e4 sind ein Traumzentrum. Sie nehmen den gegnerischen Figuren die besten Felder weg.',
          },
          fen: 'rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
          arrows: ['d4c5', 'd4e5', 'e4d5', 'e4f5'],
        },
        {
          kind: 'move',
          text: { en: 'Black ignored the centre with …a6. Grab it with a second pawn!', de: 'Schwarz hat das Zentrum mit …a6 ignoriert. Schnapp es dir mit einem zweiten Bauern!' },
          fen: 'rnbqkbnr/1ppppppp/p7/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
          line: ['d2d4'],
          done: { en: 'Two pawns in the centre. Black will have to work hard for space.', de: 'Zwei Bauern im Zentrum. Schwarz muss hart um Raum kämpfen.' },
        },
        {
          kind: 'move',
          text: { en: 'You are Black. White opened with d4. Claim your share of the centre.', de: 'Du spielst Schwarz. Weiß hat mit d4 eröffnet. Hol dir deinen Teil vom Zentrum.' },
          fen: 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1',
          line: ['d7d5'],
          also: { 0: ['g8f6', 'e7e6'] },
          hint: { en: 'A pawn or a knight can fight for e4 and d5.', de: 'Ein Bauer oder ein Springer kann um e4 und d5 kämpfen.' },
          done: { en: 'Good: you don’t leave the centre to White.', de: 'Gut: Du überlässt Weiß nicht das Zentrum.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: early-game puzzles.', de: 'Übung: Aufgaben aus der Eröffnung.' },
          themes: ['opening'],
          min: 1000,
          max: 1300,
          count: 3,
        },
      ],
    },
    {
      id: 'u5-develop',
      title: { en: 'Develop your pieces', de: 'Figuren entwickeln' },
      icon: '♘',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Developing means bringing knights and bishops off the back rank toward the centre. Knights usually go first: their best squares are easy to pick.',
            de: 'Entwickeln heißt, Springer und Läufer von der Grundreihe Richtung Zentrum zu bringen. Springer kommen meist zuerst: Ihre besten Felder sind leicht zu finden.',
          },
          fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        },
        {
          kind: 'move',
          text: { en: 'Develop a knight toward the centre.', de: 'Entwickle einen Springer Richtung Zentrum.' },
          fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
          line: ['g1f3'],
          also: { 0: ['b1c3'] },
          done: { en: 'Out it comes, toward the centre. Your next pieces can follow just as quickly.', de: 'Raus damit, Richtung Zentrum. Die nächsten Figuren können genauso schnell folgen.' },
        },
        {
          kind: 'move',
          text: { en: 'You are Black, and your e5 pawn is attacked. Defend it by developing a piece.', de: 'Du spielst Schwarz, und dein Bauer e5 wird angegriffen. Deck ihn, indem du eine Figur entwickelst.' },
          fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
          line: ['b8c6'],
          hint: { en: 'Which knight can guard e5?', de: 'Welcher Springer kann e5 decken?' },
          done: { en: 'Defended and developed in one move.', de: 'Gedeckt und entwickelt in einem Zug.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Which knight move is better: Nf3 or Nh3?', de: 'Welcher Springerzug ist besser: Sf3 oder Sh3?' },
          options: [
            { en: 'Nf3: it controls the centre', de: 'Sf3: Er kontrolliert das Zentrum' },
            { en: 'Nh3: it stays out of the way', de: 'Sh3: Er steht niemandem im Weg' },
          ],
          answer: 0,
          why: { en: 'A knight on the edge reaches few squares and none in the centre.', de: 'Ein Springer am Rand erreicht wenige Felder und keines im Zentrum.' },
        },
        {
          kind: 'move',
          text: { en: 'Now bring a bishop to an active square.', de: 'Bring jetzt einen Läufer auf ein aktives Feld.' },
          fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
          line: ['f1c4'],
          also: { 0: ['f1b5'] },
          done: { en: 'The bishop is out, and your king is one step closer to castling.', de: 'Der Läufer ist draußen, und dein König ist der Rochade einen Schritt näher.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Two more rules: don’t move one piece twice without a reason, and don’t bring the queen out early. Enemy pieces chase her and develop with tempo.',
            de: 'Noch zwei Regeln: Zieh nicht ohne Grund zweimal mit derselben Figur, und bring die Dame nicht zu früh raus. Gegnerische Figuren jagen sie und entwickeln sich dabei mit Tempo.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'You are Black. White’s early queen threatens Qxf7 mate. Stop it by developing a knight.',
            de: 'Du spielst Schwarz. Die frühe weiße Dame droht Dxf7 matt. Verhindere es, indem du einen Springer entwickelst.',
          },
          fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4',
          line: ['g8f6'],
          done: { en: 'The knight blocks the queen, and soon …Nd4 can chase her again.', de: 'Der Springer sperrt die Dame aus, und bald kann …Sd4 sie wieder jagen.' },
        },
        {
          kind: 'quiz',
          text: { en: 'After 1.e4 e5, what is the best plan for the next few moves?', de: 'Nach 1.e4 e5: Was ist der beste Plan für die nächsten Züge?' },
          options: [
            { en: 'Develop knights and bishops, then castle', de: 'Springer und Läufer entwickeln, dann rochieren' },
            { en: 'Move the queen around to attack', de: 'Mit der Dame herumziehen und angreifen' },
            { en: 'Push the a- and h-pawns', de: 'Die a- und h-Bauern vorschieben' },
          ],
          answer: 0,
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: early-game puzzles.', de: 'Übung: Aufgaben aus der Eröffnung.' },
          themes: ['opening'],
          min: 1000,
          max: 1400,
          count: 3,
        },
      ],
    },
    {
      id: 'u5-castle',
      title: { en: 'King safety', de: 'Königssicherheit' },
      icon: '♔',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'A king in the middle is in danger once the centre opens. Castling tucks him away and brings a rook toward the centre, all in one move.',
            de: 'Ein König in der Mitte ist in Gefahr, sobald sich das Zentrum öffnet. Die Rochade bringt ihn in Sicherheit und einen Turm Richtung Mitte, alles in einem Zug.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'To castle, the king moves two squares toward a rook, and the rook jumps over him. Neither may have moved, and the king may not be in check or cross an attacked square.',
            de: 'Bei der Rochade zieht der König zwei Felder Richtung Turm, und der Turm springt über ihn. Beide dürfen noch nicht gezogen haben, und der König darf nicht im Schach stehen oder ein bedrohtes Feld überqueren.',
          },
          fen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6',
          arrows: ['e1g1', 'h1f1'],
        },
        {
          kind: 'move',
          text: { en: 'Your knight and bishop are out. Castle now!', de: 'Springer und Läufer sind draußen. Rochiere jetzt!' },
          fen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6',
          line: ['e1g1'],
          hint: { en: 'Move the king two squares toward the rook.', de: 'Zieh den König zwei Felder Richtung Turm.' },
          done: { en: 'King safe, rook ready. That’s how a good opening looks.', de: 'König sicher, Turm bereit. So sieht eine gute Eröffnung aus.' },
        },
        {
          kind: 'quiz',
          text: { en: 'Can White castle kingside right now?', de: 'Darf Weiß jetzt kurz rochieren?' },
          fen: 'rnbqk2r/ppp2ppp/3p1n2/2b1p3/2B1PP2/5N2/PPPP2PP/RNBQK2R w KQkq - 2 5',
          options: [
            { en: 'Yes, the squares are empty', de: 'Ja, die Felder sind frei' },
            { en: 'No, the bishop on c5 attacks g1', de: 'Nein, der Läufer c5 greift g1 an' },
          ],
          answer: 1,
          why: { en: 'The king may never castle into check. White must block that diagonal first.', de: 'Der König darf nie ins Schach rochieren. Weiß muss diese Diagonale erst verstellen.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'After castling, leave the pawns in front of your king alone. Every pawn move there leaves holes that enemy pieces can use.',
            de: 'Lass nach der Rochade die Bauern vor deinem König stehen. Jeder Bauernzug dort hinterlässt Löcher, die gegnerische Figuren nutzen können.',
          },
          fen: '6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
          marks: ['f2', 'g2', 'h2'],
        },
        {
          kind: 'quiz',
          text: { en: 'Your king has castled kingside. Which move weakens it the most?', de: 'Dein König hat kurz rochiert. Welcher Zug schwächt ihn am meisten?' },
          options: [
            { en: 'g2–g4', de: 'g2–g4' },
            { en: 'a2–a3', de: 'a2–a3' },
            { en: 'Nb1–c3', de: 'Sb1–c3' },
          ],
          answer: 0,
          why: { en: 'g4 tears open the king’s shelter and leaves holes on f3 and h3.', de: 'g4 reißt den Schutz des Königs auf und lässt Löcher auf f3 und h3.' },
        },
        {
          kind: 'move',
          text: { en: 'You are Black. Your pieces are ready. Castle!', de: 'Du spielst Schwarz. Deine Figuren sind bereit. Rochiere!' },
          fen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq - 0 6',
          line: ['e8g8'],
          done: { en: 'Both kings are safe. Now the real game begins.', de: 'Beide Könige sind sicher. Jetzt beginnt das eigentliche Spiel.' },
        },
        {
          kind: 'quiz',
          text: {
            en: 'Your opponent’s king is still in the middle and the centre is opening up. What should you do?',
            de: 'Der gegnerische König steht noch in der Mitte, und das Zentrum öffnet sich. Was solltest du tun?',
          },
          options: [
            { en: 'Open lines and bring rooks toward his king', de: 'Linien öffnen und Türme zu seinem König bringen' },
            { en: 'Close the centre to be safe', de: 'Das Zentrum schließen, um sicher zu sein' },
            { en: 'Trade queens right away', de: 'Sofort die Damen tauschen' },
          ],
          answer: 0,
          why: { en: 'A king stuck in the centre is a target. Punish it before he castles.', de: 'Ein König, der in der Mitte festsitzt, ist ein Ziel. Bestrafe es, bevor er rochiert.' },
        },
      ],
    },
    {
      id: 'u5-traps',
      title: { en: 'Opening traps', de: 'Eröffnungsfallen' },
      icon: '♕',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'At the start only the king defends f7. That makes it Black’s weakest square and a favourite target of early attacks. For White, it’s f2.',
            de: 'Am Anfang deckt nur der König f7. Darum ist es das schwächste Feld von Schwarz und ein beliebtes Ziel früher Angriffe. Bei Weiß ist es f2.',
          },
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          marks: ['f7', 'f2'],
        },
        {
          kind: 'learn',
          text: {
            en: 'This is the Scholar’s Mate setup: queen and bishop both aim at f7. If Black doesn’t react, Qxf7 is checkmate.',
            de: 'So sieht das Schäfermatt aus: Dame und Läufer zielen beide auf f7. Reagiert Schwarz nicht, ist Dxf7 matt.',
          },
          fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
          arrows: ['h5f7', 'c4f7'],
        },
        {
          kind: 'move',
          text: { en: 'You are Black. Stop the mate on f7!', de: 'Du spielst Schwarz. Verhindere das Matt auf f7!' },
          fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
          line: ['g7g6'],
          also: { 0: ['d8e7', 'd8f6', 'g8h6'] },
          hint: { en: 'Block the queen or guard f7 once more.', de: 'Sperr die Dame aus oder deck f7 ein weiteres Mal.' },
          done: { en: 'Mate stopped. Next, …Nf6 and …Bg7 will chase the queen.', de: 'Matt verhindert. Als Nächstes jagen …Sf6 und …Lg7 die Dame.' },
        },
        {
          kind: 'move',
          text: { en: 'Black played …Nf6?? and forgot about f7. Punish it!', de: 'Schwarz hat …Sf6?? gespielt und f7 vergessen. Bestraf das!' },
          fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
          line: ['h5f7'],
          goal: 'mate',
          best: true,
          done: { en: 'Scholar’s Mate. Now you know it, you’ll never fall for it.', de: 'Schäfermatt. Jetzt kennst du es und fällst nie mehr darauf herein.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Black’s bishop pins the knight on f3 to the queen. But it’s only a relative pin, and that opens the door to Légal’s Mate.',
            de: 'Der schwarze Läufer fesselt den Springer f3 an die Dame. Aber das ist nur eine relative Fesselung, und das öffnet die Tür zum Seekadettenmatt.',
          },
          fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
          arrows: ['g4d1'],
        },
        {
          kind: 'move',
          text: {
            en: 'Ignore the pin: take on e5 and offer your queen! If Black grabs her, finish with your minor pieces.',
            de: 'Ignorier die Fesselung: Schlag auf e5 und biete deine Dame an! Nimmt Schwarz sie, setzt du mit den Leichtfiguren matt.',
          },
          fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
          line: ['f3e5', 'g4d1', 'c4f7', 'e8e7', 'c3d5'],
          goal: 'mate',
          done: {
            en: 'Légal’s Mate: three minor pieces beat a queen. As Black, never grab a queen without asking why it’s free.',
            de: 'Seekadettenmatt: Drei Leichtfiguren schlagen eine Dame. Als Schwarzer nimm nie eine Dame, ohne zu fragen, warum sie frei ist.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'You are Black. White’s knight and bishop both aim at f7, the start of the Fried Liver idea. Block the bishop with a pawn!',
            de: 'Du spielst Schwarz. Springer und Läufer zielen beide auf f7, der Anfang der Fegatello-Idee. Sperr den Läufer mit einem Bauern ab!',
          },
          fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4',
          line: ['d7d5'],
          best: true,
          done: { en: 'The bishop no longer sees f7.', de: 'Der Läufer sieht f7 nicht mehr.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'After 5.exd5, taking back with 5…Nxd5? allows 6.Nxf7! Kxf7 7.Qf3+ and a fierce attack on the king. That is the Fried Liver.',
            de: 'Nach 5.exd5 erlaubt das Zurückschlagen 5…Sxd5? den Zug 6.Sxf7! Kxf7 7.Df3+ mit einem wilden Königsangriff. Das ist der Fegatello-Angriff.',
          },
          fen: 'r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5',
          arrows: ['g5f7', 'c4f7'],
        },
        {
          kind: 'move',
          text: { en: 'Don’t take back on d5. Chase the bishop with your knight instead.', de: 'Schlag nicht auf d5 zurück. Jag stattdessen den Läufer mit deinem Springer.' },
          fen: 'r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5',
          line: ['c6a5'],
          done: { en: 'The bishop must leave, and the attack on f7 fades. Black gets active play for the pawn.', de: 'Der Läufer muss weg, und der Druck auf f7 lässt nach. Schwarz bekommt aktives Spiel für den Bauern.' },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: traps and attacks on f7.', de: 'Übung: Fallen und Angriffe auf f7.' },
          themes: ['opening', 'attackingF2F7'],
          min: 1000,
          max: 1500,
          count: 3,
        },
      ],
    },
    {
      id: 'u5-plan',
      title: { en: 'After the opening', de: 'Nach der Eröffnung' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The opening is done when your knights and bishops are out, your king has castled and your rooks see each other. That last step is called connecting the rooks.',
            de: 'Die Eröffnung ist geschafft, wenn Springer und Läufer draußen sind, der König rochiert hat und die Türme sich sehen. Den letzten Schritt nennt man Türme verbinden.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'Are White’s rooks connected here?', de: 'Sind die weißen Türme hier verbunden?' },
          fen: 'r1b2rk1/pp2qppp/2nbpn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2Q1RK1 w - - 3 9',
          options: [
            { en: 'Yes', de: 'Ja' },
            { en: 'No, the queen stands between them', de: 'Nein, die Dame steht dazwischen' },
          ],
          answer: 1,
        },
        {
          kind: 'move',
          text: { en: 'Connect your rooks: move the queen off the back rank.', de: 'Verbinde deine Türme: Zieh die Dame von der Grundreihe.' },
          fen: 'r1b2rk1/pp2qppp/2nbpn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2Q1RK1 w - - 3 9',
          line: ['d1e2'],
          also: { 0: ['d1c2'] },
          hint: { en: 'e2 or c2 are good squares for the queen.', de: 'e2 oder c2 sind gute Felder für die Dame.' },
          done: { en: 'Now the rooks protect each other and can go to any file.', de: 'Jetzt decken sich die Türme und können auf jede Linie.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Rooks love open files, lines with no pawns on them. From there they reach deep into the enemy camp.',
            de: 'Türme lieben offene Linien, also Linien ohne Bauern. Von dort reichen sie tief ins gegnerische Lager.',
          },
        },
        {
          kind: 'move',
          text: { en: 'The queens are gone and the d-file is open. Put your rook on it, with check!', de: 'Die Damen sind weg, und die d-Linie ist offen. Stell deinen Turm darauf, mit Schach!' },
          fen: 'r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9',
          line: ['f1d1'],
          done: { en: 'The rook owns the open file and pushes the king around.', de: 'Der Turm beherrscht die offene Linie und scheucht den König herum.' },
        },
        {
          kind: 'learn',
          text: {
            en: 'Then make a plan. Look for a target: a weak pawn, a loose piece, a hole near the king. Bring your pieces toward it, one by one.',
            de: 'Dann mach einen Plan. Such ein Ziel: einen schwachen Bauern, eine lose Figur, ein Loch beim König. Bring deine Figuren nach und nach dorthin.',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'Your pieces are out and your king is safe. What next?', de: 'Deine Figuren sind draußen, dein König ist sicher. Was jetzt?' },
          options: [
            { en: 'Find a target and aim your pieces at it', de: 'Ein Ziel suchen und die Figuren darauf richten' },
            { en: 'Walk the king back to the middle', de: 'Den König zurück in die Mitte bringen' },
            { en: 'Push all the pawns forward', de: 'Alle Bauern nach vorne schieben' },
          ],
          answer: 0,
        },
        {
          kind: 'learn',
          text: {
            en: 'Want to learn real openings move by move? The Openings section in the Learn tab teaches them one at a time, built on these principles.',
            de: 'Willst du echte Eröffnungen Zug für Zug lernen? Der Bereich Eröffnungen im Lernen-Tab bringt sie dir einzeln bei, aufgebaut auf diesen Grundsätzen.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: early-game puzzles.', de: 'Übung: Aufgaben aus der Eröffnung.' },
          themes: ['opening'],
          min: 1100,
          max: 1500,
          count: 3,
        },
      ],
    },
    {
      id: 'u5-test',
      title: { en: 'Unit test', de: 'Abschlusstest' },
      icon: '★',
      test: { pass: 6 },
      steps: [
        {
          kind: 'quiz',
          text: { en: 'Which four squares form the centre?', de: 'Welche vier Felder bilden das Zentrum?' },
          options: [
            { en: 'd4, e4, d5, e5', de: 'd4, e4, d5, e5' },
            { en: 'c3, f3, c6, f6', de: 'c3, f3, c6, f6' },
            { en: 'a1, h1, a8, h8', de: 'a1, h1, a8, h8' },
          ],
          answer: 0,
        },
        {
          kind: 'move',
          text: { en: 'You are Black. Answer 1.e4 by putting a pawn in the centre.', de: 'Du spielst Schwarz. Antworte auf 1.e4 mit einem Bauern im Zentrum.' },
          fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
          line: ['e7e5'],
          also: { 0: ['d7d5'] },
        },
        {
          kind: 'move',
          text: { en: 'Develop a knight toward the centre.', de: 'Entwickle einen Springer Richtung Zentrum.' },
          fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3',
          line: ['b1c3'],
          also: { 0: ['g1f3'] },
        },
        {
          kind: 'quiz',
          text: { en: 'When should your queen usually join the game?', de: 'Wann sollte deine Dame meistens ins Spiel kommen?' },
          options: [
            { en: 'On move two, to attack', de: 'Im zweiten Zug, zum Angriff' },
            { en: 'After the knights and bishops are out', de: 'Wenn Springer und Läufer draußen sind' },
          ],
          answer: 1,
        },
        {
          kind: 'move',
          text: { en: 'You are Black. White threatens mate on f7. Stop it, ideally while developing.', de: 'Du spielst Schwarz. Weiß droht Matt auf f7. Verhindere es, am besten mit einem Entwicklungszug.' },
          fen: 'rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
          line: ['g8f6'],
          also: { 0: ['d8f6', 'd8e7'] },
        },
        {
          kind: 'move',
          text: { en: 'Black forgot about f7. Checkmate!', de: 'Schwarz hat f7 vergessen. Setz matt!' },
          fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
          line: ['f3f7'],
          goal: 'mate',
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You are Black. Get your king to safety.', de: 'Du spielst Schwarz. Bring deinen König in Sicherheit.' },
          fen: 'r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8',
          line: ['e8g8'],
        },
        {
          kind: 'quiz',
          text: { en: 'When are your rooks connected?', de: 'Wann sind deine Türme verbunden?' },
          options: [
            { en: 'When nothing stands between them on the back rank', de: 'Wenn auf der Grundreihe nichts zwischen ihnen steht' },
            { en: 'When both are still in their corners', de: 'Wenn beide noch in ihren Ecken stehen' },
            { en: 'When one of them has moved', de: 'Wenn einer von ihnen gezogen hat' },
          ],
          answer: 0,
        },
      ],
    },
  ],
};

export default unit;
