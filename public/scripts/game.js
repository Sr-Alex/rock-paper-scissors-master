import { GAME_EVENTS, sendHand, sendJoinRequest, socket } from "./io.js";
import {
	GAME_STATS,
	UpdateGamePlayers,
	domPaperButton,
	domRockButton,
	domScissorsButton,
	disableSelectionButtons,
	enableSelectionButtons,
	getGameStats,
	showSelectingPhase,
	showGameResultPhase,
} from "./gameDom.js";

let playerGameRoom = {};

socket.on(GAME_EVENTS.playerConnected, handleUpdate);
socket.on(GAME_EVENTS.responseUpdateRoom, handleUpdate);
socket.on(GAME_EVENTS.playerDisconnected, enableSelectionButtons);

socket.on(GAME_EVENTS.playerWon, handleGameResult);
socket.on(GAME_EVENTS.playersDraw, handleGameResult);

domPaperButton.onclick = () => handleHandSelection("PAPER");
domScissorsButton.onclick = () => handleHandSelection("SCISSORS");
domRockButton.onclick = () => handleHandSelection("ROCK");

function handleHandSelection(handName) {
	if (playerGameRoom.players.length < 2) return;

	disableSelectionButtons();

	sendHand(handName.toUpperCase());
}

function handleGameResult(gameResult) {
	if (!Object.hasOwn(gameResult, "playersHands")) return;

	const resultGameRoom = { players: gameResult.playersHands };
	playerGameRoom = resultGameRoom;

	UpdateGamePlayers(resultGameRoom.players);
	showGameResultPhase(gameResult);

	clearPlayersHands();
}

function handleUpdate(gameRoom) {
	UpdateGamePlayers(gameRoom.players);
	showSelectingPhase();

	playerGameRoom = gameRoom;
}

function clearPlayersHands() {
	playerGameRoom.players = playerGameRoom.players.map((p) => {
		return { ...p, hand: undefined };
	});
}

window.onload = () => {
	sendJoinRequest();
};
