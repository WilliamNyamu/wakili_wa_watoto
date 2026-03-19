import React from "react";
import Memberstats from "./memberstats";

export default function Hero() {
	return (
		<section className="relative isolate overflow-hidden bg-linear-to-b from-slate-50 via-white to-gray-100 pt-24 pb-16 md:pt-32 md:pb-24">
			<div
				className="pointer-events-none absolute inset-0 opacity-55"
				style={{
					backgroundImage:
						"radial-gradient(circle at 1px 1px, rgba(15, 23, 42, 0.14) 1px, transparent 0)",
					backgroundSize: "22px 22px",
				}}
			/>
			<div className="relative z-10 container mx-auto px-4">
				<div className="flex flex-col items-center lg:flex-row lg:items-stretch">
					<div className="mb-10 w-full lg:mr-2 lg:mb-0 lg:w-1/2">
						<h1 className="mb-6 text-4xl leading-tight font-bold text-gray-900 md:text-5xl lg:text-6xl">
							Justice and Care <br />
							<span className="text-orange-500">for Every Child</span> <br />
						</h1>

						<p className="mb-8 max-w-xl text-lg text-gray-700 md:text-xl">
							Wakili wa Watoto provides legal support, advocacy, and awareness to
							protect children&apos;s rights and build safer futures for families and
							communities.
						</p>

						<Memberstats />

						<div className="flex flex-col gap-4 sm:flex-row">
							<a href="/" className="inline-block">
								<button className="w-full rounded-sm border-2 border-orange-400 bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-50 hover:text-black sm:w-auto">
									Join Us Today
								</button>
							</a>
						</div>
					</div>

					<div className="relative w-full lg:w-1/2 lg:self-stretch">
						<div className="relative h-full min-h-96 overflow-hidden rounded-lg shadow-xl">
							<div className="absolute inset-0 bg-linear-to-r from-orange-200/40 to-orange-500/25 mix-blend-multiply"></div>
							<img
								src="./child.jpg"
								alt="Children and advocates standing together"
								className="h-full w-full object-cover"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
