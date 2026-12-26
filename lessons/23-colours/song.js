/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6818,sec:24.92,tile:["red","yellow","green"],lines:[
 {say:"أحمر أحمر متل التفاحة!",who:["fola"],cards:["red","apple:hop"],
  sung:[[0,0.59,1.24,0,0,0.61,0.98],[0,1.24,1.83,0,0,1.29,1.66,1.76],[1,3.32,3.74,0,1,3.37,3.53,3.61],[1,3.74,4.43,0,1,3.8,4.15,4.25]]},
 {say:"أصفر أصفر متل الموزة!",who:["rami"],cards:["yellow","banana:hop"],
  sung:[[0,6.05,6.46,0,0,6.06,6.33,6.42],[0,6.46,6.96,0,0,6.51,6.63,6.76],[1,8.73,9.07,0,1,8.8,8.98],[1,9.07,9.45,0,1,9.14,9.35]]},
 {say:"أخضر أخضر متل الشجرة!",who:["cloe"],cards:["green","tree:hop"],
  sung:[[0,11.4,12.17,0,0,11.42,11.52,11.62,11.85,12.05],[0,12.17,12.69,0,0,12.21,12.54],[1,14.23,14.62,0,1,14.33,14.57],[1,14.62,15.14,0,1,14.78,14.95,15.03]]},
 {say:"أزرق أزرق متل السما!",who:["gero"],cards:["blue","sky:hop"],
  sung:[[0,16.91,17.44,0,0,16.91,16.98,17.18,17.36],[0,17.44,17.85,0,0,17.54,17.65],[1,19.64,19.98,0,1,19.69,19.88],[1,19.98,20.26,0,1,20.06,20.16]]}]};
