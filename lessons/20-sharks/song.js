/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6122,sec:32.49,tile:["shark","whale","sea"],lines:[
 {say:"أنا القرش سناني كبار هم هم هم!",who:["gero"],cards:["shark:hop","teeth:nom","shark:bite"],
  sung:[[0,0.59,0.86,0,0,0.62,0.72],[0,0.86,1.24,0,0,0.92,1.08],[1,2.53,3.1,0,0,2.56,2.82,3.05],[1,3.1,3.51,0,0,3.21],[2,4.2,4.62,0,1,4.34],[2,4.81,5.23,0,1,4.96],[2,5.42,5.84,0,1,5.57]]},
 {say:"أنا الحوت كبير كبير كبير!",who:["rami"],cards:["whale:hop","whale:grow"],
  sung:[[0,7.92,8.13,0,0,7.97,8.07],[0,8.13,8.6,0,0,8.18,8.28,8.54],[1,11.62,12.11,0,1,11.69],[1,12.23,12.72,0,1,12.3],[1,12.85,13.34,0,1,12.91]]},
 {say:"بنفخ المي لفوق لفوق!",who:["gero"],cards:["whale:puff","whale:rise"],
  sung:[[0,15.22,15.67,0,0,15.31,15.53],[0,15.67,15.97,0,0,15.76],[1,18.77,19.47,0,1,18.82,19.03],[1,19.47,20.23,0,1,19.61,19.78,20.05,20.18]]},
 {say:"منسبح سوا بالبحر الكبير!",who:["rami"],cards:["shark+whale:swim","sea:grow"],
  sung:[[0,22.35,22.8,0,0,22.49,22.66],[0,22.8,23.12,0,0,22.89,22.98],[1,26.05,26.68,0,1,26.14,26.23,26.32,26.64],[1,26.68,27.1,0,1,26.72,26.81,26.94]]}]};
