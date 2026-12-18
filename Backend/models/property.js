module.exports = {
  name: 'Property',
  idPrefix: 'prop',
  required: ['ownerId', 'address', 'type'],
  fields: [
    'id',
    'ownerId',
    'name',
    'address',
    'type',
    'amenities',
    'photos',
    'createdAt',
    'updatedAt',
  ],
  seed: [
    {
      id: 'prop_1',
      ownerId: 'usr_demo',
      name: 'Maple Residency',
      address: 'Indiranagar, Bengaluru',
      type: 'Apartment',
      amenities: ['Parking', 'Lift'],
      photos: [],
    },
  ],
}
