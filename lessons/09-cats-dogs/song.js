/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.625,sec:23.1,tile:["cat","box-open","dog"],lines:[
 {say:"وين القطة؟ وين القطة؟ تحت الطاولة!",who:["cloe","rami"],cards:["where:tilt","cat","under","table"],
  sung:[[0,0.59,0.8,0,0,0.71],[1,0.8,1.4,0,0,0.91,1.02,1.25],[0,1.78,2.21,0,0,1.9,2.05],[1,2.21,2.66,0,0,2.24,2.5],[2,2.77,3.07,1,1,2.85,2.99],[3,3.07,3.5,1,1,3.16,3.36]]},
 {say:"وين الكلب؟ وين الكلب؟ ورا الباب!",who:["cloe","rami"],cards:["where:tilt","dog","behind","door-open"],
  sung:[[0,5.49,5.87,0,0,5.52,5.66,5.77],[1,5.87,6.19,0,0,5.99,6.08],[0,6.84,7.22,0,0,6.9,6.99,7.08],[1,7.22,7.66,0,0,7.35],[2,7.77,8.06,1,1,7.88],[3,8.06,8.37,1,1,8.16]]},
 {say:"وين القطة؟ وين القطة؟ جوا الصندوق!",who:["cloe","rami"],cards:["where:tilt","cat","inside","box-open"],
  sung:[[0,10.59,10.91,0,0,10.73,10.86],[1,10.91,11.38,0,0,10.96,11.24],[0,11.78,12.19,0,0,11.94,12.07],[1,12.19,12.65,0,0,12.24,12.5],[2,13.01,13.36,1,1,13.11,13.27],[3,13.36,13.78,1,1,13.45,13.57,13.75]]},
 {say:"القطة والكلب صاروا رفقات!",who:["cloe"],cards:["cat","dog","friends:hop"],
  sung:[[0,15.75,16.18,0,0,15.77,15.93,16.12],[1,16.18,16.67,0,0,16.23,16.44],[2,17.91,18.43,0,0,18.13,18.34,18.43],[2,18.43,19.68,0,0,18.43,18.55,18.63,19.36,19.48]]}]};
