module.exports = {
  name: 'Payment',
  idPrefix: 'pay',
  required: ['invoiceId', 'amount', 'method'],
  fields: [
    'id',
    'invoiceId',
    'amount',
    'method',
    'gatewayTransactionId',
    'receiptUrl',
    'createdAt',
    'updatedAt',
  ],
  seed: [
    {
      id: 'pay_1',
      invoiceId: 'inv_1',
      amount: 28000,
      method: 'UPI',
      gatewayTransactionId: 'demo_gateway_txn_1',
      receiptUrl: '/receipts/REC-DEC-101.pdf',
    },
  ],
}
