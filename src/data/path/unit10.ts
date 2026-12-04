import type { Unit } from './types';

/** Unit 10: grandmaster thinking. Prophylaxis, exchange sacrifices, fine endgame technique, sharp attacks. */
const unit: Unit = {
  id: 'u10',
  title: { en: 'Grandmaster', de: 'Großmeister' },
  about: {
    en: 'Think like a grandmaster: prophylaxis, exchange sacrifices, precise endgames and races against the king.',
    de: 'Denk wie ein Großmeister: Prophylaxe, Qualitätsopfer, präzise Endspiele und Wettläufe gegen den König.',
  },
  rating: '2100–2800',
  lessons: [
    {
      id: 'u10-prophylaxis',
      title: { en: 'Prophylaxis', de: 'Prophylaxe' },
      icon: '♙',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Before you pick a move, ask one question: what would my opponent play if it were his turn? Prophylaxis means stopping that plan before it starts.',
            de: 'Bevor du einen Zug wählst, frag dich: Was würde mein Gegner spielen, wenn er am Zug wäre? Prophylaxe heißt, diesen Plan zu stoppen, bevor er beginnt.',
          },
          fen: 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6',
          arrows: ['b7b5', 'a2a4'],
        },
        {
          kind: 'learn',
          text: {
            en: 'Here Black wants ...b5 to grab space and chase the c3 knight. a4 takes that idea away at once. It’s quiet, but it costs Black his whole plan.',
            de: 'Hier will Schwarz ...b5 spielen, Raum gewinnen und den Springer auf c3 vertreiben. a4 nimmt ihm diese Idee sofort. Ein leiser Zug, der Schwarz den ganzen Plan kostet.',
          },
          fen: 'rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq - 0 6',
          marks: ['b5'],
        },
        {
          kind: 'quiz',
          text: {
            en: 'Black’s knights both eye the hole on d4. Which pawn move takes that square away for good?',
            de: 'Beide schwarzen Springer schielen auf das Loch d4. Welcher Bauernzug nimmt ihnen dieses Feld für immer?',
          },
          fen: 'r1bq1rk1/pp2npbp/2np2p1/2p1p3/2P5/2NP2P1/PP2PPBP/R1BQK1NR w KQ - 0 7',
          arrows: ['c6d4'],
          options: [
            { en: 'e3', de: 'e3' },
            { en: 'a3', de: 'a3' },
            { en: 'h4', de: 'h4' },
          ],
          answer: 0,
          why: {
            en: 'e3 covers d4 and f4, and the knight can go to e2. Black’s best outpost is gone before he gets there.',
            de: 'e3 deckt d4 und f4, und der Springer kann nach e2. Der beste schwarze Vorposten ist weg, bevor Schwarz ihn erreicht.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Prophylaxis isn’t passive. Petrosian and Karpov often improved a piece in a way that also killed the opponent’s only active idea. One move, two jobs.',
            de: 'Prophylaxe ist nicht passiv. Petrosjan und Karpow verbesserten oft eine Figur so, dass sie nebenbei die einzige aktive Idee des Gegners erstickte. Ein Zug, zwei Aufgaben.',
          },
        },
        {
          kind: 'quiz',
          text: {
            en: 'Kings in the corners, Black to move. What is White threatening?',
            de: 'Könige in den Ecken, Schwarz am Zug. Was droht Weiß?',
          },
          fen: '7k/ppp5/8/PPP5/8/8/8/7K b - - 0 1',
          options: [
            { en: 'b6!, breaking through to queen a pawn', de: 'b6!, ein Durchbruch, der einen Bauern zur Dame bringt' },
            { en: 'a6, winning the b7 pawn', de: 'a6, gewinnt den Bauern b7' },
            { en: 'Nothing, it’s a dead draw', de: 'Nichts, das ist totremis' },
          ],
          answer: 0,
          why: {
            en: 'After b6 axb6 c6! or b6 cxb6 a6! one white pawn runs through. The black king is far too slow.',
            de: 'Nach b6 axb6 c6! oder b6 cxb6 a6! läuft ein weißer Bauer durch. Der schwarze König ist viel zu langsam.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'Now stop it. Find the only move that holds the draw.',
            de: 'Jetzt verhindere es. Finde den einzigen Zug, der das Remis hält.',
          },
          fen: '7k/ppp5/8/PPP5/8/8/8/7K b - - 0 1',
          line: ['b7b6'],
          best: true,
          hint: { en: 'Strike first in the middle of the three pawns.', de: 'Schlag zuerst selbst zu, in der Mitte der drei Bauern.' },
          done: {
            en: 'Exactly. ...b6 breaks the chain before White can use it. That’s prophylaxis in its purest form.',
            de: 'Genau. ...b6 bricht die Kette, bevor Weiß sie nutzen kann. Prophylaxe in ihrer reinsten Form.',
          },
        },
        {
          kind: 'quiz',
          text: {
            en: 'You’re clearly better and Black has no threats. What should you ask before your next move?',
            de: 'Du stehst klar besser und Schwarz hat keine Drohungen. Was fragst du dich vor deinem nächsten Zug?',
          },
          options: [
            { en: 'Which plan would Black start if he had a free move?', de: 'Welchen Plan würde Schwarz mit einem freien Zug beginnen?' },
            { en: 'How can I force matters right now?', de: 'Wie kann ich sofort alles erzwingen?' },
            { en: 'Which piece can I trade off?', de: 'Welche Figur kann ich abtauschen?' },
          ],
          answer: 0,
          why: {
            en: 'When nothing is burning, take away your opponent’s best idea. Slowly, the position strangles him.',
            de: 'Wenn nichts brennt, nimm dem Gegner seine beste Idee. Langsam erstickt er an seiner Stellung.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: find the quiet, defensive moves.', de: 'Übung: Finde die leisen Verteidigungszüge.' },
          themes: ['defensiveMove', 'quietMove'],
          min: 2000,
          max: 2600,
          count: 4,
        },
      ],
    },
    {
      id: 'u10-exchange-sac',
      title: { en: 'The exchange sacrifice', de: 'Das Qualitätsopfer' },
      icon: '♖',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'Giving a rook for a minor piece costs “the exchange”, about two pawns on paper. Strong players pay it gladly for squares, structure or a king hunt.',
            de: 'Einen Turm gegen eine Leichtfigur zu geben kostet „die Qualität“, auf dem Papier etwa zwei Bauern. Starke Spieler zahlen das gern für Felder, Struktur oder eine Königsjagd.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'The classic Sicilian shot: ...Rxc3. After bxc3 White’s king loses its pawn cover and e4 often falls too. Black gets lasting play for a small price.',
            de: 'Der klassische Sizilianer-Schlag: ...Txc3. Nach bxc3 verliert der weiße König seinen Bauernschutz, und oft fällt auch e4. Schwarz bekommt dauerhaftes Spiel für einen kleinen Preis.',
          },
          fen: '2r2rk1/pp1bppbp/3p1np1/q7/3BP1PP/1BN2P2/PPPQ4/1K1R3R b - - 0 15',
          arrows: ['c8c3'],
        },
        {
          kind: 'quiz',
          text: {
            en: 'After ...Rxc3 bxc3, what is Black’s compensation?',
            de: 'Was ist nach ...Txc3 bxc3 die Kompensation für Schwarz?',
          },
          fen: '5rk1/pp1bppbp/3p1np1/q7/3BP1PP/1BP2P2/P1PQ4/1K1R3R b - - 0 16',
          options: [
            { en: 'Broken pawns in front of White’s king, and targets like e4', de: 'Zerrissene Bauern vor dem weißen König und Ziele wie e4' },
            { en: 'A forced mate in three', de: 'Ein erzwungenes Matt in drei Zügen' },
            { en: 'None, it’s a simple blunder', de: 'Keine, das ist ein einfacher Fehler' },
          ],
          answer: 0,
          why: {
            en: 'Nothing is forced, but the damage stays for the rest of the game. That’s what a positional sacrifice buys.',
            de: 'Nichts ist erzwungen, aber der Schaden bleibt für den Rest der Partie. Genau das kauft ein positionelles Opfer.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Petrosian was the master of this. He often gave the exchange just to kill the opponent’s play, then won slowly with a monster knight on a strong square.',
            de: 'Petrosjan war der Meister darin. Oft gab er die Qualität nur, um das gegnerische Spiel zu ersticken, und gewann dann langsam mit einem Springer-Monster auf einem starken Feld.',
          },
        },
        {
          kind: 'quiz',
          text: {
            en: 'When is an exchange sacrifice usually worth it?',
            de: 'Wann lohnt sich ein Qualitätsopfer meistens?',
          },
          options: [
            { en: 'When the minor piece gets a strong post and the rooks lack open files', de: 'Wenn die Leichtfigur ein starkes Feld bekommt und die Türme keine offenen Linien haben' },
            { en: 'In open endgames with passed pawns on both wings', de: 'In offenen Endspielen mit Freibauern auf beiden Flügeln' },
            { en: 'Whenever you’re short of time', de: 'Immer, wenn die Bedenkzeit knapp wird' },
          ],
          answer: 0,
          why: {
            en: 'Rooks need open lines. In closed positions a well-placed knight or bishop can be worth just as much.',
            de: 'Türme brauchen offene Linien. In geschlossenen Stellungen ist ein gut postierter Springer oder Läufer oft genauso viel wert.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'Sometimes the exchange sacrifice is pure tactics. The f6 knight is the only guard of h7. Remove it.',
            de: 'Manchmal ist das Qualitätsopfer reine Taktik. Der Springer f6 ist der einzige Wächter von h7. Beseitige ihn.',
          },
          fen: 'r2q1rk1/pp3ppp/2p2n2/3p4/3P3Q/3B1R2/PPP3PP/R5K1 w - - 0 18',
          line: ['f3f6'],
          best: true,
          hint: { en: 'Queen and bishop both aim at h7.', de: 'Dame und Läufer zielen beide auf h7.' },
          done: {
            en: 'Rxf6! If ...gxf6 or ...Qxf6, Qxh7 is mate. Black must stay a piece down.',
            de: 'Txf6! Nach ...gxf6 oder ...Dxf6 setzt Dxh7 matt. Schwarz bleibt eine Figur weniger.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: sacrifices that pay off.', de: 'Übung: Opfer, die sich lohnen.' },
          themes: ['sacrifice'],
          min: 2000,
          max: 2600,
          count: 4,
        },
      ],
    },
    {
      id: 'u10-technique',
      title: { en: 'Endgame technique', de: 'Endspieltechnik' },
      icon: '♔',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'In many king endings it’s not about where your king stands but who has to move. Squares that answer each other are called corresponding squares.',
            de: 'In vielen Königsendspielen zählt nicht, wo dein König steht, sondern wer ziehen muss. Felder, die einander entsprechen, heißen korrespondierende Felder.',
          },
          fen: '8/8/4p3/3kP3/3P4/4K3/8/8 b - - 0 1',
          marks: ['d3', 'e3', 'd5'],
        },
        {
          kind: 'move',
          text: {
            en: 'The black king attacks d4. Guard it so that Black, not you, is the one who must give way.',
            de: 'Der schwarze König greift d4 an. Deck den Bauern so, dass Schwarz und nicht du weichen muss.',
          },
          fen: '8/8/4p3/3kP3/3P1K2/8/8/8 w - - 0 1',
          line: ['f4e3'],
          best: true,
          hint: { en: 'Which king move protects d4?', de: 'Welcher Königszug deckt d4?' },
          done: {
            en: 'Ke3! Now Black is in zugzwang: his king must leave d5, and yours walks in.',
            de: 'Ke3! Jetzt steht Schwarz im Zugzwang: Sein König muss d5 räumen, und deiner marschiert hinein.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'Triangulation: if your king can move around a triangle of three squares while the enemy king has only two, you hand over the move and win the zugzwang.',
            de: 'Dreiecksmanöver: Kann dein König ein Dreieck aus drei Feldern umrunden, während der gegnerische nur zwei hat, gibst du den Zug ab und gewinnst den Zugzwang.',
          },
          fen: '8/8/8/8/3K4/8/8/8 w - - 0 1',
          arrows: ['d4c4', 'c4c3', 'c3d4'],
        },
        {
          kind: 'move',
          text: {
            en: 'Now you defend. You must move, and only one square keeps the black king out of c5 and b5. Find it.',
            de: 'Jetzt verteidigst du. Du musst ziehen, und nur ein Feld hält den schwarzen König von c5 und b5 fern. Finde es.',
          },
          fen: '8/8/1k1p4/p2P4/P2K4/8/8/8 w - - 0 1',
          line: ['d4c4'],
          best: true,
          hint: { en: 'If the black king reaches c5, a4 falls.', de: 'Erreicht der schwarze König c5, fällt a4.' },
          done: {
            en: 'Kc4! From here you answer every black king move with the matching square. That’s corresponding squares in defence.',
            de: 'Kc4! Von hier beantwortest du jeden schwarzen Königszug mit dem passenden Feld. Korrespondierende Felder in der Verteidigung.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'The principle of two weaknesses: one weak pawn can usually be defended. Tie the defender to it, then open a second front. He can’t guard both.',
            de: 'Das Prinzip der zwei Schwächen: Einen schwachen Bauern kann man meist halten. Binde den Gegner an ihn und öffne dann eine zweite Front. Beides kann er nicht decken.',
          },
          fen: '8/5pk1/6p1/pr5p/R7/4P1P1/5PKP/8 w - - 0 40',
          marks: ['a5'],
          arrows: ['h2h4', 'g3g4'],
        },
        {
          kind: 'quiz',
          text: {
            en: 'Black’s rook defends the weak a-pawn perfectly. What’s your plan?',
            de: 'Der schwarze Turm verteidigt den schwachen a-Bauern perfekt. Was ist dein Plan?',
          },
          options: [
            { en: 'Create a second target on the kingside', de: 'Am Königsflügel ein zweites Ziel schaffen' },
            { en: 'Trade rooks at once', de: 'Sofort die Türme tauschen' },
            { en: 'Offer a draw by repetition', de: 'Remis durch Zugwiederholung anbieten' },
          ],
          answer: 0,
          why: {
            en: 'Stretch the defence. When both wings need help, something breaks. And don’t hurry: improve everything first.',
            de: 'Zieh die Verteidigung auseinander. Brauchen beide Flügel Hilfe, bricht etwas. Und keine Eile: Verbessere erst alles.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: zugzwang and king endings.', de: 'Übung: Zugzwang und Bauernendspiele.' },
          themes: ['zugzwang', 'pawnEndgame'],
          min: 2000,
          max: 2700,
          count: 4,
        },
      ],
    },
    {
      id: 'u10-opposite-bishops',
      title: { en: 'Opposite-coloured bishops', de: 'Ungleichfarbige Läufer' },
      icon: '♗',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'With only opposite bishops left, even two extra pawns may not win. The defender blockades on his bishop’s colour, where your bishop can’t chase him.',
            de: 'Mit nur ungleichfarbigen Läufern gewinnen oft nicht einmal zwei Mehrbauern. Der Verteidiger blockiert auf der Farbe seines Läufers, wo deiner ihn nicht vertreiben kann.',
          },
          fen: '8/2b5/5k2/5P2/4PK2/3B4/8/8 w - - 0 1',
          marks: ['e5', 'f6'],
        },
        {
          kind: 'quiz',
          text: {
            en: 'You defend a bishop ending with opposite bishops. Where do your pawns belong?',
            de: 'Du verteidigst ein Endspiel mit ungleichfarbigen Läufern. Wohin gehören deine Bauern?',
          },
          options: [
            { en: 'On your bishop’s colour, where it guards them', de: 'Auf die Farbe deines Läufers, wo er sie deckt' },
            { en: 'On the other colour, to free your bishop', de: 'Auf die andere Farbe, damit dein Läufer frei ist' },
            { en: 'It doesn’t matter', de: 'Das ist egal' },
          ],
          answer: 0,
          why: {
            en: 'The enemy bishop can never attack them there. Your fortress needs no extra work.',
            de: 'Dort kann der gegnerische Läufer sie nie angreifen. Deine Festung braucht keine Extraarbeit.',
          },
        },
        {
          kind: 'quiz',
          text: {
            en: 'You’re a pawn down in a rook and bishop ending, with opposite bishops. Black offers to trade rooks. Good for you?',
            de: 'Du hast im Endspiel mit Turm und Läufer einen Bauern weniger, die Läufer sind ungleichfarbig. Schwarz bietet den Turmtausch an. Gut für dich?',
          },
          options: [
            { en: 'Yes: the pure bishop ending is usually a draw', de: 'Ja: Das reine Läuferendspiel ist meist remis' },
            { en: 'No: fewer pieces always help the stronger side', de: 'Nein: Weniger Figuren helfen immer der stärkeren Seite' },
          ],
          answer: 0,
          why: {
            en: 'Trading into opposite bishops is a classic saving trick. The rooks gave the attacker his winning chances.',
            de: 'In ungleichfarbige Läufer abzutauschen ist ein klassischer Rettungstrick. Die Türme waren die Gewinnchancen des Angreifers.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'With queens or rooks on, it flips: the attacker’s bishop works on squares the defender’s bishop can never cover. It’s like attacking with an extra piece.',
            de: 'Mit Damen oder Türmen kehrt sich das um: Der Läufer des Angreifers wirkt auf Feldern, die der Läufer des Verteidigers nie decken kann. Als hätte man eine Figur mehr.',
          },
          fen: '5rk1/pp3p1p/1q2pBp1/3b4/8/8/PP1Q1PPP/3R2K1 w - - 0 1',
          marks: ['g7', 'h8'],
        },
        {
          kind: 'move',
          text: {
            en: 'Black’s bishop is on light squares. Your bishop and queen rule the dark ones. Strike!',
            de: 'Der schwarze Läufer steht auf hellen Feldern. Dein Läufer und deine Dame beherrschen die dunklen. Schlag zu!',
          },
          fen: '5rk1/pp3p1p/1q2pBp1/3b4/8/8/PP1Q1PPP/3R2K1 w - - 0 1',
          line: ['d2h6'],
          best: true,
          hint: { en: 'Look at g7.', de: 'Schau auf g7.' },
          done: {
            en: 'Qh6! Qg7 mate follows, and Black’s bishop can’t help on the dark squares.',
            de: 'Dh6! Dg7 matt folgt, und der schwarze Läufer kann auf den dunklen Feldern nicht helfen.',
          },
        },
        {
          kind: 'quiz',
          text: {
            en: 'Queens are still on and the bishops are opposite. Who usually profits?',
            de: 'Die Damen sind noch auf dem Brett, die Läufer ungleichfarbig. Wer profitiert meistens?',
          },
          options: [
            { en: 'The side with the initiative', de: 'Die Seite mit der Initiative' },
            { en: 'The side with more pawns', de: 'Die Seite mit mehr Bauern' },
            { en: 'Neither, it’s always a draw', de: 'Keiner, das ist immer remis' },
          ],
          answer: 0,
          why: {
            en: 'In the middlegame, opposite bishops favour the attacker. Only in the endgame do they become the defender’s friend.',
            de: 'Im Mittelspiel helfen ungleichfarbige Läufer dem Angreifer. Erst im Endspiel werden sie zum Freund des Verteidigers.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: bishop endings.', de: 'Übung: Läuferendspiele.' },
          themes: ['bishopEndgame'],
          min: 2000,
          max: 2700,
          count: 4,
        },
      ],
    },
    {
      id: 'u10-opposite-castling',
      title: { en: 'Opposite-side castling', de: 'Verschiedenseitige Rochaden' },
      icon: '♕',
      steps: [
        {
          kind: 'learn',
          text: {
            en: 'When the kings castle on opposite sides, it’s a race. You can throw your pawns at his king without weakening your own.',
            de: 'Rochieren die Könige auf verschiedene Seiten, ist es ein Wettlauf. Du kannst deine Bauern gegen seinen König werfen, ohne deinen eigenen zu schwächen.',
          },
          fen: '2r2rk1/pp1bppbp/3p1np1/q7/3BP1PP/1BN2P2/PPPQ4/1K1R3R w - - 0 15',
          arrows: ['h4h5', 'g4g5'],
        },
        {
          kind: 'quiz',
          text: {
            en: 'In such a race, what matters most?',
            de: 'Was zählt in so einem Wettlauf am meisten?',
          },
          options: [
            { en: 'Speed: opening lines at his king first', de: 'Tempo: zuerst die Linien zu seinem König öffnen' },
            { en: 'Winning a pawn on the other wing', de: 'Einen Bauern am anderen Flügel gewinnen' },
            { en: 'Keeping the bishop pair', de: 'Das Läuferpaar behalten' },
          ],
          answer: 0,
          why: {
            en: 'A pawn or even a piece means little if you’re mated a move earlier. Count tempi, not material.',
            de: 'Ein Bauer oder sogar eine Figur zählt wenig, wenn du einen Zug früher matt bist. Zähl Tempi, nicht Material.',
          },
        },
        {
          kind: 'learn',
          text: {
            en: 'A pawn storm needs a target. Hooks like ...g6 or ...h6 let your pawns open a file by force. Without a hook, a pawn sacrifice often does the job.',
            de: 'Ein Bauernsturm braucht ein Ziel. Haken wie ...g6 oder ...h6 erlauben deinen Bauern, gewaltsam eine Linie zu öffnen. Ohne Haken hilft oft ein Bauernopfer.',
          },
          fen: '2r2rk1/pp1bppbp/3p1np1/q6P/3BP1P1/1BN2P2/PPPQ4/1K1R3R b - - 0 15',
          arrows: ['h5g6', 'h1h7'],
          marks: ['g6'],
        },
        {
          kind: 'quiz',
          text: {
            en: 'Your opponent attacks on the other wing. How should you defend?',
            de: 'Dein Gegner greift am anderen Flügel an. Wie verteidigst du dich am besten?',
          },
          options: [
            { en: 'Mostly by attacking faster myself', de: 'Vor allem, indem ich selbst schneller angreife' },
            { en: 'By moving pawns in front of my king', de: 'Indem ich Bauern vor meinem König ziehe' },
            { en: 'By bringing every piece back', de: 'Indem ich alle Figuren zurückhole' },
          ],
          answer: 0,
          why: {
            en: 'Pawn moves near your own king create hooks for him. Usually the best defence is your own attack, plus one key trade.',
            de: 'Bauernzüge vor dem eigenen König schaffen ihm Haken. Meist ist der eigene Angriff die beste Verteidigung, dazu ein wichtiger Abtausch.',
          },
        },
        {
          kind: 'move',
          text: {
            en: 'The h-file is open and f6 locks g7. Your queen is attacked and Black’s pieces swarm your king. Finish first!',
            de: 'Die h-Linie ist offen, und f6 sperrt g7. Deine Dame ist angegriffen, und die schwarzen Figuren umzingeln deinen König. Sei schneller!',
          },
          fen: '2r2rk1/5p2/p2p1Pp1/qp6/2n1P1P1/8/PPPQ4/1K1R3R w - - 0 22',
          line: ['h1h8'],
          also: { 0: ['d2h6', 'd2h2'] },
          best: true,
          hint: { en: 'Your queen wants to reach the h-file with check.', de: 'Deine Dame will mit Schach auf die h-Linie.' },
          done: {
            en: 'The cleanest is Rh8+! Kxh8 Qh6+ Kg8 Qg7 mate. In a race, forcing moves beat any slow plan.',
            de: 'Am klarsten ist Th8+! Kxh8 Dh6+ Kg8 Dg7 matt. Im Wettlauf schlagen forcierende Züge jeden langsamen Plan.',
          },
        },
        {
          kind: 'puzzles',
          text: { en: 'Practice: attacks on the king.', de: 'Übung: Angriffe auf den König.' },
          themes: ['kingsideAttack', 'queensideAttack'],
          min: 2000,
          max: 2700,
          count: 4,
        },
      ],
    },
    {
      id: 'u10-test',
      title: { en: 'Final exam', de: 'Abschlussprüfung' },
      icon: '★',
      test: { pass: 11 },
      steps: [
        {
          kind: 'quiz',
          text: {
            en: 'What is the heart of prophylactic thinking?',
            de: 'Was ist der Kern prophylaktischen Denkens?',
          },
          options: [
            { en: 'Asking what the opponent wants, and stopping it first', de: 'Fragen, was der Gegner will, und es zuerst verhindern' },
            { en: 'Always playing safe, passive moves', de: 'Immer sichere, passive Züge spielen' },
            { en: 'Trading pieces whenever possible', de: 'Wann immer möglich Figuren tauschen' },
          ],
          answer: 0,
        },
        {
          kind: 'move',
          text: {
            en: 'White to move, and the same race. Stop Black’s breakthrough.',
            de: 'Weiß am Zug, derselbe Wettlauf. Verhindere den schwarzen Durchbruch.',
          },
          fen: '7k/8/8/8/ppp5/8/PPP5/7K w - - 0 1',
          line: ['b2b3'],
          best: true,
        },
        {
          kind: 'move',
          text: {
            en: 'White guards d4, but it’s your move. Hand the move back to Black.',
            de: 'Weiß deckt d4, aber du bist am Zug. Gib den Zug an Schwarz zurück.',
          },
          fen: '8/8/4p3/3kP3/3P4/4K3/8/8 w - - 0 1',
          line: ['e3d3'],
          best: true,
        },
        {
          kind: 'quiz',
          text: {
            en: 'Which king can win a zugzwang by triangulation?',
            de: 'Welcher König kann einen Zugzwang durch ein Dreiecksmanöver gewinnen?',
          },
          options: [
            { en: 'One with three squares to circle, against a king with only two', de: 'Einer mit drei Feldern zum Kreisen, gegen einen König mit nur zwei' },
            { en: 'Any king that is closer to the centre', de: 'Jeder König, der näher am Zentrum steht' },
            { en: 'Only a king with a passed pawn', de: 'Nur ein König mit Freibauer' },
          ],
          answer: 0,
        },
        {
          kind: 'move',
          text: {
            en: 'Black to move. Use the exchange to rip open White’s king.',
            de: 'Schwarz am Zug. Nutze die Qualität, um den weißen König aufzureißen.',
          },
          fen: 'r5k1/ppp3pp/3b1r2/3p3q/3P4/2P2N2/PP3PPP/R2Q1RK1 b - - 0 18',
          line: ['f6f3'],
          best: true,
        },
        {
          kind: 'quiz',
          text: {
            en: 'Two pawns up with opposite bishops, and the pawns are blockaded. Most likely result?',
            de: 'Zwei Bauern mehr mit ungleichfarbigen Läufern, und die Bauern sind blockiert. Wahrscheinlichstes Ergebnis?',
          },
          fen: '8/2b5/5k2/5P2/4PK2/3B4/8/8 w - - 0 1',
          options: [
            { en: 'A draw', de: 'Remis' },
            { en: 'An easy win', de: 'Ein leichter Sieg' },
            { en: 'A loss', de: 'Eine Niederlage' },
          ],
          answer: 0,
        },
        {
          kind: 'move',
          text: {
            en: 'Opposite bishops, queens on. Find the killer.',
            de: 'Ungleichfarbige Läufer, die Damen noch drauf. Finde den Todesstoß.',
          },
          fen: '2r3k1/1p3p1p/p3pBp1/1q1b4/8/1P6/P2Q1PPP/4R1K1 w - - 0 25',
          line: ['d2h6'],
          best: true,
        },
        {
          kind: 'quiz',
          text: {
            en: 'Opposite-side castling. Your opponent’s pawns are rolling. Your best answer is usually…',
            de: 'Verschiedenseitige Rochaden. Die gegnerischen Bauern rollen. Deine beste Antwort ist meistens …',
          },
          options: [
            { en: '…a faster attack of your own', de: '… ein eigener, schnellerer Angriff' },
            { en: '…pushing the pawns in front of your king', de: '… die Bauern vor deinem König vorzuschieben' },
            { en: '…offering a draw', de: '… ein Remisangebot' },
          ],
          answer: 0,
        },
        {
          kind: 'quiz',
          text: {
            en: 'Your opponent has one weak pawn he can hold forever. What does the principle of two weaknesses tell you?',
            de: 'Dein Gegner hat einen schwachen Bauern, den er ewig halten kann. Was sagt dir das Prinzip der zwei Schwächen?',
          },
          options: [
            { en: 'Open a second front, so his defence is stretched', de: 'Eine zweite Front öffnen, damit seine Verteidigung reißt' },
            { en: 'Attack the weak pawn with everything', de: 'Den schwachen Bauern mit allem angreifen' },
            { en: 'Accept the draw', de: 'Das Remis annehmen' },
          ],
          answer: 0,
        },
        {
          kind: 'puzzles',
          text: { en: 'The final test: master-level puzzles.', de: 'Die letzte Prüfung: Puzzles auf Meisterniveau.' },
          themes: ['master', 'masterVsMaster', 'crushing'],
          min: 2300,
          max: 2900,
          count: 5,
        },
      ],
    },
  ],
};

export default unit;
