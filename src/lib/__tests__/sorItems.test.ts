import { describe, it, expect } from 'vitest'
import { createSortFunction } from '../items'
import type { Item } from '../types'

const mockItems: Item[] = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 1200, rating: 4.5 },
  { id: 2, name: 'Phone', category: 'Electronics', price: 800, rating: 4.2 },
  { id: 3, name: 'Book', category: 'Education', price: 25, rating: 4.8 },
  { id: 4, name: 'Tablet', category: 'Electronics', price: 400, rating: 4.0 },
  { id: 5, name: 'Notebook', category: 'Education', price: 5, rating: 3.5 },
]

describe('sorItems', () => {
  describe('sorting by price', () => {
    it('should sort by price ascending', () => {
      const result = mockItems.sort(createSortFunction('price', 'asc'));
      expect(result.map(item => item.price)).toEqual([5, 25, 400, 800, 1200])
      expect(result.map(item => item.name)).toEqual(['Notebook', 'Book', 'Tablet', 'Phone', 'Laptop'])
    })

    it('should sort by price descending', () => {
      const result = mockItems.sort(createSortFunction('price', 'desc'));
      expect(result.map(item => item.price)).toEqual([1200, 800, 400, 25, 5])
      expect(result.map(item => item.name)).toEqual(['Laptop', 'Phone', 'Tablet', 'Book', 'Notebook'])
    })
  })

  describe('sorting by rating', () => {
    it('should sort by rating ascending', () => {
      const result = mockItems.sort(createSortFunction('rating', 'asc'));
      expect(result.map(item => item.rating)).toEqual([3.5, 4.0, 4.2, 4.5, 4.8])
      expect(result.map(item => item.name)).toEqual(['Notebook', 'Tablet', 'Phone', 'Laptop', 'Book'])
    })

    it('should sort by rating descending', () => {
        const result = mockItems.sort(createSortFunction('rating', 'desc'));

      expect(result.map(item => item.rating)).toEqual([4.8, 4.5, 4.2, 4.0, 3.5])
      expect(result.map(item => item.name)).toEqual(['Book', 'Laptop', 'Phone', 'Tablet', 'Notebook'])
    })
  })

  describe('edge cases', () => {
    it('should handle empty array', () => {
      const result = [].sort(createSortFunction('rating', 'asc'));

      expect(result).toEqual([])
    })

    it('should handle single item array', () => {
      const singleItem = [mockItems[0]]
      const result = singleItem.sort(createSortFunction('rating', 'asc'));
      expect(result).toEqual(singleItem)
    })

    it('should not mutate original array', () => {
      const originalItems = [...mockItems]

      const result = [...mockItems].sort(createSortFunction('price', 'asc'))
      expect(mockItems).toEqual(originalItems)
      expect(result).not.toBe(mockItems)
    })
  })

  describe('equal values', () => {
    const itemsWithDuplicates: Item[] = [
      { id: 1, name: 'Item A', category: 'Category', price: 100, rating: 4.5 },
      { id: 2, name: 'Item B', category: 'Category', price: 100, rating: 4.5 },
      { id: 3, name: 'Item C', category: 'Category', price: 50, rating: 4.0 },
    ]

    it('should handle items with equal prices', () => {
      const result = [...itemsWithDuplicates].sort(createSortFunction('price', 'asc'))

      expect(result[0].price).toBe(50)
      expect(result[1].price).toBe(100)
      expect(result[2].price).toBe(100)
    })

    it('should handle items with equal ratings', () => {
      const result = [...itemsWithDuplicates].sort(createSortFunction('rating', 'desc'))

      expect(result[0].rating).toBe(4.5)
      expect(result[1].rating).toBe(4.5)
      expect(result[2].rating).toBe(4.0)
    })
  })
})
