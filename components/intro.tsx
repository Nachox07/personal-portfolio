"use client";

import Knot from "./knot";
import Image from "next/image";
import { useSectionInView } from "@/lib/hooks";
import { experienceData } from "@/lib/data";
import nachoWebp from "@/public/nacho.webp";

export default function Intro() {
	const { ref } = useSectionInView("Home", 0.5);
	const current = experienceData[0];

	return (
		<section ref={ref} id="home" aria-labelledby="home-title" className="intro scroll-mt-24">
			<div className="identity">
				<div className="portrait">
					<Image src={nachoWebp} alt="Portrait of Nacho González-Garilleti"
						width={52} height={52} preload className="h-full w-full object-cover" />
				</div>
				<p>{current.role} at {current.company}</p>
			</div>
			<h1 id="home-title">Nacho<br />González-Garilleti<span>.</span></h1>
			<p className="intro-copy">
				I build AI agents that retrieve information and call tools, with a person approving every change.
			</p>
			<div className="intro-links">
				<a href="#work">See my work <span aria-hidden>↓</span></a>
				<a href="#contact">Get in touch <span aria-hidden>↗</span></a>
			</div>
			<Knot />
		</section>
	);
}
