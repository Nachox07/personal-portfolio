"use client";

import { useState } from "react";
import Image from "next/image";
import poster from "@/public/case-studies/extraction-evals/s06.webp";

export default function EventDemo() {
	const [showPoster, setShowPoster] = useState(false);
	return (
		<div className="event-demo">
			<div role="group" aria-label="Example event" className="demo-controls">
				<button aria-pressed={showPoster} onClick={() => setShowPoster(true)}>Poster</button>
				<button aria-pressed={!showPoster} onClick={() => setShowPoster(false)}>Listing</button>
			</div>
			<div aria-live="polite" className="demo-art">
				{showPoster ? (
					<Image src={poster} alt="Sample poster. Noche de Boleros con Act Y, viernes 2 de octubre, 21:30."
						width={200} height={200} />
				) : (
					<div className="record-sleeve" lang="es">
						<div className="vinyl" aria-hidden />
						<div className="ticket">
							<div>VIE 02 OCT <span>21:30</span></div>
							<strong>Noche de<br />Boleros</strong>
							<p>con Act Y</p>
							<div className="barcode" aria-hidden />
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
