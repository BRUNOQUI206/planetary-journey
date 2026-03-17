import { IPlanet } from "../interface/planet.interface";

export function getPlanetPosition(planet: IPlanet, daysSinceStart: number) {
  // quantos graus o planeta percorre por dia na órbita
  const degreesPerDay = 360 / planet.orbitalPeriodDays;

  // ângulo atual do planeta na órbita
  const currentAngleDegrees =
    (planet.initialAngleDeg + degreesPerDay * daysSinceStart) % 360;

  // converter graus para radianos (Math.cos e Math.sin usam radianos)
  const currentAngleRadians = (currentAngleDegrees * Math.PI) / 180;

  // calcular posição cartesiana no plano orbital
  const cartesianPositionX = Math.cos(currentAngleRadians) * planet.semiMajorAxisKm;
  const cartesianPositionY = Math.sin(currentAngleRadians) * planet.semiMajorAxisKm;

  return {
    valueX: cartesianPositionX,
    valueY: cartesianPositionY
  };
}