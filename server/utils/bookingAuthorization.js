const MANAGED_STATUSES = new Set(['confirmed', 'rejected', 'completed']);

const ALLOWED_TRANSITIONS = {
  pending: new Set(['confirmed', 'rejected']),
  confirmed: new Set(['completed', 'rejected']),
  rejected: new Set(),
  completed: new Set()
};

function canManageBooking({ businessOwnerId, userId, role }) {
  return role === 'admin' || String(businessOwnerId) === String(userId);
}

function canTransitionBookingStatus(currentStatus, nextStatus) {
  return MANAGED_STATUSES.has(nextStatus) &&
    Boolean(ALLOWED_TRANSITIONS[currentStatus]?.has(nextStatus));
}

module.exports = {
  canManageBooking,
  canTransitionBookingStatus
};
