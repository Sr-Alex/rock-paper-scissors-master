const rulesModal = document.getElementById("rulesModal");
const rulesButton = document.getElementById("rulesButton");
const closeRulesButton = document.getElementById("closeRules");

rulesModal.style.display = "none";

rulesButton.addEventListener("click", toggleRules);
closeRulesButton.addEventListener("click", toggleRules);

function toggleRules() {
	console.log("click");
	if (!rulesButton || !rulesModal) return;

	let modalDisplay = rulesModal.style.display;

	modalDisplay != "none"
		? (rulesModal.style.display = "none")
		: (rulesModal.style.display = "block");
}
