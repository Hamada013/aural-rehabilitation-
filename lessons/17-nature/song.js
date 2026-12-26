/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6122,sec:22.69,tile:["tree","flower","river-view"],lines:[
 {say:"شفنا شجرة كبيرة كبيرة كبيرة!",who:["gero"],cards:["eye:look","tree","tree:grow"],
  sung:[[0,0.57,0.9,0,0,0.63,0.84],[1,0.9,1.63,0,0,1,1.14,1.23,1.57],[2,3.03,3.52,0,1,3.12],[2,3.64,4.13,0,1,3.73],[2,4.25,4.74,0,1,4.34]]},
 {say:"شمينا وردة ريحتها حلوة!",who:["gero"],cards:["nose:sniff","flower","smell:sniff"],
  sung:[[0,5.47,5.9,0,0,5.52,5.74,5.84],[1,5.9,6.23,0,0,5.96,6.12],[2,8.1,8.86,0,1,8.19,8.38,8.64,8.75],[2,8.86,9.2,0,1,9.08]]},
 {say:"سمعنا النهر شوووش شوووش!",who:["gero"],cards:["ear:tilt","river-view","river-view:say"],
  sung:[[0,10.23,10.65,0,0,10.42,10.57],[1,10.65,10.96,0,0,10.72],[2,12.83,13.89,0,1,12.92,13,13.18,13.26,13.46,13.63,13.75],[2,13.89,14.37,0,1,13.92,14.09,14.28]]},
 {say:"لمسنا حجرة قاسية قاسية قاسية!",who:["gero"],cards:["hand:hop","stone","stone:hard"],
  sung:[[0,15.2,15.66,0,0,15.31,15.39,15.6],[1,15.66,16.26,0,0,15.73,15.86,15.93],[2,17.72,18.33,0,1,17.81],[2,18.34,18.94,0,1,18.43],[2,18.95,19.55,0,1,19.04]]}]};
