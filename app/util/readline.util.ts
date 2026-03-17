import * as readline from "readline";

const readlineInterface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export function askQuestion(query: string): Promise<string> {
  return new Promise(resolve => readlineInterface.question(query, answer => resolve(answer)));
}

export function closeReadline() {
  readlineInterface.close();
}