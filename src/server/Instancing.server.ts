import { Players } from "@rbxts/services";
import { prefixedPrint } from "shared/TestingUtilities";

const log = prefixedPrint("[Instancing]");

function setupCharacter(character: Model) {
	const humanoid = character.WaitForChild("Humanoid") as Humanoid;

	humanoid.Died.Connect(() => {
		log("Player died");
	});
}

Players.PlayerAdded.Connect((player) => {
	player.CharacterAdded.Connect(setupCharacter);

	if (player.Character) {
		setupCharacter(player.Character);
	}
});
