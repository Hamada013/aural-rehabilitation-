/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.5769,sec:21.56,tile:["apple","banana","carrot"],lines:[
 {say:"بالسلة تفاحة حمرا حمرا حمرا!",who:["fola"],cards:["basket-empty","apple","red"],
  sung:[[0,0.27,0.94,0,0,0.37,0.6,0.79],[1,0.94,1.53,0,0,1.01,1.21,1.41],[2,2.86,3.26,0,1,2.98],[2,3.44,3.84,0,1,3.56],[2,4.02,4.42,0,1,4.13]]},
 {say:"بالسلة موزة صفرا صفرا صفرا!",who:["rami"],cards:["basket-empty+apple:carry","banana","yellow"],
  sung:[[0,5,5.47,0,0,5.02,5.22,5.4],[1,5.47,5.91,0,0,5.6,5.79],[2,7.43,7.83,0,1,7.59],[2,8.02,8.41,0,1,8.17],[2,8.59,8.99,0,1,8.75]]},
 {say:"بالسلة خيارة خضرا خضرا خضرا!",who:["cloe"],cards:["basket-empty+apple+banana:carry","cucumber","green"],
  sung:[[0,9.58,10.14,0,0,9.66,9.84,10.03],[1,10.14,10.53,0,0,10.21,10.32,10.41],[2,12.02,12.42,0,1,12.21],[2,12.6,12.99,0,1,12.79],[2,13.17,13.57,0,1,13.36]]},
 {say:"بالسلة جزرة قرط قرط قرط!",who:["cloe"],cards:["basket-empty+apple+banana+cucumber:carry","carrot","rabbit:nom"],
  sung:[[0,14.4,14.97,0,0,14.46,14.69,14.86],[1,14.97,15.38,0,0,15.04,15.17,15.25],[2,16.67,17.04,0,1,16.82],[2,17.25,17.61,0,1,17.4],[2,17.83,18.2,0,1,17.98]]}]};
