import { calculateDistanceKm } from "./app/util/distanceKm.util";
import { calculateSignalTime } from "./app/util/singnalTime.util";
import { convertSecondsToTime } from "./app/util/timeConversion.util";
import { askQuestion, closeReadline } from "./app/util/readline.util";
import { showPlanetList, askForPlanet, displaySignalTime, showHeader } from "./app/ui/planet.ui";
import { askForRestart } from "./app/util/reset.util";

async function main() {
  showHeader();

  let keepRunning = true;

  while (keepRunning) {
    showPlanetList();

    const fromPlanet = await askForPlanet("Choose the planet of origin (name or number): ");
    const toPlanet = await askForPlanet("Choose the planet of destination (name or number): ");

    if (fromPlanet === toPlanet) {
      console.log("Origin and destination planets cannot be the same. Please choose different planets.\n");
      continue;
    }

    let daysSinceStart = 0;
    while (true) {
      const daysInput = (await askQuestion("Enter the number of days since the start (0 if unknown): ")).trim();

      if (!daysInput) {
        daysSinceStart = 0;
        break;
      }

      const parsed = parseInt(daysInput);
      if (isNaN(parsed) || parsed < 0) {
        console.log("Please enter a valid number (0 or positive).\n");
        continue;
      }

      daysSinceStart = parsed;
      break;
    }

    const distanceKm = calculateDistanceKm(fromPlanet, toPlanet, daysSinceStart);
    const signalTimeSeconds = calculateSignalTime(fromPlanet, toPlanet, daysSinceStart);
    const timeBreakdown = convertSecondsToTime(signalTimeSeconds);

    displaySignalTime(distanceKm, fromPlanet, toPlanet, timeBreakdown);

    keepRunning = await askForRestart();
    console.log("");
  }

  closeReadline();
  console.log("Program finished. 🚀");
}

main();