/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6818,sec:24.92,tile:["house","bathe","sleep"],lines:[
 {say:"هاد بيتي بيتي حلو! افتح الباب وفوت لجوا!",who:["cloe"],cards:["house:hop","heart:beat","open-door","come-in:hop"],
  sung:[[0,0.27,0.56,0,0,0.4],[0,0.56,0.94,0,0,0.63,0.85],[0,1.85,2.29,0,1,1.88,1.98,2.23],[1,2.29,2.55,0,1,2.33,2.43,2.52],[2,3.32,3.63,0,0,3.34,3.53],[2,3.63,4.06,0,0,3.67,3.83,4.03],[3,4.68,5.04,0,0,4.71,4.9,5.01],[3,5.04,5.52,0,0,5.1,5.2,5.39]]},
 {say:"بالمطبخ مناكل نم نم نم!",who:["cloe"],cards:["kitchen","family-eat","eat:nom"],
  sung:[[0,5.99,6.68,0,0,6.07,6.25,6.42,6.62],[1,6.68,7.1,0,0,6.75,6.97],[2,8.72,9.08,0,1,8.85],[2,9.4,9.77,0,1,9.53],[2,10.08,10.44,0,1,10.21]]},
 {say:"بالحمام منتحمم طش طش طش!",who:["cloe"],cards:["bathroom","bathe","splash:splash"],
  sung:[[0,11.46,12.1,0,0,11.51,11.66,11.92,12.03],[1,12.1,12.95,0,0,12.15,12.39,12.56,12.93],[2,14.2,14.57,0,1,14.31],[2,14.88,15.25,0,1,14.99],[2,15.56,15.94,0,1,15.67]]},
 {say:"بغرفة النوم مننام نااام نااام!",who:["cloe"],cards:["bedroom","sleep:breathe"],
  sung:[[0,16.89,17.47,0,0,16.99,17.1,17.26,17.38],[0,17.47,17.75,0,0,17.59],[1,17.75,18.25,0,0,17.8,17.98],[1,19.62,20.44,0,1,19.96,20.4],[1,20.44,21.27,0,1,20.53,20.96]]}]};
