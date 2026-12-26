/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.5556,sec:20.88,tile:["car","train","plane"],lines:[
 {say:"السيارة عالطريق بيب بيب بيب!",who:["gero"],cards:["car:drive","road","horn:say"],
  sung:[[0,0.27,0.95,0,0,0.28,0.46,0.69,0.76],[1,0.95,1.34,0,0,1.06],[2,2.79,3.21,0,1,2.89],[2,3.35,3.77,0,1,3.45],[2,3.91,4.33,0,1,4]]},
 {say:"القطار عالسكة تشو تشو تشو!",who:["rami"],cards:["train:drive","rails","train:say"],
  sung:[[0,4.83,5.56,0,0,4.86,4.95,5.06,5.36,5.52],[1,5.56,6.17,0,0,5.61,5.84,6.03],[2,7.25,7.57,0,1,7.34],[2,7.8,8.13,0,1,7.89],[2,8.36,8.69,0,1,8.45]]},
 {say:"الطيارة بالسما فوق فوق فوق!",who:["fola"],cards:["plane:fly","sky","plane:rise"],
  sung:[[0,9.48,10.52,0,0,9.51,9.82,10.06,10.29,10.45],[1,10.52,11.21,0,0,10.6,10.92,11.06],[2,11.66,12.12,0,1,11.78],[2,12.22,12.67,0,1,12.34],[2,12.77,13.23,0,1,12.89]]},
 {say:"السفينة بالبحر تووووت تووووت!",who:["cloe"],cards:["ship:rock","sea","ship:say"],
  sung:[[0,13.74,14.3,0,0,13.76,13.94,14.14,14.24],[1,14.3,14.79,0,0,14.34,14.5,14.67],[2,16.11,16.8,0,1,16.23,16.39],[2,16.8,17.23,0,1,16.94,17.19]]}]};
