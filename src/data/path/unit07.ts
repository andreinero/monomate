import type { Unit } from './types';

/** Unit 7: the endgame basics every player needs — active king, opposition, passed pawns, Lucena and Philidor. */
const unit: Unit = {
  id: 'u7',
  title: { en: 'Endgame basics', de: 'Endspiel-Grundlagen' },
  about: {
    en: 'The active king, the opposition, passed pawns, and the two rook endgames everyone must know.',
    de: 'Der aktive König, die Opposition, Freibauern und die zwei Turmendspiele, die jeder kennen muss.',
  },
  rating: '1400–1600',
  lessons: [
    {
      id: 'u7-king',
      title: { en: 'The active king', de: 'Der aktive König' },
      icon: '♔',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'In the middlegame your king hides. Once the queens are gone, it becomes a fighter: bring it to the centre, where it reaches both sides fast.',
            de: 'Im Mittelspiel versteckt sich der König. Sind die Damen weg, wird er zum Kämpfer: Bring ihn ins Zentrum, von dort erreicht er schnell beide Seiten.',
          },
          fen: '8/5k2/8/8/8/8/5K2/8 w - - 0 1',
          arrows: ['f2e3', 'f7e6'],
          marks: ['d4', 'e4', 'd5', 'e5'],
        },
        {
          kind: 'quiz',
          text: { en: 'Queens are traded and only pawns are left. Where does your king belong?', de: 'Die Damen sind getauscht, nur Bauern sind übrig. Wohin gehört dein König?' },
          options: [
            { en: 'Safe in the corner', de: 'Sicher in der Ecke' },
            { en: 'In the centre, close to the action', de: 'Ins Zentrum, nah am Geschehen' },
            { en: 'Behind its pawns, as far back as possible', de: 'Hinter die Bauern, so weit hinten wie möglich' },
          ],
          answer: 1,
          why: {
            en: 'With little material left there’s no mating danger, and the king is a strong piece.',
            de: 'Mit wenig Material droht kein Matt mehr, und der König ist eine starke Figur.',
          },
        },
        {
          kind: 'collect',
          text: { en: 'Take your king for a walk and eat every pawn. Mind the squares the pawns attack!', de: 'Geh mit deinem König spazieren und friss jeden Bauern. Achte auf die Felder, die die Bauern angreifen!' },
          fen: '8/8/6p1/8/2p5/8/5p2/3K4 w - - 0 1',
          par: 9,
          done: { en: 'A hungry king wins endgames.', de: 'Ein hungriger König gewinnt Endspiele.' },
        },
        {
          kind: 'move',
          text: {
            en: 'Your pawn needs its king. Only one king move gets there in time. Which one?',
            de: 'Dein Bauer braucht seinen König. Nur ein Königszug kommt rechtzeitig an. Welcher?',
          },
          fen: '8/8/8/8/8/4P1k1/8/1K6 w - - 0 1',
          line: ['b1c2'],
          best: true,
          hint: { en: 'Head for d3 and the centre, not along the edge.', de: 'Zieh Richtung d3 und Zentrum, nicht am Rand entlang.' },
          done: {
            en: 'Next comes Kd3 and your king guards the pawn on its way.',
            de: 'Als Nächstes kommt Kd3, und dein König begleitet den Bauern.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'You’re Black. The defending king must hurry too. Find the only move that stops this pawn.',
            de: 'Du spielst Schwarz. Auch der verteidigende König muss sich beeilen. Finde den einzigen Zug, der diesen Bauern stoppt.',
          },
          fen: '8/8/8/8/4P3/6k1/1K6/8 b - - 0 1',
          line: ['g3f4'],
          best: true,
          done: {
            en: 'Your king attacks the pawn and gets in front of it. That’s a draw.',
            de: 'Dein König greift den Bauern an und kommt vor ihn. Das ist remis.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: endgames.', de: 'Übung: Endspiele.' },
          themes: ['endgame'],
          min: 1300,
          max: 1600,
          count: 3,
        },
      ],
    },
    {
      id: 'u7-opposition',
      title: { en: 'King and pawn: the opposition', de: 'König und Bauer: die Opposition' },
      icon: '♙',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Kings may never stand next to each other. When they face each other with one square between, whoever must move has to give way. The other side has the opposition.',
            de: 'Könige dürfen nie nebeneinander stehen. Stehen sie sich mit einem Feld Abstand gegenüber, muss der Ziehende ausweichen. Die andere Seite hat die Opposition.',
          },
          fen: '8/8/4k3/8/4K3/8/8/8 b - - 0 1',
          marks: ['e5'],
        },
        {
          kind: 'quiz',
          text: { en: 'It’s White’s move. Who has the opposition?', de: 'Weiß ist am Zug. Wer hat die Opposition?' },
          fen: '8/8/4k3/8/4K3/4P3/8/8 w - - 0 1',
          options: [
            { en: 'White', de: 'Weiß' },
            { en: 'Black', de: 'Schwarz' },
            { en: 'Nobody', de: 'Niemand' },
          ],
          answer: 1,
          why: {
            en: 'White must move and give way, so Black has the opposition.',
            de: 'Weiß muss ziehen und ausweichen, also hat Schwarz die Opposition.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Key squares: if your king reaches one, the pawn queens no matter who moves. For a pawn up to the 4th rank, they are the three squares two ranks in front of it.',
            de: 'Schlüsselfelder: Erreicht dein König eines, wird der Bauer Dame, egal wer am Zug ist. Bei einem Bauern bis zur 4. Reihe sind es die drei Felder zwei Reihen vor ihm.',
          },
          fen: '8/8/8/8/4P3/8/8/8 w - - 0 1',
          marks: ['d6', 'e6', 'f6'],
        },
        {
          kind: 'move',
          text: {
            en: 'Your king wants to reach d5, e5 or f5. Take the opposition, and the black king will have to let you through.',
            de: 'Dein König will nach d5, e5 oder f5. Nimm die Opposition, dann muss dich der schwarze König durchlassen.',
          },
          fen: '8/8/3k4/8/8/3KP3/8/8 w - - 0 1',
          line: ['d3d4'],
          best: true,
          hint: { en: 'Face the black king with one square between you.', de: 'Stell dich dem schwarzen König mit einem Feld Abstand gegenüber.' },
          done: {
            en: 'Now Black must step aside, and your king walks onto a key square.',
            de: 'Jetzt muss Schwarz ausweichen, und dein König betritt ein Schlüsselfeld.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'You’re Black and defending. Take the opposition yourself, and White can’t get past.',
            de: 'Du spielst Schwarz und verteidigst. Nimm selbst die Opposition, dann kommt Weiß nicht vorbei.',
          },
          fen: '4k3/8/8/3K4/4P3/8/8/8 b - - 0 1',
          line: ['e8d7'],
          best: true,
          hint: { en: 'Stand right opposite the white king.', de: 'Stell dich direkt gegenüber dem weißen König auf.' },
          done: {
            en: 'Keep facing the white king like this, and it’s a draw.',
            de: 'Bleib dem weißen König weiter so gegenüber, dann ist es remis.',
          },
        },
        {
          kind: 'quiz',
          text: {
            en: 'One exception: with an a- or h-pawn, the defender draws if his king reaches the corner in front of it. Why?',
            de: 'Eine Ausnahme: Beim a- oder h-Bauern hält der Verteidiger remis, wenn sein König die Ecke davor erreicht. Warum?',
          },
          fen: '7k/8/8/6K1/7P/8/8/8 w - - 0 1',
          options: [
            { en: 'The attacking king can’t get around on the edge, so it ends in stalemate', de: 'Der Angreifer kommt am Rand nicht herum, am Ende steht Patt' },
            { en: 'Rook pawns move more slowly', de: 'Randbauern ziehen langsamer' },
            { en: 'Rook pawns can’t promote', de: 'Randbauern können nicht umwandeln' },
          ],
          answer: 0,
          why: {
            en: 'There’s no room on the other side of the pawn, so the defending king can’t be pushed out.',
            de: 'Auf der anderen Seite des Bauern ist kein Platz, also lässt sich der König nicht vertreiben.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: pawn endgames.', de: 'Übung: Bauernendspiele.' },
          themes: ['pawnEndgame'],
          min: 1300,
          max: 1700,
          count: 3,
        },
      ],
    },
    {
      id: 'u7-passed',
      title: { en: 'The square and passed pawns', de: 'Das Quadrat und Freibauern' },
      icon: '♙',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The rule of the square: draw a square from the pawn to its promotion rank. If the defending king can step into it, it catches the pawn.',
            de: 'Die Quadratregel: Zeichne ein Quadrat vom Bauern bis zur Umwandlungsreihe. Kann der verteidigende König hineintreten, fängt er den Bauern.',
          },
          fen: '8/8/8/8/1P6/8/8/8 w - - 0 1',
          marks: ['b4', 'f4', 'f8', 'b8'],
          arrows: ['b4b8', 'b4f4'],
        },
        {
          kind: 'quiz',
          text: { en: 'White to move plays b5. Can the black king still catch the pawn?', de: 'Weiß am Zug spielt b5. Kann der schwarze König den Bauern noch fangen?' },
          fen: '7K/8/8/8/1P6/6k1/8/8 w - - 0 1',
          options: [
            { en: 'Yes', de: 'Ja' },
            { en: 'No', de: 'Nein' },
          ],
          answer: 1,
          why: {
            en: 'After b5 the square shrinks to b5–e8. The king on g3 can’t step into it.',
            de: 'Nach b5 schrumpft das Quadrat auf b5–e8. Der König auf g3 kommt nicht mehr hinein.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'Same position, but you’re Black and it’s your move. Step into the square!',
            de: 'Dieselbe Stellung, aber du spielst Schwarz und bist am Zug. Tritt ins Quadrat!',
          },
          fen: '7K/8/8/8/1P6/6k1/8/8 b - - 0 1',
          line: ['g3f4'],
          best: true,
          done: {
            en: 'Inside the square. The pawn can run, but your king catches it.',
            de: 'Im Quadrat. Der Bauer kann laufen, aber dein König holt ihn ein.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'A passed pawn has no enemy pawns in its way. An outside passed pawn, far from the other pawns, is gold: it drags the enemy king away while your king feasts elsewhere.',
            de: 'Ein Freibauer hat keine gegnerischen Bauern im Weg. Ein entfernter Freibauer ist Gold wert: Er lockt den feindlichen König weg, während deiner woanders zuschlägt.',
          },
          fen: '8/5k2/6p1/7p/P3K2P/6P1/8/8 w - - 0 1',
          marks: ['a4'],
        },
        {
          kind: 'move',
          text: {
            en: 'Your a-pawn is far from the black king. Check the square, then find the winning move.',
            de: 'Dein a-Bauer ist weit weg vom schwarzen König. Prüf das Quadrat und finde den Gewinnzug.',
          },
          fen: '8/5k2/6p1/7p/P3K2P/6P1/8/8 w - - 0 1',
          line: ['a4a5'],
          best: true,
          done: {
            en: 'The black king is outside the square. Nothing stops the pawn now.',
            de: 'Der schwarze König steht außerhalb des Quadrats. Nichts hält den Bauern mehr auf.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'A breakthrough: three pawns against three, all far from the kings. A sacrifice in the middle opens a path, and one pawn runs through.',
            de: 'Ein Durchbruch: drei Bauern gegen drei, weit weg von den Königen. Ein Opfer in der Mitte öffnet den Weg, und ein Bauer läuft durch.',
          },
          fen: '8/ppp5/8/PPP5/8/8/8/8 w - - 0 1',
          arrows: ['b5b6'],
        },
        {
          kind: 'move',
          text: {
            en: 'Break through! Sacrifice a pawn, then another, and the last one queens.',
            de: 'Brich durch! Opfere einen Bauern, dann noch einen, und der letzte wird Dame.',
          },
          fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
          line: ['b5b6', 'a7b6', 'c5c6', 'b7c6', 'a5a6'],
          best: true,
          hint: { en: 'Start with the middle pawn: b6!', de: 'Beginne mit dem mittleren Bauern: b6!' },
          done: {
            en: 'No black pawn can stop the a-pawn, and the black king is too far away.',
            de: 'Kein schwarzer Bauer hält den a-Bauern auf, und der schwarze König ist zu weit weg.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: passed pawns.', de: 'Übung: Freibauern.' },
          themes: ['advancedPawn', 'promotion', 'pawnEndgame'],
          min: 1300,
          max: 1700,
          count: 4,
        },
      ],
    },
    {
      id: 'u7-lucena',
      title: { en: 'Rook endgames I: Lucena', de: 'Turmendspiele I: Lucena' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'The Lucena position: your pawn is on the 7th, your king on the promotion square, the enemy king cut off by your rook. It’s a win, if you know how.',
            de: 'Die Lucena-Stellung: Dein Bauer steht auf der 7., dein König auf dem Umwandlungsfeld, der gegnerische König ist von deinem Turm abgeschnitten. Gewonnen, wenn man weiß, wie.',
          },
          fen: '2K5/2P1k3/8/8/8/8/1r6/3R4 w - - 0 1',
        },
        {
          kind: 'learn',
          text: {
            en: 'The problem: your king wants to step out, but then the black rook checks it from behind. The answer is to build a bridge with your rook on the 4th rank.',
            de: 'Das Problem: Dein König will heraus, aber dann gibt der schwarze Turm von hinten Schach. Die Lösung: Bau eine Brücke mit deinem Turm auf der 4. Reihe.',
          },
          fen: '2K5/2P1k3/8/8/8/8/1r6/3R4 w - - 0 1',
          marks: ['c4'],
        },
        {
          kind: 'move',
          text: {
            en: 'Step 1: check the king one more file away with Re1+. Step 2: lift your rook to the 4th rank with Re4.',
            de: 'Schritt 1: Treib den König mit Te1+ eine Linie weiter weg. Schritt 2: Heb deinen Turm mit Te4 auf die 4. Reihe.',
          },
          fen: '2K5/2P1k3/8/8/8/8/1r6/3R4 w - - 0 1',
          line: ['d1e1', 'e7f7', 'e1e4'],
          hint: { en: 'First Re1+, then Re4.', de: 'Erst Te1+, dann Te4.' },
          done: { en: 'The bridge is ready. Now the king can walk out.', de: 'Die Brücke steht. Jetzt kann der König hinaus.' },
        },
        {
          kind: 'move',
          text: {
            en: 'Step 3: walk out with Kd7 and zigzag towards your rook (Kc6, Kd6, Kc5) while the black rook checks.',
            de: 'Schritt 3: Geh mit Kd7 hinaus und zickzack Richtung Turm (Kc6, Kd6, Kc5), während der schwarze Turm Schach gibt.',
          },
          fen: '2K5/2P2k2/8/8/4R3/8/8/1r6 w - - 4 3',
          line: ['c8d7', 'b1d1', 'd7c6', 'd1c1', 'c6d6', 'c1d1', 'd6c5'],
          hint: { en: 'Kd7, then Kc6, Kd6 and Kc5.', de: 'Kd7, dann Kc6, Kd6 und Kc5.' },
          done: { en: 'The king is close to the rook now. One more step!', de: 'Der König ist jetzt nah am Turm. Noch ein Schritt!' },
        },
        {
          kind: 'move',
          text: { en: 'Black checks again. Finish the bridge!', de: 'Schwarz gibt wieder Schach. Vollende die Brücke!' },
          fen: '8/2P2k2/8/2K5/4R3/8/8/2r5 w - - 12 7',
          line: ['e4c4'],
          best: true,
          hint: { en: 'Block the check with your rook.', de: 'Deck das Schach mit deinem Turm ab.' },
          done: {
            en: 'The checks are over and the pawn queens. That’s the bridge!',
            de: 'Die Schachs sind vorbei, und der Bauer wird Dame. Das ist die Brücke!',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'Why does the rook go to the 4th rank to build the bridge?', de: 'Warum geht der Turm für die Brücke auf die 4. Reihe?' },
          options: [
            { en: 'So it can block the checks later, close to your king', de: 'Damit er später nah beim König die Schachs abdecken kann' },
            { en: 'To attack the black king', de: 'Um den schwarzen König anzugreifen' },
            { en: 'To protect the pawn from the side', de: 'Um den Bauern von der Seite zu schützen' },
          ],
          answer: 0,
          why: {
            en: 'From the 4th rank it can step in front of your king just when the checks run out.',
            de: 'Von der 4. Reihe kann er sich genau dann vor deinen König stellen, wenn die Schachs enden.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: rook endgames.', de: 'Übung: Turmendspiele.' },
          themes: ['rookEndgame'],
          min: 1300,
          max: 1800,
          count: 3,
        },
      ],
    },
    {
      id: 'u7-philidor',
      title: { en: 'Rook endgames II: Philidor', de: 'Turmendspiele II: Philidor' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Now you defend. The Philidor position: your king stands in front of the pawn, and your rook guards your 3rd rank so the white king can’t come closer.',
            de: 'Jetzt verteidigst du. Die Philidor-Stellung: Dein König steht vor dem Bauern, und dein Turm hält deine 3. Reihe, damit der weiße König nicht näher kommt.',
          },
          fen: '4k3/R7/1r6/4PK2/8/8/8/8 w - - 0 1',
          marks: ['a6', 'b6', 'c6', 'd6', 'e6', 'f6', 'g6', 'h6'],
          orientation: 'b',
        },
        {
          kind: 'move',
          text: {
            en: 'You’re Black. Put your rook on your 3rd rank (the 6th) to keep the white king out.',
            de: 'Du spielst Schwarz. Stell deinen Turm auf deine 3. Reihe (die 6.), um den weißen König fernzuhalten.',
          },
          fen: '4k3/R7/8/4PK2/8/8/8/1r6 b - - 0 1',
          line: ['b1b6'],
          hint: { en: 'Your rook goes to b6.', de: 'Dein Turm geht nach b6.' },
          done: {
            en: 'The white king can’t reach the 6th rank. White can only push the pawn.',
            de: 'Der weiße König kommt nicht auf die 6. Reihe. Weiß kann nur den Bauern ziehen.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Once the pawn steps onto your 3rd rank, the white king has no shelter left. Drop your rook back and check from behind, again and again.',
            de: 'Sobald der Bauer auf deine 3. Reihe zieht, hat der weiße König keinen Schutz mehr. Zieh den Turm zurück und gib von hinten Schach, immer wieder.',
          },
          fen: '4k3/R7/1r2P3/5K2/8/8/8/8 b - - 0 1',
          arrows: ['b6b1'],
        },
        {
          kind: 'move',
          text: {
            en: 'The pawn has moved to e6. Drop your rook back, then start checking!',
            de: 'Der Bauer ist nach e6 gezogen. Zieh deinen Turm zurück und fang an, Schach zu geben!',
          },
          fen: '4k3/R7/1r2P3/5K2/8/8/8/8 b - - 0 1',
          line: ['b6b1', 'f5f6', 'b1f1'],
          also: { 0: ['b6b2', 'b6b3', 'b6b4'] },
          best: true,
          hint: { en: 'Go far down the b-file, away from the white king.', de: 'Geh die b-Linie weit hinunter, weg vom weißen König.' },
          done: {
            en: 'Check from behind. The king can’t hide, and the pawn can’t move forward. Draw!',
            de: 'Schach von hinten. Der König findet kein Versteck, und der Bauer kommt nicht weiter. Remis!',
          },
        },
        {
          kind: 'quiz',
          text: { en: 'Why must the defending rook check from far away?', de: 'Warum muss der verteidigende Turm von weit weg Schach geben?' },
          options: [
            { en: 'Up close, the king could attack the rook', de: 'Aus der Nähe könnte der König den Turm angreifen' },
            { en: 'Rooks can’t check from nearby', de: 'Türme können aus der Nähe kein Schach geben' },
            { en: 'To protect your own king', de: 'Um den eigenen König zu schützen' },
          ],
          answer: 0,
          why: {
            en: 'If the king can walk up to the rook, the checks stop. Distance keeps them coming.',
            de: 'Kann der König zum Turm laufen, enden die Schachs. Abstand hält sie am Laufen.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: rook endgames.', de: 'Übung: Turmendspiele.' },
          themes: ['rookEndgame'],
          min: 1400,
          max: 1900,
          count: 3,
        },
      ],
    },
    {
      id: 'u7-test',
      title: { en: 'Unit test', de: 'Abschlusstest' },
      icon: '★',
      test: { pass: 6 },
      steps: [
        {
          kind: 'move',
          text: { en: 'Find the only winning move.', de: 'Finde den einzigen Gewinnzug.' },
          fen: '8/8/5k2/8/8/3KP3/8/8 w - - 0 1',
          line: ['d3d4'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You’re Black. Find the only drawing move.', de: 'Du spielst Schwarz. Finde den einzigen Remiszug.' },
          fen: '8/8/2k5/8/2K1P3/8/8/8 b - - 0 1',
          line: ['c6d6'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You’re Black. Catch the pawn!', de: 'Du spielst Schwarz. Fang den Bauern!' },
          fen: '7K/8/8/8/2P5/7k/8/8 b - - 0 1',
          line: ['h3g4'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You’re Black. Break through and make a queen.', de: 'Du spielst Schwarz. Brich durch und mach eine Dame.' },
          fen: '6k1/8/8/8/ppp5/8/PPP5/6K1 b - - 0 1',
          line: ['b4b3', 'a2b3', 'c4c3', 'b2c3', 'a4a3'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'Lucena: stop the checks and win.', de: 'Lucena: Beende die Schachs und gewinne.' },
          fen: '8/3P2k1/8/3K4/5R2/8/8/3r4 w - - 0 1',
          line: ['f4d4'],
          best: true,
        },
        {
          kind: 'move',
          text: { en: 'You’re Black. Philidor: the pawn reached d6. Save the draw.', de: 'Du spielst Schwarz. Philidor: Der Bauer steht auf d6. Rette das Remis.' },
          fen: '3k4/7R/r2P4/4K3/8/8/8/8 b - - 0 1',
          line: ['a6a1'],
          also: { 0: ['a6a2', 'a6a3', 'a6a4'] },
          best: true,
        },
        {
          kind: 'quiz',
          text: { en: 'Kings face each other with one square between. Who has the opposition?', de: 'Die Könige stehen sich mit einem Feld Abstand gegenüber. Wer hat die Opposition?' },
          options: [
            { en: 'The side to move', de: 'Die Seite am Zug' },
            { en: 'The side not to move', de: 'Die Seite, die nicht am Zug ist' },
            { en: 'The side with more pawns', de: 'Die Seite mit mehr Bauern' },
          ],
          answer: 1,
        },
        {
          kind: 'quiz',
          text: { en: 'In the Lucena position, on which rank do you build the bridge?', de: 'Auf welcher Reihe baust du in der Lucena-Stellung die Brücke?' },
          options: [
            { en: 'The 1st rank', de: 'Die 1. Reihe' },
            { en: 'The 4th rank', de: 'Die 4. Reihe' },
            { en: 'The 8th rank', de: 'Die 8. Reihe' },
          ],
          answer: 1,
        },
      ],
    },
  ],
};

export default unit;
