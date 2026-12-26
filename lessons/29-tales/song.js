/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.6818,sec:24.92,tile:["princess","dragon","fairy"],lines:[
 {say:"كان يا ما كان أميرة بالقصر!",who:["fola"],cards:["story","princess:hop","castle-view"],
  sung:[[0,0.57,1.66,0,0,0.61,0.72,0.86,1.02,1.16,1.28,1.38],[1,3.32,4.25,0,1,3.34,3.52,3.69,3.79],[2,4.25,4.89,0,1,4.36,4.51,4.78]]},
 {say:"إجا التنين ونفخ نار! فووو!",who:["gero"],cards:["dragon:hop","campfire:flicker","dragon:fire"],
  sung:[[0,6,6.28,0,0,6.08,6.2],[0,6.28,6.92,0,0,6.36,6.59,6.91],[1,7.23,7.78,0,0,7.31,7.44,7.67],[1,7.78,8.13,0,0,7.91],[2,8.51,9.67,0,1,8.7,8.91,9.23]]},
 {say:"إجت الجنية ومعها عصاية سحرية!",who:["fola"],cards:["fairy:float","fairy-wand:twinkle"],
  sung:[[0,11.2,11.63,0,0,11.34,11.56],[0,11.63,12.34,0,0,11.71,11.99,12.22],[1,14.23,14.88,0,1,14.28,14.42,14.54,14.82],[1,14.88,15.52,0,1,15.17,15.45],[1,15.52,16.14,0,1,15.62,15.81,16.05]]},
 {say:"وعاشوا كلن مبسوطين!",who:["gero"],cards:["princess+dragon+fairy:hop","together:hop"],
  sung:[[0,16.85,17.62,0,0,16.99,17.13,17.31],[0,17.62,18.39,0,0,17.71,17.99],[1,19.6,20.3,0,1,19.71,19.83,19.97,20.12]]}]};
