// The short tour's photos: one from each room, by their wall copy's id in Drive.
// A room with none of them here (a new room, or the photo was removed) shows its first photo.
const HIGHLIGHTS = new Set([
  '12ig5Wdw6Lf25Z6GsIjBTkQR35xwa4Mzr', // Outrunning the Sun
  '1lxZmsOQeVIDw9PnZU2YstR-tjtMF2F-S', // Reflection of light
  '1YRTOe2UjZdEe_2cgsF8t4CU-x1W1JvMG', // Together forever
  '1gZdktLxYZ2WnPHVJyq8D3dXGSLkVy49P', // Light Magic
  '1JQM01oJLM24fs3_3wwcq2t3mXL6XPNad', // Trevi ball
  '1wdch19S0ouEk74Bj-ZfP9cifI-I7lRpi', // The Bird
  '1tv4na3Rr0Dg5ZwOViqcT6Yd7zYBllqWc', // Silent Uproar
  '1_n6xjldusYZs3fWvUj4Pnf-SIx1TtDAo', // Adam & Eve
  '1S2kIlF7b4rlUwnWrh-pCGeqUqGhR2fuR', // BMW Italian design
  '1AGyKLfOx5V-6oiYuVTdrtFYScWeuLPXV', // The Great Catsby
  '1zIUodwwN6H57_YmQR8mJK3eJYKMeJ5Pe', // Rear Window I
]);

export function highlights(items) {
  const rooms = new Map();
  for (const item of items) {
    const best = rooms.get(item.room);
    if (!best || (!HIGHLIGHTS.has(best.photo.wall) && HIGHLIGHTS.has(item.photo.wall))) rooms.set(item.room, item);
  }
  return [...rooms.values()];
}
