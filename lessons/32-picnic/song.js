/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.625,sec:23.1,tile:["picnic-basket","grill","fish"],lines:[
 {say:"رايحين سيران عالنهر عالنهر!",who:["fola"],cards:["walk:run","picnic-basket:hop","river-view"],
  sung:[[0,0.59,1.13,0,0,0.68,0.85,0.97],[1,1.13,1.7,0,0,1.23,1.44],[2,3.09,3.91,0,1,3.24,3.55,3.69],[2,3.91,4.67,0,1,4.1,4.36,4.53]]},
 {say:"بابا عم يشوي ما أطيب الريحة!",who:["gero"],cards:["dad","grill:steam","nose:sniff"],
  sung:[[0,5.53,5.96,0,0,5.66,5.84],[1,5.96,6.13,0,0,6.01],[1,6.13,6.51,0,0,6.27],[2,7.77,8.06,0,1,7.88],[2,8.06,8.69,0,1,8.13,8.46,8.57],[2,8.69,9.08,0,1,8.76,8.89,8.96]]},
 {say:"منلعب بالطابة زت ولقوط!",who:["rami"],cards:["ball-game","throw:throw","ball-holding:hop"],
  sung:[[0,10.57,10.99,0,0,10.81,10.9],[0,10.99,11.59,0,0,11.05,11.32,11.44],[1,12.99,13.38,0,1,13.02,13.13,13.34],[2,13.38,13.79,0,1,13.42,13.5,13.76]]},
 {say:"نطت السمكة طش طش طش!",who:["fola"],cards:["fish:bounce","splash:splash"],
  sung:[[0,15.57,16.1,0,0,15.71,15.92,16.05],[0,16.1,16.61,0,0,16.25,16.35,16.52],[1,18.09,18.54,0,1,18.17],[1,18.71,19.16,0,1,18.8],[1,19.34,19.79,0,1,19.42]]}]};
