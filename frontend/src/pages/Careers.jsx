import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
	Briefcase,
	Code2,
	Palette,
	Camera,
	Scissors,
	ArrowUpRight,
	Mail,
	MapPin,
	Clock,
} from "lucide-react";

const ROLES = [
	{
		id: "01",
		title: "Senior Pattern & Garment Technologist",
		department: "Atelier",
		location: "Kolkata, IN",
		type: "Full-Time · Studio",
		icon: <Scissors className="w-5 h-5 text-[#EDE4DD]/80" />,
		summary:
			"Architect boxy outerwear silhouettes, calibrate 400GSM jersey fits, and oversee small-batch atelier grading.",
		requirements: [
			"4+ years constructing heavyweight streetwear, technical outerwear, or tailored utilitarian silhouettes.",
			"Deep mastery of fabric shrinkage tolerances, seam reinforcement, and physical sample fittings.",
			"Ability to translate raw moodboards into production-ready tech packs and grading specs.",
		],
	},
	{
		id: "02",
		title: "Full-Stack Creative Engineer",
		department: "Engineering",
		location: "Remote / Kolkata",
		type: "Full-Time · Hybrid",
		icon: <Code2 className="w-5 h-5 text-[#EDE4DD]/80" />,
		summary:
			"Build fluid 60FPS editorial commerce interfaces with React 19, Framer Motion, Lenis, and resilient Node/PostgreSQL APIs.",
		requirements: [
			"Strong command of React, Tailwind CSS, kinetic micro-interactions, and performance profiling.",
			"Production experience with Node.js, PostgreSQL (Supabase), Redis caching, and RESTful security.",
			"Sharp eye for typography, Swiss grid discipline, and brutalist layout craft.",
		],
	},
	{
		id: "03",
		title: "Editorial Art Director & Stylist",
		department: "Editorial",
		location: "Kolkata / Mumbai",
		type: "Full-Time · On-Site",
		icon: <Camera className="w-5 h-5 text-[#EDE4DD]/80" />,
		summary:
			"Direct dual-angle lookbook shoots, nocturnal campaign visuals, and the monochrome visual language of Archive ©26.",
		requirements: [
			"Portfolio demonstrating stark lighting, raw concrete set direction, and contemporary fashion styling.",
			"Experience directing photographers, models, and post-production colorists under tight drop schedules.",
			"Understanding of digital lookbook pacing across mobile and ultra-wide viewports.",
		],
	},
	{
		id: "04",
		title: "Brand & Typography Designer",
		department: "Design",
		location: "Remote",
		type: "Contract / Full-Time",
		icon: <Palette className="w-5 h-5 text-[#EDE4DD]/80" />,
		summary:
			"Shape packaging systems, woven garment labels, digital motion posters, and Swiss-inspired visual artifacts.",
		requirements: [
			"Obsessive precision with Neo-Grotesque typography, grid systems, and high-contrast print aesthetics.",
			"Experience creating physical unboxing collateral, hangtags, and kinetic web visual assets.",
			"Fluency in Figma and motion prototyping workflows.",
		],
	},
];

const DEPARTMENTS = ["All", "Atelier", "Engineering", "Editorial", "Design"];

const VALUES = [
	{
		label: "01 / Craft First",
		title: "Obsess Over Detail",
		desc: "From millimeter grid margins to double-stitched seams, mediocrity never ships.",
	},
	{
		label: "02 / High Ownership",
		title: "Zero Bureaucracy",
		desc: "Small autonomous pods where builders and designers take ideas straight from sketch to drop.",
	},
	{
		label: "03 / Creative Rebellion",
		title: "Question The Default",
		desc: "We reject cookie-cutter e-commerce templates and disposable seasonal trends alike.",
	},
];

