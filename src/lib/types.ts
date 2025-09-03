export type Item = {
	id: number;
	name: string;
	category: string;
	price: number;
	rating: number;
};

export type FilterSortPaginateReturnType = {
	total: number;
	results: Item[];
};

export type FilterSortPaginateArgsType = {
	items: Item[];
	query: string;
	sortBy: "price" | "rating";
	dir: "asc" | "desc";
	page: number; // 1-based
	pageSize: number;
};
