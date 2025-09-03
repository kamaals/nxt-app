import { describe, it, expect } from 'vitest'
import { filterSortPaginate } from '../items'
import type { Item } from '../types'

const mockItems: Item[] = [
  { id: 1, name: 'Item 01', category: 'Electronics', price: 100, rating: 4.1 },
  { id: 2, name: 'Item 02', category: 'Electronics', price: 200, rating: 4.2 },
  { id: 3, name: 'Item 03', category: 'Education', price: 300, rating: 4.3 },
  { id: 4, name: 'Item 04', category: 'Electronics', price: 400, rating: 4.4 },
  { id: 5, name: 'Item 05', category: 'Education', price: 500, rating: 4.5 },
  { id: 6, name: 'Item 06', category: 'Electronics', price: 600, rating: 4.6 },
  { id: 7, name: 'Item 07', category: 'Education', price: 700, rating: 4.7 },
  { id: 8, name: 'Item 08', category: 'Electronics', price: 800, rating: 4.8 },
  { id: 9, name: 'Item 09', category: 'Education', price: 900, rating: 4.9 },
  { id: 10, name: 'Item 10', category: 'Electronics', price: 1000, rating: 5.0 },
]

describe('pagination', () => {
  describe('basic pagination', () => {
    it('should return first page correctly', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 1,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(3)
      expect(result.results.map(item => item.name)).toEqual(['Item 01', 'Item 02', 'Item 03'])
    })

    it('should return second page correctly', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 2,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(3)
      expect(result.results.map(item => item.name)).toEqual(['Item 04', 'Item 05', 'Item 06'])
    })

    it('should return last page with fewer items', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 4,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(1)
      expect(result.results[0].name).toBe('Item 10')
    })

    it('should return empty results for page beyond available data', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 10,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(0)
      expect(result.results).toEqual([])
    })
  })

  describe('different page sizes', () => {
    it('should handle page size of 1', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 5,
        pageSize: 1,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(1)
      expect(result.results[0].name).toBe('Item 05')
    })

    it('should handle page size larger than total items', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 1,
        pageSize: 20,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(10)
      expect(result.results).toEqual(mockItems.sort((a, b) => a.price - b.price))
    })

    it('should handle page size equal to total items', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 1,
        pageSize: 10,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(10)
    })
  })

  describe('pagination with filtering', () => {
    it('should paginate filtered results correctly', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: 'Electronics',
        sortBy: 'price',
        dir: 'asc',
        page: 2,
        pageSize: 2,
      })

      expect(result.total).toBe(5) // 5 Electronics items
      expect(result.results).toHaveLength(2)
      expect(result.results.map(item => item.name)).toEqual(['Item 04', 'Item 06'])
    })

    it('should handle pagination when filtered results are fewer than page size', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: 'Education',
        sortBy: 'price',
        dir: 'asc',
        page: 1,
        pageSize: 10,
      })

      expect(result.total).toBe(5) // 5 Education items
      expect(result.results).toHaveLength(5)
      expect(result.results.every(item => item.category === 'Education')).toBe(true)
    })

    it('should return empty results when filtered results do not reach requested page', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: 'Education',
        sortBy: 'price',
        dir: 'asc',
        page: 3,
        pageSize: 3,
      })

      expect(result.total).toBe(5) // 5 Education items
      expect(result.results).toHaveLength(0)
    })
  })

  describe('pagination with sorting', () => {
    it('should paginate correctly with descending sort', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'rating',
        dir: 'desc',
        page: 1,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(3)
      expect(result.results.map(item => item.rating)).toEqual([5.0, 4.9, 4.8])
      expect(result.results.map(item => item.name)).toEqual(['Item 10', 'Item 09', 'Item 08'])
    })

    it('should paginate correctly with ascending sort', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'rating',
        dir: 'asc',
        page: 2,
        pageSize: 4,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(4)
      expect(result.results.map(item => item.rating)).toEqual([4.5, 4.6, 4.7, 4.8])
    })
  })

  describe('edge cases for pagination', () => {
    it('should handle page 0 (should behave as page 1)', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 0,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(3)
      expect(result.results.map(item => item.name)).toEqual(['Item 08', 'Item 07', 'Item 06'])
    })

    it('should handle negative page numbers', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: -1,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(3)
      expect(result.results.map(item => item.name)).toEqual(['Item 05', 'Item 04', 'Item 03'])
    })

    it('should handle page size of 0', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 1,
        pageSize: 0,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(0)
      expect(result.results).toEqual([])
    })

    it('should handle negative page size', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 1,
        pageSize: -5,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(0)
      expect(result.results).toEqual([])
    })
  })

  describe('pagination boundaries', () => {
    it('should calculate correct total pages with exact division', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 5,
        pageSize: 2,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(2)
      expect(result.results.map(item => item.name)).toEqual(['Item 09', 'Item 10'])
    })

    it('should handle large page numbers gracefully', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: '',
        sortBy: 'price',
        dir: 'asc',
        page: 1000,
        pageSize: 3,
      })

      expect(result.total).toBe(10)
      expect(result.results).toHaveLength(0)
    })

    it('should maintain correct total even with pagination', () => {
      const page1 = filterSortPaginate({
        items: mockItems,
        query: 'Item',
        sortBy: 'price',
        dir: 'asc',
        page: 1,
        pageSize: 4,
      })

      const page2 = filterSortPaginate({
        items: mockItems,
        query: 'Item',
        sortBy: 'price',
        dir: 'asc',
        page: 2,
        pageSize: 4,
      })

      expect(page1.total).toBe(page2.total)
      expect(page1.total).toBe(10)
    })
  })

  describe('combined pagination, filtering, and sorting', () => {
    it('should paginate filtered and sorted results correctly', () => {
      const result = filterSortPaginate({
        items: mockItems,
        query: 'Electronics',
        sortBy: 'rating',
        dir: 'desc',
        page: 1,
        pageSize: 2,
      })

      expect(result.total).toBe(5) // 5 Electronics items
      expect(result.results).toHaveLength(2)
      // Should be highest rated Electronics items
      expect(result.results[0].rating).toBeGreaterThan(result.results[1].rating)
      expect(result.results.every(item => item.category === 'Electronics')).toBe(true)
    })

    it('should maintain pagination consistency across multiple calls', () => {
      const baseArgs = {
        items: mockItems,
        query: '',
        sortBy: 'price' as const,
        dir: 'asc' as const,
        pageSize: 3,
      }

      const page1 = filterSortPaginate({ ...baseArgs, page: 1 })
      const page2 = filterSortPaginate({ ...baseArgs, page: 2 })
      const page3 = filterSortPaginate({ ...baseArgs, page: 3 })

      // All should have same total
      expect(page1.total).toBe(10)
      expect(page2.total).toBe(10)
      expect(page3.total).toBe(10)

      // Page sizes should be correct
      expect(page1.results).toHaveLength(3)
      expect(page2.results).toHaveLength(3)
      expect(page3.results).toHaveLength(3)

      // Should not have overlapping results
      const allIds = [
        ...page1.results.map(item => item.id),
        ...page2.results.map(item => item.id),
        ...page3.results.map(item => item.id)
      ]
      const uniqueIds = new Set(allIds)
      expect(uniqueIds.size).toBe(9) // 3 pages * 3 items each
    })
  })
})