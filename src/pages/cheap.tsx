import React, { useState } from 'react';

interface ProductItem {
	id: string;
	title: string;
	price: number;
}

interface ApiSuccess {
	success: true;
	items: ProductItem[];
	count: number;
}

interface ApiError {
	success: false;
	message: string;
}

type ApiResponse = ApiSuccess | ApiError;

export default function CheapPage() {
	const [maxPrice, setMaxPrice] = useState<string>('15');
	const [sort, setSort] = useState<'asc' | 'desc'>('desc');
	const [items, setItems] = useState<ProductItem[] | null>(null);
	const [count, setCount] = useState<number>(0);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(false);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setLoading(true);
		setItems(null);
		setCount(0);
		try {
			const params = new URLSearchParams({ maxPrice: maxPrice.trim(), sort });
			const res = await fetch(`/api/products/cheap?${params.toString()}`);
			const data: ApiResponse = await res.json();
			if (!res.ok) {
				const msg = (data as ApiError)?.message || 'Request failed';
				setError(msg);
			} else if ((data as ApiSuccess).success) {
				setItems((data as ApiSuccess).items);
				setCount((data as ApiSuccess).count);
			}
		} catch (_err) {
			setError('Network error');
		} finally {
			setLoading(false);
		}
	}

	return (
		<div style={{ padding: 24, maxWidth: 640, margin: '0 auto' }}>
			<h1 style={{ fontSize: 24, fontWeight: 600 }}>Cheap Products</h1>
			<p style={{ color: '#666', marginBottom: 16 }}>
				Enter a maximum price to find products at or below that price.
			</p>
			<form onSubmit={onSubmit} style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
				<label style={{ display: 'flex', flexDirection: 'column' }}>
					<span>Max Price</span>
					<input
						type="number"
						min="0"
						step="0.01"
						value={maxPrice}
						onChange={(e) => setMaxPrice(e.target.value)}
						style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
					/>
				</label>
				<label style={{ display: 'flex', flexDirection: 'column' }}>
					<span>Sort</span>
					<select
						value={sort}
						onChange={(e) => setSort(e.target.value as 'asc' | 'desc')}
						style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
					>
						<option value="desc">Price: High to Low</option>
						<option value="asc">Price: Low to High</option>
					</select>
				</label>
				<button type="submit" style={{ padding: '8px 12px', background: '#111', color: '#fff', borderRadius: 4, border: 'none' }}>
					Search
				</button>
			</form>

			<div style={{ marginTop: 16, minHeight: 24 }}>
				{loading && <span>Loading…</span>}
				{error && (
					<div style={{ color: '#b00020' }}>Error: {error}</div>
				)}
				{!loading && !error && items && items.length === 0 && (
					<div>No products found under the given price.</div>
				)}
			</div>

			{!loading && !error && items && items.length > 0 && (
				<div style={{ marginTop: 16 }}>
					<div style={{ marginBottom: 8 }}>Found {count} item{count !== 1 ? 's' : ''}:</div>
					<ul style={{ listStyle: 'none', padding: 0 }}>
						{items.map((item) => (
							<li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
								<span>{item.title}</span>
								<span>${item.price.toFixed(2)}</span>
							</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
} 