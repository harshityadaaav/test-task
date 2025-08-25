import Link from 'next/link';
import React from 'react';

export default function HomePage() {
	return (
		<div style={{ padding: 24, maxWidth: 640, margin: '0 auto' }}>
			<h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 12 }}>Welcome</h1>
			<p style={{ color: '#666', marginBottom: 16 }}>
				This is a tiny demo. Browse cheap products by visiting the page below.
			</p>
			<Link href="/cheap" style={{ textDecoration: 'none' }}>
				<button type="button" style={{ padding: '10px 14px', background: '#111', color: '#fff', borderRadius: 4, border: 'none', cursor: 'pointer' }}>
					Go to Cheap Products
				</button>
			</Link>
		</div>
	);
} 