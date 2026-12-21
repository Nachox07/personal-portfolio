"use client";

import Image from "next/image";
import { useSectionInView } from "@/lib/hooks";
import { experienceData } from "@/lib/data";
import nachoWebp from "@/public/nacho.webp";

export default function Intro() {
	const { ref } = useSectionInView("Home", 0.5);
	const current = experienceData[0];

	return (
		<section
			ref={ref}
			id="home"
			aria-labelledby="home-title"
			className="scroll-mt-24 pb-10 pt-9 sm:pb-12 sm:pt-14"
		>
			<p className="font-mono text-[0.7rem] leading-relaxed text-accent sm:text-xs">
				{current.role} at {current.company}
			</p>

			<div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 sm:mt-5 sm:gap-x-8">
				<h1 id="home-title" className="portfolio-name font-semibold">
					<span className="block">Nacho</span>
					<span className="block">González-Garilleti</span>
				</h1>
				<div className="portrait h-14 w-14 overflow-hidden rounded-sm ring-1 ring-ink/15 sm:h-36 sm:w-36">
					<Image
						src={nachoWebp}
						alt="Portrait of Nacho González-Garilleti"
						width={144}
						height={144}
						sizes="(min-width: 640px) 144px, 56px"
						preload
						className="h-full w-full object-cover"
					/>
				</div>
			</div>

			<p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:mt-7 sm:text-lg">
				I build AI agents that retrieve information and call tools, with a person approving every change.
			</p>

			<div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-6">
				<a
					href="#work"
					className="inline-flex min-h-[44px] items-center gap-3 bg-ink px-4 font-mono text-xs font-medium text-bg hover:bg-accent"
				>
					See my work <span aria-hidden>↓</span>
				</a>
				<a href="#contact" className="inline-flex min-h-[44px] items-center font-mono text-xs text-muted underline decoration-line underline-offset-4 hover:text-accent">
					Get in touch
				</a>
			</div>
		</section>
	);
}
