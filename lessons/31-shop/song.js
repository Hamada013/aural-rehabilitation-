/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.5769,sec:21.56,tile:["trolley","apple","egg"],lines:[
 {say:"ماما وسامي رايحين عالدكان!",who:["fola"],cards:["mum","clap:hop","walk:run","shop"],
  sung:[[0,0.59,1.13,0,0,0.73,0.92],[1,1.13,1.56,0,0,1.2,1.45],[2,2.86,3.23,0,1,2.92,3.09,3.17],[3,3.23,3.88,0,1,3.33,3.5,3.7,3.84]]},
 {say:"بالعرباية حليب وبالعرباية خبز!",who:["gero"],cards:["trolley:drive","milk","trolley+milk:carry","bread"],
  sung:[[0,5.11,5.7,0,0,5.15,5.24,5.4,5.55],[1,5.7,6.33,0,0,5.79],[2,7.43,8.04,0,1,7.45,7.6,7.76,7.88],[3,8.04,8.48,0,1,8.11]]},
 {say:"تفاحة تفاحتين تلات تفاحات!",who:["fola"],cards:["apple:hop","apple+apple:hop","apple+apple+apple:hop"],
  sung:[[0,9.58,10.27,0,0,9.61,9.91,10.12],[1,10.76,11.6,0,0,10.82,11,11.1,11.31],[2,12.29,12.49,0,1,12.36],[2,12.49,13.08,0,1,12.56,12.73,12.88]]},
 {say:"وقعت البيضة أوبا! انكسرت!",who:["gero"],cards:["egg:fall","oops:hop","egg>ps/egg-broken:swap"],
  sung:[[0,14.42,14.96,0,0,14.49,14.62,14.83],[0,14.96,15.38,0,0,15.05,15.23],[1,15.59,16.05,0,1,15.62,15.85],[2,16.64,17.18,0,0,16.7,16.81,16.95,17.03]]}]};
