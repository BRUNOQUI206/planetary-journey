import { PLANETS } from "../data/planets.data";
import { PlanetsEnum } from "../enum/planets.enum";
import { IPlanet } from "../interface/planet.interface";
import { askQuestion } from "../util/readline.util";

const planetNames = Object.values(PlanetsEnum);

export function showHeader() {
  console.log("╔════════════════════════════════════╗");
  console.log("║                                    ║");
  console.log("║   🚀  Signal Time Calculator  🚀   ║");
  console.log("║                                    ║");
  console.log("╚════════════════════════════════════╝\n");
}

export function showPlanetList() {
  console.log("\n🌌 Planets available:");
  console.log("─────────────────────────────");

  planetNames.forEach((name, index) => {
    const line = `${(index + 1).toString().padStart(2)}. ${name}`;
    console.log(line);
  });

  console.log("─────────────────────────────\n");
}

export function displaySignalTime(
  distanceKm: number,
  fromPlanet: IPlanet,
  toPlanet: IPlanet,
  timeBreakdown: any,
) {
  const seconds = timeBreakdown.seconds.toFixed(0);
  console.log(`\n📡 Signal from ${fromPlanet.name} → ${toPlanet.name}`);
  console.log(`🌌 Distance: ${distanceKm.toLocaleString()} km\n`);
  console.log(`───────────────────────────────────────────────────────────`);
  console.log(`| Years   | Months | Days   | Hours  | Minutes | Seconds  |`);
  console.log(`|---------|--------|--------|--------|---------|----------|`);
  console.log(
    `| ${timeBreakdown.years.toString().padStart(7)} ` +
    `| ${timeBreakdown.months.toString().padStart(6)} ` +
    `| ${timeBreakdown.days.toString().padStart(6)} ` +
    `| ${timeBreakdown.hours.toString().padStart(6)} ` +
    `| ${timeBreakdown.minutes.toString().padStart(7)} ` +
    `| ${seconds.toString().padStart(8)} |`,
  );
  console.log(`───────────────────────────────────────────────────────────\n`);
}

export async function askForPlanet(promptMessage: string) {
  while (true) {
    const input = (await askQuestion(promptMessage)).trim();
    if (!input) {
      console.log("Empty field. Please enter a valid value.\n");
      continue;
    }

    const planet = getPlanetFromInput(input);
    if (!planet) {
      console.log("Invalid planet. Please enter a valid name or number.\n");
      continue;
    }

    return planet;
  }
}

export function getPlanetFromInput(userInput: string) {
  const planetIndex = parseInt(userInput) - 1;

  if (!isNaN(planetIndex) && planetNames[planetIndex]) {
    const planetNameFromIndex = planetNames[planetIndex];
    return PLANETS.find((planet) => planet.name === planetNameFromIndex);
  }

  const planetNameFromText = userInput.toLowerCase();
  return PLANETS.find(
    (planet) => planet.name.toLowerCase() === planetNameFromText,
  );
}
