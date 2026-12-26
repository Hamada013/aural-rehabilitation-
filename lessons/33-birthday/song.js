/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.566,sec:21.21,tile:["cake","candle","gift"],lines:[
 {say:"اليوم عيد ميلاد سامي يلا نزين!",who:["cloe"],cards:["party:hop","clap:hop","decorate"],
  sung:[[0,0.39,0.82,0,0,0.42,0.64],[0,0.82,1.42,0,0,0.88,1.08,1.2],[1,1.42,1.77,0,0,1.48],[2,2.99,3.39,0,0,3.12,3.25],[2,3.39,3.75,0,0,3.46,3.62]]},
 {say:"شمعة، شمعتين انفخ انفخ! فووو!",who:["gero"],cards:["candle","candle+candle","blow","puff:blow"],
  sung:[[0,5,5.6,0,0,5.16,5.3,5.41],[1,6.02,6.79,0,0,6.16,6.31,6.55],[2,7.38,7.9,0,0,7.42,7.52,7.67],[2,7.9,8.38,0,0,7.99,8.19,8.28],[3,8.39,9.19,0,1,8.44,8.55,8.82,9.11]]},
 {say:"افتح الهدية شو فيها؟ قطة!",who:["fola"],cards:["open-door","gift:shake","what:tilt","kitten-box:hop"],
  sung:[[0,9.65,10.18,0,0,9.67,10.04],[1,10.18,10.79,0,0,10.24,10.5,10.71],[2,11.89,12.63,0,0,12.08,12.41,12.51],[3,13.05,13.47,0,1,13.08,13.31]]},
 {say:"سنة حلوة يا سامي!",who:["rami","cloe","fola","gero"],cards:["cake","clap:hop"],
  sung:[[0,13.93,14.33,0,0,14.1,14.18,14.32],[0,14.33,14.69,0,0,14.32,14.48,14.58],[1,14.69,15.05,0,0,14.78]]}]};
