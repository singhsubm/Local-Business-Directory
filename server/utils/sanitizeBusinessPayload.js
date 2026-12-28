const PROTECTED_FIELDS = ['owner', 'isApproved', 'rating', 'createdAt', '_id', '__v'];
const TRANSPORT_FIELDS = ['deletedImages', 'deletedVideos'];

function sanitizeBusinessPayload(payload, ownerId, { creating = false } = {}) {
  const safePayload = { ...payload };

  for (const field of [...PROTECTED_FIELDS, ...TRANSPORT_FIELDS]) {
    delete safePayload[field];
  }

  if (creating) {
    safePayload.owner = ownerId;
    safePayload.isApproved = false;
    safePayload.rating = 0;
  }

  return safePayload;
}

module.exports = { sanitizeBusinessPayload };
