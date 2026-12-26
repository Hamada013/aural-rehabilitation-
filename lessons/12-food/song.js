/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6,sec:22.3,tile:["apple","banana","icecream"],lines:[
 {say:"بحب التفاح نم نم نم!",who:["cloe"],cards:["love:beat","apple","eat:nom"],
  sung:[[0,0.59,0.95,0,0,0.7,0.84],[1,0.95,1.56,0,0,1.02,1.24],[2,2.96,3.32,0,1,3.07],[2,3.56,3.92,0,1,3.67],[2,4.13,4.49,0,1,4.27]]},
 {say:"بحب الموز نم نم نم!",who:["rami"],cards:["love:beat","banana","eat:nom"],
  sung:[[0,5.33,5.83,0,0,5.44,5.71],[1,5.83,6.31,0,0,5.94],[2,7.68,8.1,0,1,7.87],[2,8.29,8.7,0,1,8.47],[2,8.88,9.29,0,1,9.07]]},
 {say:"ما بحب البصل لا لا لا!",who:["fola"],cards:["dislike:shake","onion","no:shake"],
  sung:[[0,10.07,10.76,0,0,10.29,10.45,10.65],[1,10.76,11.12,0,0,10.81,10.98],[2,12.6,12.77,0,1,12.67],[2,13.2,13.37,0,1,13.27],[2,13.8,13.97,0,1,13.87]]},
 {say:"بحب الآيس كريم بارد بارد بارد!",who:["gero"],cards:["love:beat","icecream","cold:shiver"],
  sung:[[0,14.99,15.3,0,0,15.1,15.26],[1,15.3,15.94,0,0,15.4,15.6,15.74],[2,17.3,17.71,0,1,17.47],[2,17.91,18.32,0,1,18.07],[2,18.51,18.92,0,1,18.67]]}]};
