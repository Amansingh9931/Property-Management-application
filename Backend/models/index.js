const InMemoryModel = require('./base')

const MODEL_DEFINITIONS = Object.freeze({
  users: require('./user'),
  properties: require('./property'),
  units: require('./unit'),
  leases: require('./lease'),
  invoices: require('./invoice'),
  payments: require('./payment'),
  maintenanceRequests: require('./maintenance-request'),
  expenses: require('./expense'),
  documents: require('./document'),
  notifications: require('./notification'),
  auditLogs: require('./audit-log'),
})

function createModels() {
  return Object.fromEntries(
    Object.entries(MODEL_DEFINITIONS).map(([collection, definition]) => [
      collection,
      new InMemoryModel(definition),
    ]),
  )
}

module.exports = {
  MODEL_DEFINITIONS,
  createModels,
}
