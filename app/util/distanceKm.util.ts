import { IPlanet } from "../interface/planet.interface";
import { getPlanetPosition } from "./orbitalMath.util";

export function calculateDistanceKm(
  fromPlanet: IPlanet,
  toPlanet: IPlanet,
  daysSinceStart: number,
): number {
  // posições dos planetas em coordenadas (x, y) após 'daysSinceStart' dias
  const fromPositionPlanet = getPlanetPosition(fromPlanet, daysSinceStart);
  const toPositionPlanet = getPlanetPosition(toPlanet, daysSinceStart);

  // diferença de posição em cada eixo
  const deltaX = fromPositionPlanet.valueX - toPositionPlanet.valueX;
  const deltaY = fromPositionPlanet.valueY - toPositionPlanet.valueY;

  // distância direta entre os planetas no plano orbital
  const distanceKm = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  
  return distanceKm;
}