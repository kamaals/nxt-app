import React from "react";
import type { Item } from "@/lib/types";

export function Row({ item, onClick }: { item: Item; onClick: () => void }) {
	return (
		<button type="button" title={item.name} onClick={onClick}>
			{item.name}
		</button>
	);
}

export function List({
	items,
	onBuy,
}: {
	items: Array<Item>;
	onBuy: (item?: Item) => void;
}) {
	const [q, setQ] = React.useState("");

	const filteredItems = React.useMemo(
		() =>
			items.filter((i) =>
				i.name.toLowerCase().includes(q.toLowerCase().trim()),
			),
		[items, q],
	);

	const handleSearch = React.useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			setQ(e.target.value);
		},
		[],
	);

	const handleBuyItem = React.useCallback(() => {
		onBuy();
	}, [onBuy]);

	const handleRowClick = React.useCallback(
		(item: Item) => {
			onBuy(item);
		},
		[onBuy],
	);

	return (
		<>
			<button
				title="Buy All"
				type="button"
				className="btn"
				onClick={handleBuyItem}
			>
				Buy All
			</button>
			<input
				placeholder="Search items"
				value={q}
				onChange={handleSearch}
				aria-label="Search items"
			/>
			{filteredItems.map((item) => (
				<Row
					key={item.id || item.name}
					item={item}
					onClick={() => handleRowClick(item)}
				/>
			))}
		</>
	);
}
