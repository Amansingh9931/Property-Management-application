module.exports = {
  name: 'AuditLog',
  idPrefix: 'audit',
  required: ['actorId', 'action', 'entityType', 'entityId'],
  fields: [
    'id',
    'actorId',
    'action',
    'entityType',
    'entityId',
    'metadata',
    'timestamp',
  ],
  seed: [],
}
