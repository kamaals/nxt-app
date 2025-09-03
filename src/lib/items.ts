import type {
	FilterSortPaginateArgsType,
	FilterSortPaginateReturnType,
	Item,
} from "@/lib/types";

export const createSortFunction =
	(sortBy: "price" | "rating", dir: "asc" | "desc") =>
	(a: Item, b: Item): number => {
		const aValue = a[sortBy];
		const bValue = b[sortBy];

		if (dir === "asc") {
			return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
		} else {
			return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
		}
	};

export const createQueryFilter =
	(query: string) =>
	(item: Item): boolean => {
		return (
			item.name.toLowerCase().includes(query.toLowerCase()) ||
			item.category.toLowerCase().includes(query.toLowerCase())
		);
	};

export function filterSortPaginate(
	args: FilterSortPaginateArgsType,
): FilterSortPaginateReturnType {
	const { items, query, sortBy, dir, page, pageSize } = args;

	const filteredAndSorted = [...items]
		.filter(createQueryFilter(query))
		.sort(createSortFunction(sortBy, dir));

	const total = filteredAndSorted.length;
	const startIndex = (page - 1) * pageSize;
	const endIndex = startIndex + pageSize;

	return {
		results: filteredAndSorted.slice(startIndex, endIndex),
		total,
	};
}
