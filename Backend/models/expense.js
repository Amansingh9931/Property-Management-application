module.exports = {
  name: 'Expense',
  idPrefix: 'exp',
  required: ['propertyId', 'category', 'amount', 'date'],
  fields: [
    'id',
    'propertyId',
    'category',
    'amount',
    'date',
    'createdAt',
    'updatedAt',
  ],
  seed: [],
}
