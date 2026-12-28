const test = require('node:test');
const assert = require('node:assert/strict');
const {
  canManageBooking,
  canTransitionBookingStatus
} = require('../utils/bookingAuthorization');

test('business owner can manage bookings for their business', () => {
  assert.equal(canManageBooking({
    businessOwnerId: 'owner-1',
    userId: 'owner-1',
    role: 'business'
  }), true);
});

test('unrelated authenticated user cannot manage another business booking', () => {
  assert.equal(canManageBooking({
    businessOwnerId: 'owner-1',
    userId: 'user-2',
    role: 'user'
  }), false);
});

test('admin can manage bookings regardless of business owner', () => {
  assert.equal(canManageBooking({
    businessOwnerId: 'owner-1',
    userId: 'admin-1',
    role: 'admin'
  }), true);
});

test('pending bookings may be confirmed or rejected', () => {
  assert.equal(canTransitionBookingStatus('pending', 'confirmed'), true);
  assert.equal(canTransitionBookingStatus('pending', 'rejected'), true);
});

test('confirmed bookings may be completed or rejected', () => {
  assert.equal(canTransitionBookingStatus('confirmed', 'completed'), true);
  assert.equal(canTransitionBookingStatus('confirmed', 'rejected'), true);
});

test('terminal states and unknown status values cannot be changed', () => {
  assert.equal(canTransitionBookingStatus('rejected', 'confirmed'), false);
  assert.equal(canTransitionBookingStatus('completed', 'rejected'), false);
  assert.equal(canTransitionBookingStatus('pending', 'admin'), false);
});
