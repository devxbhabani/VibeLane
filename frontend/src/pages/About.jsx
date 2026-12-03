import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
	Compass,
	Layers,
	Scissors,
	Globe,
	Sparkles,
	ArrowUpRight,
} from "lucide-react";

function About() {
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		window.scrollTo(0, 0);
		const timer = setTimeout(() => {
			setIsLoaded(true);
		}, 100);
		return () => clearTimeout(timer);
	}, []);

	const chapters = [
		{
			id: "01",
			title: "The Philosophy",
			icon: <Compass className="w-5 h-5 text-[#EDE4DD]/80" />,
			summary: "Editorial brutalism shaped for everyday movement.",
			details: [
				"VibeLane was born out of a simple tension: modern streetwear often trades structural discipline for fleeting noise. We build silhouettes that strip away excess and let proportion, fabric weight, and attitude speak first.",
				"Inspired by Swiss typographic systems and raw architectural concrete, every piece is designed to feel deliberate—whether worn solo on concrete streets or layered inside nocturnal studio spaces.",
			],
		},
		{
			id: "02",
			title: "Form & Materiality",
			icon: <Scissors className="w-5 h-5 text-[#EDE4DD]/80" />,
			summary: "Heavyweight textiles, tactile finishes, zero compromise.",
			details: [
				"From structured 400GSM French terry and crisp technical nylons to washed canvas outerwear and minimal utility packs, our archive balances durability with sculptural drape.",
				"Every garment undergoes small-batch pattern calibration and dual-angle visual archiving so what you inspect digitally matches the exact garment in hand.",
			],
		},
		{
			id: "03",
			title: "Crafted From Kolkata",
			icon: <Globe className="w-5 h-5 text-[#EDE4DD]/80" />,
			summary: "Rooted in heritage craftsmanship, built for a global grid.",
			details: [
				"Operating out of Kolkata, West Bengal, VibeLane bridges India's rich textile lineage with contemporary global silhouettes and independent creative direction.",
				"Created by devxbhabani with equal parts technical engineering and creative rebellion, our storefront treats digital commerce as an interactive lookbook rather than a catalog.",
			],
		},
		{
			id: "04",
			title: "The Archive Standard",
			icon: <Layers className="w-5 h-5 text-[#EDE4DD]/80" />,
			summary: "Curated seasonal drops over disposable mass cycles.",
			details: [
				"Instead of endless fast-fashion turnover, VibeLane releases focused numbered archives. Each drop is indexed, serialized, and produced in intentional quantities.",
				"When a piece leaves the active floor, it stays documented in our visual lineage—preserving the story of every silhouette we ship.",
			],
		},
	];

	const pillars = [
		{
			label: "01 / Silhouette",
			value: "Architectural Drop",
			desc: "Boxy shoulders, articulated seams, and balanced proportions engineered for daily wear.",
		},
		{
			label: "02 / Identity",
			value: "Unapologetic Tone",
			desc: "Monochrome depth anchored by warm bone (#EDE4DD) and sharp crimson accents.",
		},
		{
			label: "03 / Experience",
			value: "Kinetic Storefront",
			desc: "Inertial motion, dual-angle previews, and frictionless checkout built from scratch.",
		},
	];

	return (
		<div className="min-h-screen flex flex-col bg-black text-[#EDE4DD] selection:bg-[#f31919dc] selection:text-white">
			{/* Main Editorial Container with top padding for global fixed Navbar */}
			<main className="flex-1 w-full max-w-6xl mx-auto px-6 md:px-12 pt-28 md:pt-36 pb-16 md:pb-24">
				{/* Hero Header */}
				<div className="space-y-6">
					<div className="inline-flex items-center gap-2 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[#EDE4DD] bg-white/5 border border-white/10 rounded-full">
						<Sparkles className="w-3.5 h-3.5 text-zinc-300" />
						<span>Studio Dossier — Est. 2026</span>
					</div>

					<h1
						className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] uppercase leading-[0.9] text-[#EDE4DD]"
						style={{
							fontFamily: "'Inter Tight', -apple-system, sans-serif",
						}}
					>
						About <br />
						<span className="text-zinc-600">VibeLane</span>
					</h1>

					<p className="max-w-2xl text-base md:text-lg text-zinc-400 font-normal leading-relaxed pt-2">
						An independent fashion &amp; lifestyle archive redefining
						day-to-day apparel through brutalist clarity, tactile fabrics,
						and relentless attention to form.
					</p>

					<div
						className={`w-full h-0.5 bg-[#EDE4DD] mt-10 origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
							isLoaded ? "scale-x-100" : "scale-x-0"
						}`}
					/>
				</div>

				{/* Studio Metadata Strip */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-b border-white/10 text-xs font-mono uppercase tracking-wider text-zinc-400">
					<div>
						<span className="text-zinc-600 block mb-1">Founded</span>
						<span className="text-white font-medium">2026 Archive</span>
					</div>
					<div>
						<span className="text-zinc-600 block mb-1">Studio Base</span>
						<span className="text-white font-medium">Kolkata, India</span>
					</div>
					<div>
						<span className="text-zinc-600 block mb-1">Direction</span>
						<span className="text-white font-medium">
							Editorial Streetwear
						</span>
					</div>
					<div>
						<span className="text-zinc-600 block mb-1">Creator</span>
						<span className="text-white font-medium">devxbhabani</span>
					</div>
				</div>

				{/* Core Pillars Highlight Grid */}
				<section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-14 border-b border-white/10">
					{pillars.map((pillar, idx) => (
						<motion.div
							key={pillar.label}
							initial={{ opacity: 0, y: 24 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{
								duration: 0.6,
								delay: idx * 0.1,
								ease: [0.16, 1, 0.3, 1],
							}}
							className="bg-[#101010] border border-white/5 hover:border-white/15 p-6 rounded-sm transition-colors flex flex-col justify-between gap-4"
						>
							<span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
								{pillar.label}
							</span>
							<div className="space-y-2">
								<h2
									className="text-2xl font-extrabold tracking-tight text-white uppercase"
									style={{
										fontFamily:
											"'Inter Tight', -apple-system, sans-serif",
									}}
								>
									{pillar.value}
								</h2>
								<p className="text-sm text-zinc-400 leading-relaxed">
									{pillar.desc}
								</p>
							</div>
						</motion.div>
					))}
				</section>

				{/* Editorial Narrative Chapters */}
				<div className="py-16 space-y-16">
					{chapters.map((chapter) => (
						<motion.article
							key={chapter.id}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-80px" }}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start transition-all duration-300"
						>
							{/* Chapter Number & Title */}
							<div className="md:col-span-4 flex items-start gap-4">
								<span className="text-2xl md:text-3xl font-mono font-bold text-zinc-700 group-hover:text-zinc-400 transition-colors">
									{chapter.id}
								</span>
								<div className="space-y-1">
									<div className="flex items-center gap-2">
										{chapter.icon}
										<h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
											{chapter.title}
										</h2>
									</div>
									<p className="text-xs text-zinc-500 font-mono">
										{chapter.summary}
									</p>
								</div>
							</div>

							{/* Chapter Narrative Box */}
							<div className="md:col-span-8 bg-[#101010] p-6 md:p-8 rounded-sm border border-white/5 space-y-4 hover:border-white/15 transition-all">
								<ul className="space-y-4">
									{chapter.details.map((paragraph, idx) => (
										<li
											key={idx}
											className="flex items-start gap-3 text-sm md:text-base text-zinc-300 leading-relaxed"
										>
											<span className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2.5 shrink-0" />
											<span>{paragraph}</span>
										</li>
									))}
								</ul>
							</div>
						</motion.article>
					))}
				</div>

				{/* Bottom CTA Banner */}
				<div className="mt-8 p-8 md:p-10 rounded-sm bg-[#121212] border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
					<div className="space-y-2">
						<h3
							className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase"
							style={{
								fontFamily: "'Inter Tight', -apple-system, sans-serif",
							}}
						>
							Explore Collection ©26
						</h3>
						<p className="text-sm text-zinc-400 max-w-xl">
							Step into the current lookbook and inspect every silhouette,
							texture, and piece in the VibeLane archive.
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-3">
						<Link
							to="/"
							className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest font-mono font-semibold bg-[#EDE4DD] text-black hover:bg-white transition-colors rounded-xs whitespace-nowrap"
						>
							<span>View Lookbook</span>
							<ArrowUpRight className="w-4 h-4" />
						</Link>
						<a
							href="https://devxbhabani.vercel.app/"
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest font-mono font-semibold border border-white/15 text-[#EDE4DD] hover:border-white/40 transition-colors rounded-xs whitespace-nowrap"
						>
							<span>Studio Contact</span>
						</a>
					</div>
				</div>
			</main>
		</div>
	);
}

export default About;
