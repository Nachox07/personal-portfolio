import Image from "next/image";
import Link from "next/link";
import InViewSection from "./in-view-section";
import { getCaseStudy } from "@/lib/case-studies";
import agenda from "@/public/case-studies/tardeo/card.webp";
import poster from "@/public/case-studies/extraction-evals/s06.webp";
import evals from "@/public/case-studies/extraction-evals/hero.webp";
import map from "@/public/case-studies/whisperland/map.webp";

const relatedStudies = [
	{
		slug: "whisperland",
		title: "Where it started",
		description: "Whisperland was a map of short-lived posts. Its AI engine became Tardeo.",
		image: map,
		imageClass: "w-9 sm:w-12",
	},
	{
		slug: "extraction-evals",
		title: "What didn’t replicate",
		description: "A prompt change cut false alarms in development. On later data, the two prompts tied.",
		image: evals,
		imageClass: "w-full",
	},
];

export default function SelectedWork() {
	const tardeo = getCaseStudy("tardeo");

	return (
		<InViewSection name="Work" id="work" labelledBy="work-title" className="scroll-mt-20 pb-20 sm:pb-28">
			<h2 id="work-title" className="mono-label flex items-center gap-4 text-ink after:h-px after:flex-1 after:bg-line">
				Selected work
			</h2>

			{tardeo && (
				<article className="mt-4 grid overflow-hidden border border-line bg-surface lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
					<div className="flex flex-col items-start justify-center p-5 sm:p-8 lg:py-10">
						<p className="mono-label normal-case tracking-normal text-accent">{tardeo.meta.title}</p>
						<h3 className="portfolio-story-title mt-3 text-[clamp(2rem,4.7vw,3.8rem)] leading-[0.98]">
							From a poster<br className="hidden lg:block" /> to a plan.
						</h3>
						<p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
							How I built an AI pipeline that turns event posters into a free daily agenda.
						</p>
						<Link href="/projects/tardeo" className="portfolio-story-link mt-3 sm:mt-4">
							Read the Tardeo case study <span aria-hidden>↗</span>
						</Link>
					</div>

					<figure className="portfolio-feature-media grid grid-cols-[minmax(0,4fr)_auto_minmax(0,7fr)] items-center gap-2 border-t border-line p-4 sm:gap-4 sm:p-7 lg:border-l lg:border-t-0">
						<div className="grid gap-2">
							<Image
								src={poster}
								alt="Example poster for an evening of boleros"
								sizes="(min-width: 640px) 160px, 110px"
								className="h-auto w-full rounded-sm shadow-md"
							/>
							<span className="font-mono text-[0.625rem] text-muted">Sample poster</span>
						</div>
						<span aria-hidden className="self-center text-sm text-accent sm:text-lg">→</span>
						<div className="grid gap-2">
							<Image
								src={agenda}
								alt="Tardeo home page showing the daily agenda’s city picker"
								sizes="(min-width: 640px) 300px, 200px"
								className="h-auto w-full rounded-sm shadow-md"
							/>
							<span className="font-mono text-[0.625rem] text-muted">Tardeo agenda</span>
						</div>
					</figure>
				</article>
			)}

			<ul className="mt-5 grid border-y border-line sm:grid-cols-2 sm:divide-x sm:divide-line">
				{relatedStudies.map(({ slug, title, description, image, imageClass }) => {
					const study = getCaseStudy(slug);
					if (!study) return null;

					return (
						<li key={slug} className="grid grid-cols-[minmax(0,1fr)_4.5rem] items-center gap-4 border-b border-line py-4 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_6rem] sm:border-b-0 sm:p-5 sm:first:pl-0 sm:last:pr-0">
							<div>
								<p className="font-mono text-[0.7rem] text-accent">{study.meta.title}</p>
								<h3 className="portfolio-story-title mt-1 text-[1.65rem] leading-[1.06] sm:text-[2rem]">
									<Link href={`/projects/${slug}`} className="hover:text-accent">
										{title} <span aria-hidden className="align-middle font-mono text-sm text-accent">↗</span>
									</Link>
								</h3>
								<p className="mt-1 max-w-[39ch] text-sm leading-relaxed text-muted">{description}</p>
							</div>
							<div aria-hidden className="grid min-h-20 place-items-center">
								<Image src={image} alt="" sizes="96px" className={`h-auto rounded-sm ${imageClass}`} />
							</div>
						</li>
					);
				})}
			</ul>
		</InViewSection>
	);
}
