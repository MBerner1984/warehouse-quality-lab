const projectName = "Game Quality Lab";

const playerName = "Aiden";
let playerHealth = 100;
let experience = 0;
let level = 1;

if (playerHealth > 0) {
    console.log(`${projectName} gestartet.`);
    console.log(`Spieler: ${playerName}`);
    console.log(`Level: ${level}`);
    console.log(`Lebenspunkte: ${playerHealth}`);
    console.log(`Erfahrung: ${experience}`);
} else {
    console.log("Game Over");
}