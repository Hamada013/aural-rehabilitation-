/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.566,sec:21.21,tile:["clap","pony","carrot"],lines:[
 {say:"سامي عالمهر تك تك تك!",who:["rami"],cards:["clap:hop","pony","pony:gallop"],
  sung:[[0,0.43,0.95,0,0,0.68,0.92],[1,0.95,1.42,0,0,1,1.17,1.35],[2,2.85,3.43,0,1,2.93],[2,3.42,4,0,1,3.5],[2,3.99,4.57,0,1,4.07]]},
 {say:"المهر جوعان بدو جزرة!",who:["rami"],cards:["pony","hungry","carrot:hop"],
  sung:[[0,5.12,5.59,0,0,5.14,5.36,5.48],[1,5.59,6.08,0,0,5.8],[2,7.3,7.65,0,1,7.41,7.59],[2,7.65,8.02,0,1,7.72,7.92]]},
 {say:"المهر عم يركض تك تك تك!",who:["rami"],cards:["pony","run:run","pony:gallop"],
  sung:[[0,9.47,9.87,0,0,9.49,9.67,9.84],[1,9.87,10.02,0,0,9.92],[1,10.02,10.45,0,0,10.1,10.28],[2,11.89,12.47,0,1,11.99],[2,12.45,13.03,0,1,12.56],[2,13.02,13.6,0,1,13.12]]},
 {say:"باي باي يا مهر بكرا منرجع!",who:["rami"],cards:["wave:tilt","pony","sunrise:grow"],
  sung:[[0,14.08,14.4,0,0,14.21],[0,14.4,14.85,0,0,14.47,14.76],[1,14.85,15.29,0,0,14.92,15.11],[2,16.34,16.74,0,1,16.47,16.67],[2,16.74,17.18,0,1,16.85,17.02]]}]};
