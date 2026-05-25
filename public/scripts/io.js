import { Manager } from "https://cdn.socket.io/4.8.3/socket.io.esm.min.js";

const manager = new Manager("http://localhost:3000/");
export const socket = manager.socket("/game");

export const GAME_EVENTS = {
	requestJoin: "request_join",
	requestFailed: "request_failed",

	sendPlayerHand: "send_player_hand",

	requestUpdateRoom: "request_update_room",
	requestAllRooms: "request_rooms",

	responseAllRooms: "got_all_rooms",
	responseUpdateRoom: "got_updated_room",

	playerConnected: "player_connected",
	playerDisconnected: "player_disconnected",
	playerHasJoined: "player_has_joined",

	playerWon: "player_won",
	playersDraw: "players_draw",
};

socket.on("connect", () => {
	requestRooms();
});

socket.on(GAME_EVENTS.playerConnected, (data) => {
	// console.log(data);
});

socket.on(GAME_EVENTS.playerHasJoined, (data) => {
	console.log("A player has joined");
	sendRequestUpdateRoom();
});

socket.on(GAME_EVENTS.playerDisconnected, () => {
	socket.emit(GAME_EVENTS.requestUpdateRoom);
	console.log("A player left the game");
});

socket.on(GAME_EVENTS.responseAllRooms, (data) => {
	// console.log(data);
});

socket.on(GAME_EVENTS.responseUpdateRoom, (data) => {
	// console.log(data);
});

socket.on(GAME_EVENTS.requestFailed, (err) => {
	returnToHomePage();
	console.error(err);
});

socket.on("disconnect", () => {
	console.log("Socket disconnected");
});

function returnToHomePage() {
	window.location.replace("http://localhost:3000/index.html");
}
export function sendJoinRequest() {
	socket.emit(GAME_EVENTS.requestJoin, "player");
}

export function sendRequestUpdateRoom() {
	socket.emit(GAME_EVENTS.requestUpdateRoom);
}

export function sendHand(handName) {
	socket.emit(GAME_EVENTS.sendPlayerHand, handName);
}

export function requestRooms() {
	socket.emit(GAME_EVENTS.requestAllRooms);
}

export function deletePlayer() {
	localStorage.clear();
}
