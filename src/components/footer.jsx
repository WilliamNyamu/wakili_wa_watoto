import React from "react";
import { FiHeart } from "react-icons/fi";

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-slate-200 bg-slate-50 py-8">
			<div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 text-sm text-slate-600 md:flex-row">
				<p className="font-medium text-slate-700">Wakili wa Watoto</p>
				<p className="flex items-center gap-2 text-center">
					Made with <FiHeart className="text-orange-500" aria-hidden="true" /> for children&apos;s justice and dignity.
				</p>
				<p className="text-slate-500">© {year} All rights reserved.</p>
			</div>
		</footer>
	);
}
