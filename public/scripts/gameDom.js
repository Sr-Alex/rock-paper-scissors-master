import { socket } from "./io.js";
import {
	createElement,
	createTextElement,
	render,
	updateElement,
} from "./virtualDom.js";

export const GAME_STATS = {
	gameNotRunning: "The game is paused...",
	ShowingHands: "Click to the next round!",
	waitingOtherPlayer: "Waiting for other player...",
	waitingPlayerHand: "Waiting player hand...",
};

const GAME_RESULTS = {
	draw: "DRAW!",
	youWon: "YOU WON!",
	youLose: "YOU LOSE!",
};

const HAND_CLASSES = {
	"ROCK": "hand-rock",
	"PAPER": "hand-paper",
	"SCISSORS": "hand-scissors",
};

const domSelectingPhase = document.getElementById("selectingPhase");
const domGameResultPhase = document.getElementById("gameResultPhase");

const domGameResultText = document.getElementById("gameResult");
const domGameResultHands = document
	.getElementById("gameResultHands")
	.getElementsByClassName("hand-button");

const domPlayersContainer = document.getElementById("players");
const domGameStatsContainer = document.getElementById("gameStats");

export const domPaperButton = document.getElementById("paperHand");
export const domScissorsButton = document.getElementById("scissorsHand");
export const domRockButton = document.getElementById("rockHand");

let player1Elem = generatePlayerElem();
let scoresElem = generateScoresElem();
let player2Elem = generatePlayerElem();
let gameStatsElem = generateGameStatsElem(GAME_STATS.waitingOtherPlayer);

let gameResultElem = generateGameResult();

const domPlayer1 = render(player1Elem, domPlayersContainer);
const domScores = render(scoresElem, domPlayersContainer);
const domPlayer2 = render(player2Elem, domPlayersContainer);
const domGameStats = render(gameStatsElem, domGameStatsContainer);

export function UpdateGamePlayers(players) {
	updatePlayersDom(players);
	updateGameStatsDom(getGameStats(players));
}

export function getGameStats(players) {
	if (players.length < 2) {
		return GAME_STATS.waitingOtherPlayer;
	} else if (Array.from(players).some((p) => !p.hand)) {
		return GAME_STATS.waitingPlayerHand;
	}

	return GAME_STATS.ShowingHands;
}

export function showSelectingPhase() {
	domGameResultPhase.style.display = "none";
	domSelectingPhase.style.display = "block";

	domGameResultPhase.onclick = undefined;
}

function swapToSelectionPhase() {
	showSelectingPhase();
	enableSelectionButtons();
	updateGameStatsDom(GAME_STATS.waitingPlayerHand);
}

export function showGameResultPhase(gameResult) {
	domSelectingPhase.style.display = "none";
	domGameResultPhase.style.display = "flex";

	updateGameResult(gameResult);
	domGameResultPhase.onclick = swapToSelectionPhase;
}

export function disableSelectionButtons() {
	domPaperButton.disabled = true;
	domScissorsButton.disabled = true;
	domRockButton.disabled = true;
}

export function enableSelectionButtons() {
	domPaperButton.disabled = false;
	domScissorsButton.disabled = false;
	domRockButton.disabled = false;
}

function generatePlayerElem(player = {}) {
	return createElement("h3", {
		title: player.nickName || "",
		innerText: player.nickName || "",
	});
}

function generateScoresElem(scores = []) {
	return createElement("span", {
		innerText: `${scores.at(0) || 0} | ${scores.at(1) || 0}`,
	});
}
function generateGameStatsElem(stats = {}) {
	return createElement("p", {
		innerText: stats || "",
	});
}

function generateGameResult(winnerId = "") {
	const elem = createElement("h2", { innerText: GAME_RESULTS.draw });
	if (!winnerId.trim()) return elem;

	return winnerId == socket.id
		? { ...elem, props: { innerText: GAME_RESULTS.youWon } }
		: { ...elem, props: { innerText: GAME_RESULTS.youLose } };
}

function generateGameResultHand(handName) {
	const elem = createElement("figure", { className: "hand-button" });
	const hand = HAND_CLASSES[handName.toUpperCase()];

	elem.props.className += hand ? " " + hand : "";
	return elem;
}

function updatePlayersDom(players = []) {
	const [newPlayer1, newPlayer2] = players.map((p) => {
		if (p) return generatePlayerElem(p);
		return generatePlayerElem();
	});
	const newScores = generateScoresElem(players.map((p) => p.score));

	updateElement(domPlayer1, player1Elem, newPlayer1?.props);
	updateElement(domScores, scoresElem, newScores?.props);
	updateElement(domPlayer2, player1Elem, newPlayer2?.props);

	player1Elem = newPlayer1;
	scoresElem = newScores;
	player2Elem = newPlayer2;
}

function updateGameStatsDom(stats) {
	const newGameStatsElem = generateGameStatsElem(stats);

	updateElement(domGameStats, gameStatsElem, newGameStatsElem.props);
	gameStatsElem = newGameStatsElem;
}

function updateGameResult(gameResult) {
	const newGameResultElem = generateGameResult(gameResult.winnerId);

	updateElement(
		domGameResultText,
		gameResultElem.props,
		newGameResultElem.props,
	);

	gameResult.playersHands.forEach((player, i) => {
		updateElement(
			domGameResultHands[i],
			{},
			generateGameResultHand(player.hand).props,
		);
	});

	gameResultElem = newGameResultElem;
}
