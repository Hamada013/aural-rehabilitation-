/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6,sec:22.3,tile:["pot","oven","bread"],lines:[
 {say:"بالطنجرة منحرك حرك حرك حرك!",who:["gero"],cards:["pot","cook","spoon:stir"],
  sung:[[0,0.37,1.05,0,0,0.41,0.64,0.9],[1,1.05,1.78,0,0,1.11,1.26,1.52,1.7],[2,2.98,3.38,0,1,3.07],[2,3.57,3.97,0,1,3.67],[2,4.17,4.58,0,1,4.27]]},
 {say:"بالسكينة ماما بتقطع تك تك تك!",who:["rami"],cards:["knife","mum","cutting:chop"],
  sung:[[0,5.37,6.15,0,0,5.43,5.63,5.87,6.04],[1,6.54,6.82,0,0,6.6,6.75],[2,6.82,7.34,0,0,6.87,7.02,7.22],[2,7.78,8.04,0,1,7.87],[2,8.38,8.64,0,1,8.47],[2,8.98,9.24,0,1,9.07]]},
 {say:"بالفرن منخبز سخن سخن سخن!",who:["cloe"],cards:["oven","bake","bread:steam"],
  sung:[[0,9.95,10.48,0,0,9.98,10.21,10.4],[1,10.48,11.08,0,0,10.66,10.81],[2,12.51,12.86,0,1,12.67],[2,13.11,13.46,0,1,13.27],[2,13.71,14.05,0,1,13.87]]},
 {say:"الأكل صار جاهز صحتين!",who:["fola"],cards:["dinner:hop","family-eat:hop"],
  sung:[[0,14.83,15.86,0,0,14.89,15.01,15.18,15.59,15.79],[0,15.86,16.49,0,0,15.94,16.23],[1,17.33,17.84,0,1,17.41,17.63]]}]};
