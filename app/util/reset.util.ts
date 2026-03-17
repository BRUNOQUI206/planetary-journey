import { askQuestion } from "./readline.util";

export async function askForRestart(): Promise<boolean> {
  while (true) {
    const answer = (await askQuestion("Do you want to calculate another signal time? (y/n): ")).trim().toLowerCase();

    if (answer === "y" || answer === "yes") return true;
    if (answer === "n" || answer === "no") return false;

    console.log("Please enter 'y' for yes or 'n' for no.\n");
  }
}