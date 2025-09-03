import { describe, it, expect } from 'vitest'
import { createQueryFilter } from '../items'
import type { Item } from '../types'

const mockItems: Item[] = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 1200, rating: 4.5 },
  { id: 2, name: 'Phone', category: 'Electronics', price: 800, rating: 4.2 },
  { id: 3, name: 'Book', category: 'Education', price: 25, rating: 4.8 },
  { id: 4, name: 'Tablet', category: 'Electronics', price: 400, rating: 4.0 },
  { id: 5, name: 'Notebook', category: 'Education', price: 5, rating: 3.5 },
]

describe('filterItems', () => {
  it('should filter by query matching name (case-insensitive)', () => {
    const result = mockItems.filter(createQueryFilter('book'))
    expect(result).toHaveLength(2)
    expect(result.map(item => item.name)).toEqual(['Book', 'Notebook'])
  })

  it('should filter by query matching name with uppercase', () => {
    const result = mockItems.filter(createQueryFilter('LAPTOP'))
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Laptop')
  })

  it('should filter by category', () => {
    const result = mockItems.filter(createQueryFilter('Education'))

    expect(result).toHaveLength(2)
    expect(result.every(item => item.category === 'Education')).toBe(true)
    expect(result.map(item => item.name)).toEqual(['Book', 'Notebook'])
  })

  it('should return all items when no filters applied', () => {
    const result = mockItems.filter(createQueryFilter(''))
    expect(result).toHaveLength(5)
    expect(result).toEqual(mockItems)
  })

  it('should return empty array when no matches found', () => {
      const result = mockItems.filter(createQueryFilter('Non existence'))
      expect(result).toHaveLength(0)
      expect(result).toEqual([])
  })

  it('should handle empty input array', () => {
      const result = [].filter(createQueryFilter(''))
      expect(result).toHaveLength(0)
      expect(result).toEqual([])
  })

  it('should filter by partial name match', () => {
    const result = mockItems.filter(createQueryFilter('tab'))
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Tablet')
  })

  it('should filter by query matching category (case-insensitive)', () => {
    const result = mockItems.filter(createQueryFilter('electronics'))
    expect(result).toHaveLength(3)
    expect(result.every(item => item.category === 'Electronics')).toBe(true)
  })
})
