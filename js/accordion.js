const CTRL = "data-accordion-control";
const CONTENT = "data-accordion-content";

document.addEventListener("DOMContentLoaded", () => {
	const btns = document.querySelectorAll(`[${CTRL}]`);
	const contents = Array.from(document.querySelectorAll(`[${CONTENT}]`));

	for (const btn of btns) {
		const content = contents.find((c) => c.getAttribute(CONTENT) === btn.getAttribute(CTRL));
		if (!content) continue;

		btn.addEventListener("click", () => {
			content.classList.toggle("show");
			btn.classList.toggle("closed");
		});
	}
});
