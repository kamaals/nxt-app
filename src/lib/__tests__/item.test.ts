import { describe, it, expect } from "vitest";
import { filterSortPaginate } from "../items";
import type { Item } from "../types";

const mockItems: Item[] = [
	{ id: 1, name: "Laptop", category: "Electronics", price: 1200, rating: 4.5 },
	{ id: 2, name: "Phone", category: "Electronics", price: 800, rating: 4.2 },
	{ id: 3, name: "Book", category: "Education", price: 25, rating: 4.8 },
	{ id: 4, name: "Tablet", category: "Electronics", price: 400, rating: 4.0 },
	{ id: 5, name: "Notebook", category: "Education", price: 5, rating: 3.5 },
];

describe("filterSortPaginate", () => {
	describe("filtering", () => {
		it("should filter by query matching name (case-insensitive)", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "book",
				sortBy: "price",
				dir: "asc",
				page: 1,
				pageSize: 10,
			});

			expect(result.total).toBe(2);
			expect(result.results).toHaveLength(2);
			expect(result.results.map((item) => item.name)).toEqual([
				"Notebook",
				"Book",
			]);
		});

		it("should filter by query matching category (case-insensitive)", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "ELECTRONICS",
				sortBy: "price",
				dir: "asc",
				page: 1,
				pageSize: 10,
			});

			expect(result.total).toBe(3);
			expect(result.results).toHaveLength(3);
		});

		it("should filter by category", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "Education",
				sortBy: "price",
				dir: "asc",
				page: 1,
				pageSize: 10,
			});

			expect(result.total).toBe(2);
			expect(result.results).toHaveLength(2);
			expect(
				result.results.every((item) => item.category === "Education"),
			).toBe(true);
		});

		it("should filter by both query and category", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "book",
				sortBy: "price",
				dir: "desc",
				page: 1,
				pageSize: 10,
			});

			expect(result.total).toBe(2);
			expect(result.results).toHaveLength(2);
			expect(result.results[0].name).toBe("Book");
		});

		it("should return all items when no filters applied", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "price",
				dir: "asc",
				page: 1,
				pageSize: 10,
			});

			expect(result.total).toBe(5);
			expect(result.results).toHaveLength(5);
		});
	});

	describe("sorting", () => {
		it("should sort by price ascending", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "price",
				dir: "asc",
				page: 1,
				pageSize: 10,
			});

			expect(result.results.map((item) => item.price)).toEqual([
				5, 25, 400, 800, 1200,
			]);
		});

		it("should sort by price descending", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "price",
				dir: "desc",
				page: 1,
				pageSize: 10,
			});

			expect(result.results.map((item) => item.price)).toEqual([
				1200, 800, 400, 25, 5,
			]);
		});

		it("should sort by rating ascending", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "rating",
				dir: "asc",
				page: 1,
				pageSize: 10,
			});

			expect(result.results.map((item) => item.rating)).toEqual([
				3.5, 4.0, 4.2, 4.5, 4.8,
			]);
		});

		it("should sort by rating descending", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "rating",
				dir: "desc",
				page: 1,
				pageSize: 10,
			});

			expect(result.results.map((item) => item.rating)).toEqual([
				4.8, 4.5, 4.2, 4.0, 3.5,
			]);
		});
	});

	describe("pagination", () => {
		it("should paginate results correctly", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "price",
				dir: "asc",
				page: 2,
				pageSize: 2,
			});

			expect(result.total).toBe(5);
			expect(result.results).toHaveLength(2);
			expect(result.results.map((item) => item.name)).toEqual([
				"Tablet",
				"Phone",
			]);
		});

		it("should handle last page with fewer items", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "price",
				dir: "asc",
				page: 3,
				pageSize: 2,
			});

			expect(result.total).toBe(5);
			expect(result.results).toHaveLength(1);
			expect(result.results[0].name).toBe("Laptop");
		});

		it("should return empty results for page beyond available data", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "price",
				dir: "asc",
				page: 10,
				pageSize: 2,
			});

			expect(result.total).toBe(5);
			expect(result.results).toHaveLength(0);
		});
	});

	describe("combined operations", () => {
		it("should filter, sort, and paginate together", () => {
			const result = filterSortPaginate({
				items: mockItems,
				query: "",
				sortBy: "rating",
				dir: "desc",
				page: 1,
				pageSize: 2,
			});

			expect(result.total).toBe(5);
			expect(result.results).toHaveLength(2);
			expect(result.results[0].name).toBe("Book");
			expect(result.results[1].name).toBe("Laptop");
		});

		it("should handle empty input array", () => {
			const result = filterSortPaginate({
				items: [],
				query: "test",
				sortBy: "price",
				dir: "asc",
				page: 1,
				pageSize: 10,
			});

			expect(result.total).toBe(0);
			expect(result.results).toHaveLength(0);
		});
	});
});
