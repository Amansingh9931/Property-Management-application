module.exports = {
  name: 'Notification',
  idPrefix: 'not',
  required: ['userId', 'channel', 'content', 'status'],
  fields: [
    'id',
    'userId',
    'channel',
    'content',
    'status',
    'createdAt',
    'updatedAt',
  ],
  seed: [],
}
