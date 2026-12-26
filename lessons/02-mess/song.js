/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6,sec:31.9,tile:["mouse","cake","ps/milk-spill"],lines:[
 {say:"الفارة بدا تعمل كعكة!",who:["fola"],cards:["mouse:hop","whisk:stir","cake"],
  sung:[[0,0.37,1.44,0,0,0.38,0.62,0.83,1.03,1.22],[1,2.99,3.33,0,0,3.02,3.21],[2,3.33,3.71,0,0,3.41,3.61]]},
 {say:"انكسرت البيضة أوبا! انكب الحليب أوبا!",who:["cloe"],cards:["egg>ps/egg-broken:swap","oops:hop","milk>ps/milk-spill:swap","oops:hop"],
  sung:[[0,7.51,8.12,0,0,7.55,7.82,8.05],[0,8.12,9.18,0,0,8.27,8.42,8.54,8.67,9.04],[1,9.89,10.44,0,1,9.96,10.21,10.32],[2,11.09,11.47,0,0,11.11,11.28,11.41],[2,11.47,12,0,0,11.6],[3,12.59,13.04,0,1,12.62,12.84]]},
 {say:"وقع الطحين أوبا! شو هالفوضى!",who:["rami"],cards:["ps/flour:fall","oops:hop","ps/table-messy:shake"],
  sung:[[0,14.95,15.37,0,0,15.14,15.24],[0,15.37,15.92,0,0,15.42,15.6,15.69],[1,16.03,16.37,0,1,16.05,16.22],[2,17.33,17.51,0,0,17.4],[2,17.51,18.18,0,0,17.57,17.81,18.02]]},
 {say:"امسح امسح امسح راح الوسخ!",who:["fola"],cards:["ps/wipe:rub","ps/table-messy>ps/table-clean:swap"],
  sung:[[0,22.2,22.74,0,1,22.27],[0,22.8,23.34,0,1,22.87],[0,23.4,23.94,0,1,23.47],[1,24.75,24.98,0,0,24.81,24.95],[1,24.98,25.4,0,0,25.07,25.23]]}]};
