import { PlanetsEnum } from '../enum/planets.enum';

export interface IPlanet {
  name: PlanetsEnum;
  semiMajorAxisKm: number;
  orbitalPeriodDays: number;
  initialAngleDeg: number;
}