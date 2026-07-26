const projectName = "Game Quality Lab";

const playerName = "Aiden";

let playerHealth = 100;
let experience = 120;
let level = 1;

console.log(`${projectName} gestartet.`);
console.log(`Spieler: ${playerName}`);
console.log(`Level: ${level}`);
console.log(`Lebenspunkte: ${playerHealth}`);

playerHealth = playerHealth - 120;

console.log("Ein Slime greift an!");

if (playerHealth < 0) {
    playerHealth = 0;
}

console.log(`Lebenspunkte: ${playerHealth}`);

if (playerHealth <= 0) {
    console.log("Game Over");
} else {
    playerHealth = playerHealth + 20;
    console.log("Aiden benutzt einen Heiltrank.");
    console.log(`Lebenspunkte: ${playerHealth}`);
}

if (experience >= 100) {
    level = level + 1;
    experience = experience - 100;

    console.log("Level Up!");
}

console.log(`Level: ${level}`);
console.log(`Erfahrung: ${experience}`);

const bossUnlocked = true;

if (level >= 2 && bossUnlocked) {
    console.log("Der Boss erscheint!");
}

const completedQuest = false;
const defeatedDragon = true;

if (completedQuest || defeatedDragon) {
    console.log("Belohnung erhalten!");
}