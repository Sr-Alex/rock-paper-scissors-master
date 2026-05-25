import type HandModel from "./handModel.js";

class Player {
	id: string;
	name: string;
	hand: HandModel | undefined;
	score: number;

	constructor(id: string, name: string) {
		this.id = id;
		this.name = name;
		this.hand = undefined;
		this.score = 0;
	}

	public SetHand(hand: HandModel | undefined): void {
		this.hand = hand;
	}
}

export default Player;
