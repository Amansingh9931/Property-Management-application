module.exports = {
  name: 'Document',
  idPrefix: 'doc',
  required: ['ownerRef', 'type', 'url', 'version'],
  fields: [
    'id',
    'ownerRef',
    'type',
    'url',
    'version',
    'permissions',
    'createdAt',
    'updatedAt',
  ],
  seed: [],
}
