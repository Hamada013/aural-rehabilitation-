/* This lesson's song as pictures, shown by assets/song-bar.js: one line of the song = one bar of cards.
   tile: the three pictures on its button on the lesson's map. say: the sung words (only for screen readers). who: the singers. cards: right to left, 'picture' or 'picture:move' (pictures: images/cards/;
   'ps/x': lessons/play-sounds/img/; the moves are listed in assets/song-bar.js). sung: for every sung word [card, start, end, singer,
   1 = the child's turn, the syllables' starts…], in seconds of sounds/sy/song.m4a. A new recording needs new times. */
window.AURAL_SONG={beat:0.5769,sec:30.79,tile:["cow","dog","cat"],lines:[
 {say:"البقرة بتقول مووو! وبتاكل عشب!",who:["gero"],cards:["cow:hop","cow:say","grass:nom"],
  sung:[[0,0.39,1.78,0,0,0.4,0.63,0.75,0.98,1.09,1.29,1.39,1.58],[1,2.88,4.69,0,1,3.03,3.21,3.49,3.68,4.01,4.37],[2,5,5.5,0,0,5.04,5.25,5.38,5.47],[2,5.5,5.84,0,0,5.61]]},
 {say:"الكلب بيقول هاو هاو! وبياكل عضمة!",who:["rami"],cards:["dog:hop","dog:say","bone:nom"],
  sung:[[0,7.33,8.26,0,0,7.35,7.44,7.6,7.83,8.01],[1,9.52,9.7,0,1,9.6],[1,9.7,9.99,0,1,9.85],[2,12.13,12.78,0,0,12.14,12.37,12.55,12.73],[2,12.78,13.16,0,0,12.83,12.95,13.05]]},
 {say:"القطة بتقول مياو! وبتشرب حليب!",who:["fola"],cards:["cat:hop","cat:say","milk:nom"],
  sung:[[0,14.44,15.71,0,0,14.47,14.71,14.91,15.03,15.15,15.41],[1,16.72,17.24,0,1,16.79,17.01],[2,19.05,19.6,0,0,19.08,19.2,19.31,19.43,19.54],[2,19.6,20.08,0,0,19.7,20]]},
 {say:"الأرنب بينط هوب هوب! وبياكل جزرة!",who:["cloe"],cards:["rabbit","rabbit:bounce","carrot:nom"],
  sung:[[0,21.12,21.86,0,0,21.15,21.39,21.55,21.69],[1,21.86,22.41,0,0,21.95,22.08],[1,23.83,24.25,0,1,23.91],[1,24.25,24.48,0,1,24.28],[2,25.95,26.81,0,0,25.99,26.34,26.62,26.74],[2,26.81,27.23,0,0,26.88,27.02,27.12]]}]};
