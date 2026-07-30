const projectName = "Game Quality Lab";

type Player = {
    name: string;
    health: number;
    experience: number;
    level: number;
    inventory: string[];
};

const player: Player = {
    name: "Aiden",
    health: 100,
    experience: 0,
    level: 1,
    inventory: [
        "Holzschwert",
        "Heiltrank",
        "Schlüssel",
        "Eisenhelm",
        "Goldmünze",
        "Mana-Trank"
    ]
};

const testPlayer: Player = {
    name: "Mira",
    health: 70,
    experience: 40,
    level: 2,
    inventory: [
        "Dietrich-Set",
        "Mana-Trank"
    ]
}

function showPlayerStatus(currentPlayer: Player): void {
    console.log(`Spieler: ${currentPlayer.name}`);
    console.log(`Level: ${currentPlayer.level}`);
    console.log(`Lebenspunkte: ${currentPlayer.health}`);
    console.log(`Erfahrung: ${currentPlayer.experience}`);
}

function takeDamage(damage: number): void {
    player.health = player.health - damage;

    if (player.health < 0) {
        player.health = 0;
    }

    console.log(`${player.name} erleidet ${damage} Schaden.`);
    console.log(`Lebenspunkte: ${player.health}`);
}

function isPlayerAlive(): boolean {
    return player.health > 0;
}

function runGameTurn(): void {
    takeDamage(30);

    if (!isPlayerAlive()) {
        console.log("Game Over");
        return;
    }

    player.experience = player.experience + 120;

    if (player.experience >= 100) {
        player.level = player.level + 1;
        player.experience = player.experience - 100;
        console.log("Level Up!");
    }

    console.log("Der Boss erscheint!");
    console.log("Belohnung erhalten!");
}

function hasItem(
    currentPlayer: Player,
    searchedItem: string
): boolean {
    for (let i = 0; i < currentPlayer.inventory.length; i++) {
        if (currentPlayer.inventory[i] === searchedItem) {
            return true;
        }
    }

    return false;
}

function enterAbandonedMine(currentPlayer: Player): void {
    console.log(
        `${currentPlayer.name} steht vor der verlassenen Mine.`
    );

    if (
        hasItem(currentPlayer, "Schlüssel") ||
        hasItem(currentPlayer, "Dietrich-Set")
    ) {
        console.log(`${currentPlayer.name} öffnet das Tor.`);
        console.log(
            `${currentPlayer.name} betritt die verlassene Mine.`
        );
    } else {
        console.log("Das Tor ist verschlossen.");
    }
}

function showInventory(currentPlayer: Player): void {
    console.log(`Inventar von ${currentPlayer.name}:`);

    for (let i = 0; i < currentPlayer.inventory.length; i++) {
        console.log(`- ${currentPlayer.inventory[i]}`);
    }

    console.log(`Anzahl: ${currentPlayer.inventory.length}`);
}

function useItem(
    currentPlayer: Player,
    itemName: string
): boolean {
    const itemIndex =
        currentPlayer.inventory.indexOf(itemName);

    if (itemIndex === -1) {
        console.log(
            `${itemName} ist nicht im Inventar.`
        );
        return false;
    }

    currentPlayer.inventory.splice(itemIndex, 1);

    if (itemName === "Heiltrank") {
        currentPlayer.health =
            currentPlayer.health + 30;

        if (currentPlayer.health > 100) {
            currentPlayer.health = 100;
        }

        console.log(
            `Lebenspunkte: ${currentPlayer.health}`
        );
    }

    console.log(`${itemName} wurde verwendet.`);
    return true;
}

console.log(`${projectName} gestartet.`);

showInventory(player);
showInventory(testPlayer);

console.log(
    hasItem(player, "Schlüssel")
);

console.log(
    hasItem(testPlayer, "Schlüssel")
);

console.log(
    hasItem(testPlayer, "Dietrich-Set")
);

enterAbandonedMine(player);
enterAbandonedMine(testPlayer);