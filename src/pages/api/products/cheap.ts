import type { NextApiRequest, NextApiResponse } from 'next';
import path from 'path';
import { promises as fs } from 'fs';

interface RawProduct {
	id: string;
	title: string;
	price: string;
}

interface ProductItem {
	id: string;
	title: string;
	price: number;
}

interface SuccessResponse {
	success: true;
	items: ProductItem[];
	count: number;
}

interface ErrorResponse {
	success: false;
	message: string;
}

type ResponseData = SuccessResponse | ErrorResponse;

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
	try {
		if (req.method !== 'GET') {
			res.setHeader('Allow', 'GET');
			return res.status(405).json({ success: false, message: 'Method not allowed' });
		}

		const maxParam = Array.isArray(req.query.maxPrice) ? req.query.maxPrice[0] : req.query.maxPrice;
		const sortParam = Array.isArray(req.query.sort) ? req.query.sort[0] : req.query.sort;

		const max = Number(maxParam);
		const isValidMax = Number.isFinite(max) && max > 0;
		if (!maxParam || !isValidMax) {
			return res.status(400).json({ success: false, message: 'maxPrice must be a positive number' });
		}

		const sort = sortParam === 'asc' ? 'asc' : sortParam === 'desc' ? 'desc' : 'desc';

		const filePath = path.join(process.cwd(), 'backend', 'data', 'products.json');
		const fileContent = await fs.readFile(filePath, 'utf8');
		const raw: RawProduct[] = JSON.parse(fileContent);

		const items: ProductItem[] = raw
			.map((p) => ({ id: p.id, title: p.title, price: Number(p.price) }))
			.filter((p) => Number.isFinite(p.price))
			.filter((p) => p.price <= max);

		items.sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));

		return res.status(200).json({ success: true, items, count: items.length });
	} catch (_err) {
		return res.status(500).json({ success: false, message: 'Unexpected server error' });
	}
} 