function Careers() {
	const [isLoaded, setIsLoaded] = useState(false);
	const [activeDept, setActiveDept] = useState("All");

	useEffect(() => {
		window.scrollTo(0, 0);
		const timer = setTimeout(() => {
			setIsLoaded(true);
		}, 100);
		return () => clearTimeout(timer);
	}, []);

	const filteredRoles =
		activeDept === "All"
			? ROLES
			: ROLES.filter((role) => role.department === activeDept);

	return (
		<div className="min-h-screen flex flex-col bg-black text-[#EDE4DD] selection:bg-[#f31919dc] selection:text-white">
			{/* Main Container with top padding for fixed global Navbar */}
			<main className="flex-1 w-full max-w-6xl mx-auto px-6 md:px-12 pt-28 md:pt-36 pb-16 md:pb-24">
				{/* Hero Header */}
				<div className="space-y-6">
					<div className="inline-flex items-center gap-2 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[#EDE4DD] bg-white/5 border border-white/10 rounded-full">
						<Briefcase className="w-3.5 h-3.5 text-zinc-300" />
						<span>Studio Recruitment — ©26 Cohort</span>
					</div>

					<h1
						className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] uppercase leading-[0.9] text-[#EDE4DD]"
						style={{
							fontFamily: "'Inter Tight', -apple-system, sans-serif",
						}}
					>
						Careers <br />
						<span className="text-zinc-600">At VibeLane</span>
					</h1>

					<p className="max-w-2xl text-base md:text-lg text-zinc-400 font-normal leading-relaxed pt-2">
						We are assembling an independent collective of pattern makers,
						creative engineers, and visual directors shaping the future of
						brutalist fashion and digital commerce.
					</p>

					<div
						className={`w-full h-0.5 bg-[#EDE4DD] mt-10 origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
							isLoaded ? "scale-x-100" : "scale-x-0"
						}`}
					/>
				</div>

				{/* Recruitment Metadata Strip */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-b border-white/10 text-xs font-mono uppercase tracking-wider text-zinc-400">
					<div>
						<span className="text-zinc-600 block mb-1">Studio Hub</span>
						<span className="text-white font-medium">Kolkata, India</span>
					</div>
					<div>
						<span className="text-zinc-600 block mb-1">Work Model</span>
						<span className="text-white font-medium">
							Hybrid &amp; Studio
						</span>
					</div>
					<div>
						<span className="text-zinc-600 block mb-1">Open Roles</span>
						<span className="text-white font-medium">
							0{ROLES.length} Active Positions
						</span>
					</div>
					<div>
						<span className="text-zinc-600 block mb-1">Talent Desk</span>
						<span className="text-white font-medium">
							careers@vibelane.com
						</span>
					</div>
				</div>

				{/* Studio Culture / Values */}
				<section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-14 border-b border-white/10">
					{VALUES.map((item, idx) => (
						<motion.div
							key={item.label}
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
								{item.label}
							</span>
							<div className="space-y-2">
								<h2
									className="text-2xl font-extrabold tracking-tight text-white uppercase"
									style={{
										fontFamily:
											"'Inter Tight', -apple-system, sans-serif",
									}}
								>
									{item.title}
								</h2>
								<p className="text-sm text-zinc-400 leading-relaxed">
									{item.desc}
								</p>
							</div>
						</motion.div>
					))}
				</section>

				{/* Department Filter Bar */}
				<div className="pt-14 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10">
					<div className="text-xs font-mono uppercase tracking-widest text-zinc-400">
						Open Positions ({filteredRoles.length})
					</div>
					<div className="flex flex-wrap items-center gap-2">
						{DEPARTMENTS.map((dept) => {
							const active = activeDept === dept;
							return (
								<button
									key={dept}
									type="button"
									onClick={() => setActiveDept(dept)}
									className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-widest rounded-xs border transition-all cursor-pointer ${
										active
											? "bg-[#EDE4DD] text-black border-[#EDE4DD] font-semibold"
											: "bg-transparent text-zinc-400 border-white/10 hover:border-white/30 hover:text-white"
									}`}
								>
									{dept}
								</button>
							);
						})}
					</div>
				</div>

				{/* Open Roles List */}
				<div className="py-12 space-y-14">
					{filteredRoles.map((role) => (
						<motion.article
							key={role.id}
							initial={{ opacity: 0, y: 28 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-60px" }}
							transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
							className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start"
						>
							{/* Left Column: Index & Role Meta */}
							<div className="md:col-span-4 flex items-start gap-4">
								<span className="text-2xl md:text-3xl font-mono font-bold text-zinc-700 group-hover:text-zinc-400 transition-colors">
									{role.id}
								</span>
								<div className="space-y-2.5">
									<div className="flex items-start gap-2">
										<span className="mt-1 shrink-0">{role.icon}</span>
										<h2 className="text-xl md:text-2xl font-bold tracking-tight text-white leading-snug">
											{role.title}
										</h2>
									</div>
									<div className="flex flex-wrap gap-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
										<span className="inline-flex items-center gap-1">
											<MapPin className="w-3 h-3" />
											{role.location}
										</span>
										<span className="inline-flex items-center gap-1">
											<Clock className="w-3 h-3" />
											{role.type}
										</span>
									</div>
									<p className="text-xs text-zinc-400 font-mono leading-relaxed">
										{role.summary}
									</p>
								</div>
							</div>

							{/* Right Column: Requirements & Apply Trigger */}
							<div className="md:col-span-8 bg-[#101010] p-6 md:p-8 rounded-sm border border-white/5 space-y-6 hover:border-white/15 transition-all">
								<ul className="space-y-3">
									{role.requirements.map((req, idx) => (
										<li
											key={idx}
											className="flex items-start gap-3 text-sm md:text-base text-zinc-300 leading-relaxed"
										>
											<span className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2.5 shrink-0" />
											<span>{req}</span>
										</li>
									))}
								</ul>

								<div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
									<span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
										Dept // {role.department}
									</span>
									<a
										href={`mailto:careers@vibelane.com?subject=${encodeURIComponent(
											`Application: ${role.title} (${role.id})`,
										)}`}
										className="inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-widest font-mono font-semibold bg-[#EDE4DD] text-black hover:bg-white transition-colors rounded-xs"
									>
										<span>Apply For Role</span>
										<ArrowUpRight className="w-3.5 h-3.5" />
									</a>
								</div>
							</div>
						</motion.article>
					))}
				</div>

				{/* Spontaneous / Portfolio Application Banner */}
				<div className="mt-8 p-8 md:p-10 rounded-sm bg-[#121212] border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
					<div className="space-y-2">
						<h3 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
							<Mail className="w-5 h-5 text-[#EDE4DD]" />
							Don&apos;t see your exact craft listed?
						</h3>
						<p className="text-sm text-zinc-400 max-w-xl">
							Send your portfolio, GitHub, or lookbook work directly to
							our studio. Exceptional makers always have a seat at
							VibeLane.
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-3">
						<a
							href="mailto:careers@vibelane.com?subject=Open%20Portfolio%20Submission%20-%20VibeLane"
							className="px-6 py-3 text-xs uppercase tracking-widest font-mono font-semibold bg-[#EDE4DD] text-black hover:bg-white transition-colors rounded-xs whitespace-nowrap"
						>
							Send Open Application
						</a>
						<Link
							to="/about"
							className="px-6 py-3 text-xs uppercase tracking-widest font-mono font-semibold border border-white/15 text-[#EDE4DD] hover:border-white/40 transition-colors rounded-xs whitespace-nowrap"
						>
							About Studio
						</Link>
					</div>
				</div>
			</main>
		</div>
	);
}

export default Careers;
