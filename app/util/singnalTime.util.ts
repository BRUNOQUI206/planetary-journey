import { IPlanet } from "../interface/planet.interface";
import { calculateDistanceKm } from "./distanceKm.util";

// Velocidade da luz em km/s
const SPEED_OF_LIGHT_KM_S = 299792;

export function calculateSignalTime(
  fromPlanet: IPlanet,
  toPlanet: IPlanet,
  daysSinceStart: number,
): number {
  const distanceKm = calculateDistanceKm(fromPlanet, toPlanet, daysSinceStart);

  // tempo que a mensagem levaria à velocidade da luz (em segundos)
  const travelTimeSeconds = distanceKm / SPEED_OF_LIGHT_KM_S;

  return travelTimeSeconds;
}
