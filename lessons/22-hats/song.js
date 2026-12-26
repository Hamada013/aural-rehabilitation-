/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.5357,sec:20.24,tile:["hat","boots","rain-boots"],lines:[
 {say:"عراسي طاقية حلوة عليي!",who:["fola"],cards:["boy-face","hat:hop","boy-face+hat:wear"],
  sung:[[0,0.59,1.08,0,0,0.62,0.81,1.01],[1,1.08,1.56,0,0,1.15,1.26,1.47],[2,2.72,3.22,0,1,2.79,3.01],[2,3.22,3.59,0,1,3.27]]},
 {say:"برجلي بوط طق طق طق!",who:["fola"],cards:["foot","boots:hop","boots:stomp"],
  sung:[[0,4.84,5.34,0,0,4.91,5.01,5.26],[1,5.34,5.74,0,0,5.5],[2,7.01,7.18,0,1,7.1],[2,7.55,7.72,0,1,7.63],[2,8.09,8.26,0,1,8.17]]},
 {say:"لبست الجزمة طش طش طش!",who:["fola"],cards:["rain-boots:hop","puddle:bounce"],
  sung:[[0,8.98,9.52,0,0,9.03,9.19,9.47],[0,9.52,10.1,0,0,9.71,9.98],[1,11.27,11.66,0,1,11.38],[1,11.81,12.2,0,1,11.92],[1,12.35,12.73,0,1,12.46]]},
 {say:"فردة وفردة صاروا جوز!",who:["fola"],cards:["shoe-clean","shoe-clean","shoe-clean+shoe-clean:pair"],
  sung:[[0,13.19,13.69,0,0,13.27,13.49],[1,13.69,14.13,0,0,13.76,14],[2,15.49,15.83,0,1,15.62],[2,15.83,16.18,0,1,15.91]]}]};
