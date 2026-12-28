const test = require('node:test');
const assert = require('node:assert/strict');
const { sanitizeBusinessPayload } = require('../utils/sanitizeBusinessPayload');

test('creation always binds owner to the authenticated user and forces moderation defaults', () => {
  const input = {
    name: 'Example shop',
    owner: 'attacker-id',
    isApproved: true,
    rating: 5,
    createdAt: '2000-01-01',
    __v: 7
  };
  const result = sanitizeBusinessPayload(input, 'authenticated-user', { creating: true });

  assert.equal(result.owner, 'authenticated-user');
  assert.equal(result.isApproved, false);
  assert.equal(result.rating, 0);
  assert.equal('createdAt' in result, false);
  assert.equal('__v' in result, false);
  assert.equal(result.name, 'Example shop');
});

test('updates cannot change ownership, approval, ratings or creation timestamps', () => {
  const result = sanitizeBusinessPayload({
    name: 'Updated name',
    owner: 'attacker-id',
    isApproved: true,
    rating: 0,
    createdAt: '2000-01-01',
    _id: 'spoofed-id'
  }, 'authenticated-user');

  assert.deepEqual(result, { name: 'Updated name' });
});

test('removes transport-only upload deletion fields before persistence', () => {
  const result = sanitizeBusinessPayload({
    description: 'Updated description',
    deletedImages: '["image-id"]',
    deletedVideos: '[]'
  }, 'authenticated-user');

  assert.deepEqual(result, { description: 'Updated description' });
});

test('does not mutate the incoming request object', () => {
  const input = { name: 'Original', isApproved: true };
  sanitizeBusinessPayload(input, 'owner-1', { creating: true });
  assert.deepEqual(input, { name: 'Original', isApproved: true });
});
