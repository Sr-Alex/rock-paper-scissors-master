export const REGULAR_HANDS = {
	ROCK: "ROCK",
	PAPER: "PAPER",
	SCISSORS: "SCISSORS",
};

class HandModel {
	public defeatedBy: string[];
	public name: string;

	constructor(name: string, defeatedBy?: string[]) {
		this.name = name;
		this.defeatedBy = defeatedBy || [];
	}
}

export default HandModel;
