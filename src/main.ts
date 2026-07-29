const projectName = "Game Quality Lab";
const playerName = "Aiden";

const inventory = [
    "Holzschwert",
    "Heiltrank",
    "Schlüssel",
    "Eisenhelm",
    "Goldmünze",
    "Mana-Trank"
];

let playerHealth = 100;
let experience = 0;
let level = 1;

function showPlayerStatus(): void {
    console.log(`Spieler: ${playerName}`);
    console.log(`Level: ${level}`);
    console.log(`Lebenspunkte: ${playerHealth}`);
    console.log(`Erfahrung: ${experience}`);
}

function takeDamage(damage: number): void {
    playerHealth = playerHealth - damage;

    if (playerHealth < 0) {
        playerHealth = 0;
    }

    console.log(`${playerName} erleidet ${damage} Schaden.`);
    console.log(`Lebenspunkte: ${playerHealth}`);
}

function isPlayerAlive(): boolean {
    return playerHealth > 0;
}

function runGameTurn(): void {
    takeDamage(30);

    if (!isPlayerAlive()) {
        console.log("Game Over");
        return;
    }

    experience = experience + 120;

    if (experience >= 100) {
        level = level + 1;
        experience = experience - 100;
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
    console.log(`${playerName} steht vor der verlassenen Mine.`);

    if (hasItem("Schlüssel") || hasItem("Dietrich-Set")) {
        console.log(`${playerName} öffnet das Tor.`);
        console.log(`${playerName} betritt die verlassene Mine.`);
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
        playerHealth = playerHealth + 30;

        if (playerHealth > 100) {
            playerHealth = 100;
        }

        console.log(`Lebenspunkte: ${playerHealth}`);
    }

    console.log(`${itemName} wurde verwendet.`);
    return true;
}

console.log(`${projectName} gestartet.`);

showPlayerStatus();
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