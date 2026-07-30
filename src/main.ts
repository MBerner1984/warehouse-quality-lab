const projectName = "Game Quality Lab";

type Player = {
    name: string;
    health: number;
    experience: number;
    level: number;
};

const player: Player = {
    name: "Aiden",
    health: 100,
    experience: 0,
    level: 1
};

const inventory = [
    "Holzschwert",
    "Heiltrank",
    "Schlüssel",
    "Eisenhelm",
    "Goldmünze",
    "Mana-Trank"
];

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

function hasItem(searchedItem: string): boolean {
    for (let i = 0; i < inventory.length; i++) {
        if (inventory[i] === searchedItem) {
            return true;
        }
    }

    return false;
}

function enterAbandonedMine(): void {
    console.log(`${player.name} steht vor der verlassenen Mine.`);

    if (hasItem("Schlüssel") || hasItem("Dietrich-Set")) {
        console.log(`${player.name} öffnet das Tor.`);
        console.log(`${player.name} betritt die verlassene Mine.`);
    } else {
        console.log("Das Tor ist verschlossen.");
    }
}

function showInventory(): void {
    console.log("Inventar:");

    for (let i = 0; i < inventory.length; i++) {
        console.log(`- ${inventory[i]}`);
    }

    console.log(`Anzahl: ${inventory.length}`);
}

function useItem(itemName: string): boolean {
    const itemIndex = inventory.indexOf(itemName);

    if (itemIndex === -1) {
        console.log(`${itemName} ist nicht im Inventar.`);
        return false;
    }

    inventory.splice(itemIndex, 1);

    if (itemName === "Heiltrank") {
        player.health = player.health + 30;

        if (player.health > 100) {
            player.health = 100;
        }

        console.log(`Lebenspunkte: ${player.health}`);
    }

    console.log(`${itemName} wurde verwendet.`);
    return true;
}

console.log(`${projectName} gestartet.`);

showPlayerStatus(player);
showInventory();

console.log(`Spieler lebt: ${isPlayerAlive()}`);

runGameTurn();

console.log(`Schlüssel vorhanden: ${hasItem("Schlüssel")}`);
console.log(`Drachenzahn vorhanden: ${hasItem("Drachenzahn")}`);

enterAbandonedMine();

takeDamage(50);

console.log(`Heiltrank vorhanden: ${hasItem("Heiltrank")}`);

useItem("Heiltrank");

console.log(`Heiltrank vorhanden: ${hasItem("Heiltrank")}`);

showInventory();