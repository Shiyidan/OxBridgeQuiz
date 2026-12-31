// TMUA 各已完成知识点的审核题源与自测映射，统一供学习接口使用。
import {
  tmuaQuadraticSources,
  tmuaQuadraticSelfChecks,
} from "./tmuaQuadratic.js";
import {
  tmuaSimultaneousSources,
  tmuaSimultaneousSelfChecks,
} from "./tmuaSimultaneous.js";
import type { MathematicsLearningSelection } from "./mathematicsLearningTypes.js";
import { tmuaIndicesSources, tmuaIndicesSelfChecks } from "./tmuaIndices.js";
import { tmuaSurdsSources, tmuaSurdsSelfChecks } from "./tmuaSurds.js";
import { tmuaInequalitiesSources, tmuaInequalitiesSelfChecks } from "./tmuaInequalities.js";
import { tmuaPolynomialsSources, tmuaPolynomialsSelfChecks } from "./tmuaPolynomials.js";
import { tmuaFunctionsSources, tmuaFunctionsSelfChecks } from "./tmuaFunctions.js";
import { tmuaSequencesSources, tmuaSequencesSelfChecks } from "./tmuaSequences.js";
import { tmuaCoordinatesSources, tmuaCoordinatesSelfChecks } from "./tmuaCoordinates.js";
import { tmuaTrigonometrySources, tmuaTrigonometrySelfChecks } from "./tmuaTrigonometry.js";
import { tmuaLogarithmsSources, tmuaLogarithmsSelfChecks } from "./tmuaLogarithms.js";
import { tmuaDifferentiationSources, tmuaDifferentiationSelfChecks } from "./tmuaDifferentiation.js";
import { tmuaIntegrationSources, tmuaIntegrationSelfChecks } from "./tmuaIntegration.js";
import { tmuaGraphsSources, tmuaGraphsSelfChecks } from "./tmuaGraphs.js";
import { tmuaUnitsSources, tmuaUnitsSelfChecks } from "./tmuaUnits.js";
import { tmuaNumberSources, tmuaNumberSelfChecks } from "./tmuaNumber.js";
import { tmuaRatioSources, tmuaRatioSelfChecks } from "./tmuaRatio.js";
import { tmuaBasicAlgebraSources, tmuaBasicAlgebraSelfChecks } from "./tmuaBasicAlgebra.js";
import { tmuaGeometrySources, tmuaGeometrySelfChecks } from "./tmuaGeometry.js";
import { tmuaStatisticsSources, tmuaStatisticsSelfChecks } from "./tmuaStatistics.js";
import { tmuaProbabilitySources, tmuaProbabilitySelfChecks } from "./tmuaProbability.js";
import { tmuaLogicSources, tmuaLogicSelfChecks } from "./tmuaLogic.js";
import { tmuaProofSources, tmuaProofSelfChecks } from "./tmuaProof.js";
import { tmuaErrorsSources, tmuaErrorsSelfChecks } from "./tmuaErrors.js";

export const tmuaLearningSources: Record<string, MathematicsLearningSelection> =
  {
    ...tmuaQuadraticSources,
    ...tmuaSimultaneousSources,
    ...tmuaIndicesSources,
    ...tmuaSurdsSources,
    ...tmuaInequalitiesSources,
    ...tmuaPolynomialsSources,
    ...tmuaFunctionsSources,
    ...tmuaSequencesSources,
    ...tmuaCoordinatesSources,
    ...tmuaTrigonometrySources,
    ...tmuaLogarithmsSources,
    ...tmuaDifferentiationSources,
    ...tmuaIntegrationSources,
    ...tmuaGraphsSources,
    ...tmuaUnitsSources,
    ...tmuaNumberSources,
    ...tmuaRatioSources,
    ...tmuaBasicAlgebraSources,
    ...tmuaGeometrySources,
    ...tmuaStatisticsSources,
    ...tmuaProbabilitySources,
    ...tmuaLogicSources,
    ...tmuaProofSources,
    ...tmuaErrorsSources,
  };

export const tmuaLearningSelfChecks: Record<
  string,
  { title: string; selection: MathematicsLearningSelection | null }
> = {
  ...tmuaQuadraticSelfChecks,
  ...tmuaSimultaneousSelfChecks,
  ...tmuaIndicesSelfChecks,
  ...tmuaSurdsSelfChecks,
  ...tmuaInequalitiesSelfChecks,
  ...tmuaPolynomialsSelfChecks,
  ...tmuaFunctionsSelfChecks,
  ...tmuaSequencesSelfChecks,
  ...tmuaCoordinatesSelfChecks,
  ...tmuaTrigonometrySelfChecks,
  ...tmuaLogarithmsSelfChecks,
  ...tmuaDifferentiationSelfChecks,
  ...tmuaIntegrationSelfChecks,
  ...tmuaGraphsSelfChecks,
  ...tmuaUnitsSelfChecks,
  ...tmuaNumberSelfChecks,
  ...tmuaRatioSelfChecks,
  ...tmuaBasicAlgebraSelfChecks,
  ...tmuaGeometrySelfChecks,
  ...tmuaStatisticsSelfChecks,
  ...tmuaProbabilitySelfChecks,
  ...tmuaLogicSelfChecks,
  ...tmuaProofSelfChecks,
  ...tmuaErrorsSelfChecks,
};
