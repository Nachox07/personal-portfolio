"use client";

import { useEffect, useRef } from "react";

// A trefoil with a circular cross-section. Each ring is perpendicular to
// the curve so the tube stays round as it bends.
function ring(t: number) {
	const radius = 2 + Math.cos(3 * t);
	const slope = -3 * Math.sin(3 * t);
	const cos = Math.cos(2 * t);
	const sin = Math.sin(2 * t);
	const dx = slope * cos - 2 * radius * sin;
	const dy = slope * sin + 2 * radius * cos;
	const dz = 3 * Math.cos(3 * t);
	const flat = Math.hypot(dx, dy);
	const length = Math.hypot(flat, dz);
	return Array.from({ length: 48 }, (_, index) => {
		const angle = index * Math.PI / 24;
		const u = 0.62 * Math.cos(angle);
		const v = 0.62 * Math.sin(angle) / length;
		return [
			radius * cos - (u * dy + v * dx * dz) / flat,
			radius * sin + (u * dx - v * dy * dz) / flat,
			Math.sin(3 * t) + v * flat,
		];
	});
}

export default function Knot() {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current!;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const rings = Array.from({ length: 196 }, (_, i) => ring(i * Math.PI / 98));
		let yaw = -0.22;
		let pitch = 0.52;
		let frame = 0;
		let lastX = 0;
		let lastY = 0;
		function draw() {
			const size = canvas.clientWidth;
			if (!size || !ctx) return;
			const ratio = Math.min(window.devicePixelRatio, 2);
			canvas.width = canvas.height = size * ratio;
			const scale = canvas.width / 8;
			ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
			ctx.rotate(-0.4);
			ctx.strokeStyle = getComputedStyle(canvas).color;
			ctx.fillStyle = getComputedStyle(document.body).backgroundColor;
			ctx.lineWidth = 1.25 / scale * ratio;
			const cy = Math.cos(yaw), sy = Math.sin(yaw);
			const cp = Math.cos(pitch), sp = Math.sin(pitch);
			const projected = rings.map(points => points.map(([x, y, z]) => {
				const depth = z * cy - x * sy;
				return [x * cy + z * sy, y * cp - depth * sp, y * sp + depth * cp];
			}));
			projected.sort((a, b) => a[0][2] + a[24][2] - b[0][2] - b[24][2]);
			for (const points of projected) {
				ctx.beginPath();
				for (const [x, y] of points) ctx.lineTo(x, y);
				ctx.closePath();
				ctx.fill();
				ctx.stroke();
			}
		}
		function refresh() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(draw);
		}
		function startDrag(event: PointerEvent) {
			canvas.setPointerCapture(event.pointerId);
			lastX = event.clientX;
			lastY = event.clientY;
		}
		function drag(event: PointerEvent) {
			if (!canvas.hasPointerCapture(event.pointerId)) return;
			yaw += (event.clientX - lastX) / 110;
			pitch -= (event.clientY - lastY) / 110;
			lastX = event.clientX;
			lastY = event.clientY;
			refresh();
		}
		function rotate(event: KeyboardEvent) {
			if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(event.key)) return;
			event.preventDefault();
			if (event.key === "Home") {
				yaw = -0.22;
				pitch = 0.52;
			}
			if (event.key === "ArrowLeft") yaw -= 0.2;
			if (event.key === "ArrowRight") yaw += 0.2;
			if (event.key === "ArrowUp") pitch += 0.2;
			if (event.key === "ArrowDown") pitch -= 0.2;
			refresh();
		}
		function onTransition(event: TransitionEvent) {
			if (event.target === document.body) refresh();
		}
		const resize = new ResizeObserver(refresh);
		resize.observe(canvas);
		const theme = new MutationObserver(refresh);
		theme.observe(document.documentElement, { attributes: true });
		canvas.addEventListener("pointerdown", startDrag);
		canvas.addEventListener("pointermove", drag);
		canvas.addEventListener("keydown", rotate);
		document.body.addEventListener("transitionend", onTransition);
		return () => {
			resize.disconnect();
			theme.disconnect();
			cancelAnimationFrame(frame);
			canvas.removeEventListener("pointerdown", startDrag);
			canvas.removeEventListener("pointermove", drag);
			canvas.removeEventListener("keydown", rotate);
			document.body.removeEventListener("transitionend", onTransition);
		};
	}, []);

	return (
		<figure className="knot">
			<canvas ref={ref} tabIndex={0} role="group"
				aria-label="Trefoil knot. Drag or use arrow keys to rotate. Home resets the view."
			/>
			<figcaption>↔ Drag to rotate</figcaption>
		</figure>
	);
}
