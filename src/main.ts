const projectName = "Game Quality Lab";
const playerName = "Aiden";
const inventory = [
    "Holzschwert",
    "Heiltrank",
    "Schlüssel"
];

let playerHealth = 100;
let experience = 0;
let level = 1;

function showPlayerStatus() {
    console.log(`Spieler: ${playerName}`);
    console.log(`Level: ${level}`);
    console.log(`Lebenspunkte: ${playerHealth}`);
    console.log(`Erfahrung: ${experience}`);
    console.log("Inventar:");
    console.log(inventory);
}

console.log(`${projectName} gestartet.`);
showPlayerStatus();

function takeDamage(damage: number) {
    playerHealth = playerHealth - damage;

    if (playerHealth < 0) {
        playerHealth = 0;
    }

    console.log(`Aiden erleidet ${damage} Schaden.`);
    console.log(`Lebenspunkte: ${playerHealth}`);
}

function isPlayerAlive(): boolean {
    return playerHealth > 0;
}

console.log(isPlayerAlive());

function runGameTurn() {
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

runGameTurn();
inventory.push("Eisenhelm");
console.log(inventory);

inventory.push("Goldmünze");
inventory.push("Mana-Trank");
inventory.push("Lederrüstung");
inventory.push("Fackel");
inventory.push("Silberring");
console.log(inventory.length);

console.log("Inventar:");

for (let i = 0; i < inventory.length; i++) {
    console.log("- " + inventory[i]);
}