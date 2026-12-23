// 同一會議室、同一天且時段重疊才算衝突；首尾相接不算
function findConflict(list, booking, ignoreId) {
  return list.find((other) =>
    other.id !== ignoreId
    && other.room === booking.room
    && other.date === booking.date
    && booking.start < other.end
    && other.start < booking.end);
}
