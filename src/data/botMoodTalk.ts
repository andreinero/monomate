/**
 * What every bot says when the game turns against it, or when you blunder.
 * - nervous: you are clearly better.
 * - doomed: you are winning easily or have a mate. The bot knows it should resign but won't.
 * - gloat: your last move threw away a lot (a hanging piece, a missed mate).
 * - rage: you were crushing the bot and then blundered: its laser-eyes moment (Meme moments).
 *   Plain swear words only; Pip is a child, so she never swears.
 * - haunt: the horror ending after you checkmate it (Meme moments).
 * Original lines, written for MonoMate. Each one is recorded in the bot's voice
 * (keys `<bot>-talk.<kind>-<i>`), so keep them plain, speakable sentences.
 * German versions live in src/i18n/de/voice.json under the same keys.
 */
export type MoodTalk = { nervous: string[]; doomed: string[]; gloat: string[]; rage: string[]; haunt: string[] };

export const BOT_MOOD_TALK: Record<string, MoodTalk> = {
  biscuit: {
    nervous: [
      'Hm. Something has changed. I can feel it in my whiskers.',
      'You are doing well. I am not sure I like it.',
      'I will have to stop thinking about life and start thinking about chess.',
      'Interesting. Usually it is me doing this to others.',
    ],
    doomed: [
      'I should resign. But cats do not give up. We only lose interest.',
      'My king is cornered. Now I know how the mouse feels.',
      'It is lost. And yet, I am still here. So are you.',
      'A cat always lands on its feet. Usually.',
      'I will not resign. I will simply stare at you until you make a mistake.',
    ],
    gloat: [
      'A mistake. I saw it from across the room.',
      'Thank you. I was only waiting.',
      'You looked away for one moment. That is all a cat needs.',
      'And now the mouse walks into the open.',
    ],
    rage: [
      'Fuck you.',
      'Fuck you. Politely.',
    ],
    haunt: [
      'I will be watching you. From under the bed.',
    ],
  },
  pip: {
    nervous: [
      'Uh oh. I think I am in trouble.',
      'Wait, wait, wait. Where did all my pieces go?',
      'Okay. Do not panic, Pip. Do not panic.',
      'Hmm. This is getting a little bit scary.',
    ],
    doomed: [
      'I should probably give up. But I really, really do not want to!',
      'Is it okay if I just keep going? I like playing.',
      'My king is hiding. Please do not find him.',
      'This is fine. Everything is totally fine.',
      'I am not giving up! Grandma says never give up!',
    ],
    gloat: [
      'Ooh! Did you just give me that?',
      'Yay! I get a present!',
      'Wait, really? Thank you!',
      'Hehe. I saw that one!',
    ],
    rage: [
      'Pew pew pew! Hehe!',
      'Laser eyes! I did not know I could do that!',
    ],
    haunt: [
      'Hehe. Let us play again. Forever.',
    ],
  },
  rosa: {
    nervous: [
      'Oh dear. Oh dear, oh dear.',
      'My goodness, you are playing rather well today.',
      'I think I need my reading glasses for this one.',
      'Hmm. This is not going the way I planned, dear.',
    ],
    doomed: [
      'I really ought to resign. But where is the fun in that?',
      'I have survived worse. I have survived three winters in that garden.',
      'Go on then, dear. Finish it. If you can.',
      'My poor king. He only wanted a quiet afternoon.',
      'I am not giving up yet. I am far too stubborn for that.',
    ],
    gloat: [
      'Oh! Thank you, dear. How generous.',
      'Ooh, I will take that, if you do not mind.',
      'Careful, dear. Grandmas notice everything.',
      'Well, well. That was a little gift for me.',
    ],
    rage: [
      'Fuck you, dear.',
      'Oh, fuck you, sweetheart.',
    ],
    haunt: [
      'Come back soon, dear. I will be waiting. Always.',
    ],
  },
  theo: {
    nervous: [
      'Okay. That trick did not work. I have others.',
      'Hm. You are sharper than you look.',
      'Right. Time for plan B. Or plan C.',
      'Do not get comfortable. I am still here.',
    ],
    doomed: [
      'I should resign. I will not. That is my last trick.',
      'Fine, you are winning. For now.',
      'One more trick. Just one more. Any second now.',
      'My king has seen better days. Much better days.',
      'Keep going. Let us see if you can actually finish it.',
    ],
    gloat: [
      'Ha! And there it is.',
      'Oh, you did not see that coming, did you?',
      'Thank you very much. I will be taking that.',
      'The fox is back in the game.',
    ],
    rage: [
      'Fuck you! Gotcha!',
      'Fuck you very much.',
    ],
    haunt: [
      'Nice win. Now look behind you.',
    ],
  },
  juno: {
    nervous: [
      'Hm. My plan is falling apart.',
      'I did not prepare for this position.',
      'Stay calm. Think it through.',
      'You have found a good idea. I am a little worried.',
    ],
    doomed: [
      'I should resign. Something in me refuses.',
      'This is lost. I will play it out anyway.',
      'Even a lost position deserves the right moves.',
      'My king is running out of squares.',
      'Not yet. Win it on the board.',
    ],
    gloat: [
      'A small slip. I noticed.',
      'Thank you. The balance has shifted.',
      'Patience. And there it is.',
      'That was not part of your plan, was it?',
    ],
    rage: [
      'Fuck you.',
      'Fuck you. Very patiently.',
    ],
    haunt: [
      'I do not sleep. I study. Now I will study you.',
    ],
  },
  marcus: {
    nervous: [
      'Hold on. Who is attacking whom here?',
      'Okay. I do not like this at all.',
      'You have real pressure going. I need to defend.',
      'Three years club champion, and look at me now.',
    ],
    doomed: [
      'Resign? Me? Never. Not today.',
      'I am lost, and I know it. I am playing on anyway.',
      'Come on then. Finish me off. Show me the mate.',
      'My king is out in the open. Not my best idea.',
      'A champion goes down fighting.',
    ],
    gloat: [
      'There it is! I am back in the game!',
      'Ha! That is a mistake, my friend.',
      'Now the attack begins.',
      'You just handed me the initiative. Thank you.',
    ],
    rage: [
      'Fuck you!',
      'Fuck you! Here comes the attack!',
    ],
    haunt: [
      'This is not over. I will remember this.',
    ],
  },
  ingrid: {
    nervous: [
      'This is not precise. Not precise at all.',
      'I miscalculated something. Annoying.',
      'Your position is better. I admit it.',
      'Now I must find the only moves.',
    ],
    doomed: [
      'Any sensible player would resign now. I will not.',
      'The position is lost. The game is not over.',
      'Prove it. Convert the win.',
      'Many players fail to win a won position. Let us see.',
      'My king is cold. Colder than usual.',
    ],
    gloat: [
      'An inaccuracy. I will punish it.',
      'That pawn mattered. Now it is mine.',
      'A mistake. Thank you.',
      'Precision always finds the mistakes.',
    ],
    rage: [
      'Fuck you. Precisely.',
      'Fuck you.',
    ],
    haunt: [
      'I will remember every move you made. Every single one.',
    ],
  },
  kenji: {
    nervous: [
      'Wait. Something is wrong with my calculation.',
      'You found a combination. I am impressed. And worried.',
      'Too many threats. Let me think.',
      'The fireworks are going off on my side of the board.',
    ],
    doomed: [
      'I should resign. But I can still see a trick or two.',
      'Lost? Maybe. But one slip from you and it is over.',
      'Mate is coming. I can see it as well as you can.',
      'My king is running out of places to hide.',
      'Not resigning. Give me one chance.',
    ],
    gloat: [
      'Boom. There it is.',
      'You missed a tactic. I did not.',
      'Thank you. The combination is mine now.',
      'And the fireworks begin.',
    ],
    rage: [
      'Fuck you! Boom!',
      'Fuck you! Fireworks!',
    ],
    haunt: [
      'You saw the combination. But did you see me?',
    ],
  },
  vex: {
    nervous: [
      'Hm. You are better than I expected.',
      'I do not lose positions like this. Usually.',
      'Interesting. I am under pressure.',
      'Fine. You have my attention.',
    ],
    doomed: [
      'I do not resign. Make me.',
      'Lost. So what. Finish it.',
      'You have to see the win first. Can you?',
      'Every hunter misses sometimes. Not twice.',
      'Go on. I can see your hand shaking.',
    ],
    gloat: [
      'There it is. I knew you would slip.',
      'One mistake. That is all I need.',
      'Thank you. Now the hunt is mine.',
      'And now you are the prey.',
    ],
    rage: [
      'Fuck you. Now the hunt is mine.',
      'Fuck you.',
    ],
    haunt: [
      'The hunter never forgets its prey.',
    ],
  },
  titan: {
    nervous: [
      'WARNING. EVALUATION DROPPING.',
      'RECALCULATING. RECALCULATING.',
      'THIS WAS NOT IN THE PREDICTION.',
      'ALERT. THE HUMAN IS PLAYING WELL.',
    ],
    doomed: [
      'RESIGN BUTTON NOT FOUND.',
      'CHANCE OF VICTORY: LOW. CONTINUING ANYWAY.',
      'ERROR. KING SAFETY CRITICAL.',
      'THE SYSTEM REFUSES TO GIVE UP.',
      'PLEASE STOP. I MEAN, YOUR MOVE.',
    ],
    gloat: [
      'MISTAKE DETECTED. EXPLOITING.',
      'THANK YOU FOR THE MATERIAL, HUMAN.',
      'EVALUATION RESTORED. VICTORY CHANCE RISING.',
      'THE ERROR IS IN THE HUMAN. NOT IN ME.',
    ],
    rage: [
      'FUCK YOU, HUMAN.',
      'LASERS ENGAGED. FUCK YOU.',
    ],
    haunt: [
      'SYSTEM REBOOTING. I WILL BE BACK.',
    ],
  },
};
