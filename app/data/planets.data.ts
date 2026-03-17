import { IPlanet } from "../interface/planet.interface";
import { PlanetsEnum } from "../enum/planets.enum";

export const PLANETS: IPlanet[] = [
  { name: PlanetsEnum.MERCURY, semiMajorAxisKm: 57900000, orbitalPeriodDays: 88, initialAngleDeg: 252.3 },
  { name: PlanetsEnum.VENUS, semiMajorAxisKm: 108200000, orbitalPeriodDays: 225, initialAngleDeg: 181.0 },
  { name: PlanetsEnum.EARTH, semiMajorAxisKm: 149600000, orbitalPeriodDays: 365, initialAngleDeg: 100.5 },
  { name: PlanetsEnum.MARS, semiMajorAxisKm: 227900000, orbitalPeriodDays: 687, initialAngleDeg: 355.4 },
  { name: PlanetsEnum.JUPITER, semiMajorAxisKm: 778500000, orbitalPeriodDays: 4333, initialAngleDeg: 34.3 },
  { name: PlanetsEnum.SATURN, semiMajorAxisKm: 1433000000, orbitalPeriodDays: 10759, initialAngleDeg: 50.1 },
  { name: PlanetsEnum.URANUS, semiMajorAxisKm: 2872000000, orbitalPeriodDays: 30687, initialAngleDeg: 314.1 },
  { name: PlanetsEnum.NEPTUNE, semiMajorAxisKm: 4495000000, orbitalPeriodDays: 60190, initialAngleDeg: 304.3 }
];