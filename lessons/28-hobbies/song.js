/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.5556,sec:29.77,tile:["ball","swim","ride-bike"],lines:[
 {say:"بحب الطابة شوط شوط غوووول!",who:["fola"],cards:["love:beat","ball:hop","kick:kick","goal:hop"],
  sung:[[0,0.65,1.38,0,0,0.81,0.91,1.18],[1,1.38,1.92,0,0,1.59,1.73],[2,2.84,3.17,0,0,2.87,3.02],[2,3.17,3.64,0,0,3.41],[3,3.95,4.98,0,1,4.11,4.64]]},
 {say:"بحب السباحة طش طش طش!",who:["cloe"],cards:["love:beat","swim:rock","splash:splash"],
  sung:[[0,7.1,7.49,0,0,7.13,7.4],[1,7.49,8.45,0,0,7.73,7.86,8.09,8.45],[2,9.44,9.84,0,1,9.56],[2,9.99,10.39,0,1,10.11],[2,10.55,10.95,0,1,10.67]]},
 {say:"بحب الرسم لون لون لون!",who:["fola"],cards:["love:beat","draw","palette:tilt"],
  sung:[[0,13.6,14.07,0,0,13.74,13.96],[1,14.07,14.58,0,0,14.14,14.36],[2,16.11,16.53,0,1,16.23],[2,16.66,17.08,0,1,16.78],[2,17.21,17.63,0,1,17.34]]},
 {say:"بحب البسكليت ترن ترن ترن!",who:["rami"],cards:["love:beat","ride-bike:drive","bell:ring"],
  sung:[[0,20.51,20.93,0,0,20.52,20.67,20.83],[1,20.93,21.5,0,0,20.98,21.09,21.25,21.45],[2,22.75,23.29,0,1,22.89],[2,23.31,23.85,0,1,23.45],[2,23.86,24.4,0,1,24]]}]};
