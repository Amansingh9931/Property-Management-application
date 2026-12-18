module.exports = {
  name: 'Invoice',
  idPrefix: 'inv',
  required: ['leaseId', 'amount', 'dueDate', 'paymentStatus'],
  fields: [
    'id',
    'leaseId',
    'amount',
    'dueDate',
    'lateFeeState',
    'paymentStatus',
    'createdAt',
    'updatedAt',
  ],
  seed: [
    {
      id: 'inv_1',
      leaseId: 'lease_1',
      amount: 28000,
      dueDate: '2026-12-05',
      lateFeeState: 'none',
      paymentStatus: 'paid',
    },
  ],
}
