const id = (prefix) =>
  `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`

class InMemoryModel {
  constructor(definition) {
    this.name = definition.name
    this.idPrefix = definition.idPrefix
    this.required = definition.required
    this.fields = definition.fields
    this.rows = definition.seed.map((row) => ({ ...row }))
  }

  findAll() {
    return this.rows.map((row) => ({ ...row }))
  }

  findById(idToFind) {
    const row = this.rows.find(({ id: rowId }) => rowId === idToFind)
    return row ? { ...row } : null
  }

  findBy(field, value) {
    const row = this.rows.find((entry) => entry[field] === value)
    return row ? { ...row } : null
  }

  create(input) {
    const now = new Date().toISOString()
    const row = {
      id: input.id || id(this.idPrefix),
      ...input,
      createdAt: input.createdAt || now,
      updatedAt: input.updatedAt || now,
    }
    this.rows.push(row)
    return { ...row }
  }

  update(idToUpdate, input) {
    const index = this.rows.findIndex(({ id: rowId }) => rowId === idToUpdate)
    if (index === -1) return null
    const row = {
      ...this.rows[index],
      ...input,
      id: this.rows[index].id,
      updatedAt: new Date().toISOString(),
    }
    this.rows[index] = row
    return { ...row }
  }

  remove(idToRemove) {
    const index = this.rows.findIndex(({ id: rowId }) => rowId === idToRemove)
    if (index === -1) return null
    const [removed] = this.rows.splice(index, 1)
    return { ...removed }
  }
}

module.exports = InMemoryModel
