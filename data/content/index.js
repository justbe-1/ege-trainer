/* ============================================================
   Реестр контента тем.
   Заполняются в порядке карты покрытия: математика → физика.
   ============================================================ */

import mathPowProperties from "./math-pow-properties.js";
import mathFuncLinearQuad from "./math-func-linear-quad.js";
import mathNumbersTypes from "./math-numbers-types.js";
import mathNumbersProportions from "./math-numbers-proportions.js";
import mathNumbersModulus from "./math-numbers-modulus.js";
import mathNumbersStandardForm from "./math-numbers-standard-form.js";
import mathCompArithmetic from "./math-comp-arithmetic.js";
import mathCompFractions from "./math-comp-fractions.js";
import mathCompRational from "./math-comp-rational.js";
import mathCompShortMult from "./math-comp-short-mult.js";
import mathExpressionsPolynomials from "./math-expressions-polynomials.js";
import mathExpressionsPolyDivision from "./math-expressions-poly-division.js";
import mathExpressionsBezout from "./math-expressions-bezout.js";
import mathExpressionsHorner from "./math-expressions-horner.js";
import mathExpressionsFactoring from "./math-expressions-factoring.js";
import mathPowRoots from "./math-pow-roots.js";
import mathPowTransform from "./math-pow-transform.js";
import mathLogDef from "./math-log-def.js";
import mathLogTransform from "./math-log-transform.js";
import mathLogDecimalNatural from "./math-log-decimal-natural.js";
import mathLogNewBase from "./math-log-new-base.js";
import mathTrigBasics from "./math-trig-basics.js";
import mathTrigIdentity from "./math-trig-identity.js";
import mathTrigReduction from "./math-trig-reduction.js";
import mathTrigAddition from "./math-trig-addition.js";
import mathTrigSumProduct from "./math-trig-sum-product.js";
import mathTrigUniversal from "./math-trig-universal.js";
import mathTrigInverse from "./math-trig-inverse.js";
import mathTrigTransform from "./math-trig-transform.js";
import mathWordMotion from "./math-word-motion.js";
import mathWordWork from "./math-word-work.js";
import mathWordMixtures from "./math-word-mixtures.js";
import mathWordPercent from "./math-word-percent.js";
import mathEqLinear from "./math-eq-linear.js";
import mathEqQuadratic from "./math-eq-quadratic.js";
import mathEqModulus from "./math-eq-modulus.js";
import mathEqRational from "./math-eq-rational.js";
import mathEqIrrational from "./math-eq-irrational.js";
import mathEqExponential from "./math-eq-exponential.js";
import mathEqLogarithmic from "./math-eq-logarithmic.js";
import mathEqTrigonometric from "./math-eq-trigonometric.js";
import mathEqSystems from "./math-eq-systems.js";
import mathEqSubstitution from "./math-eq-substitution.js";
import mathIneqLinearQuad from "./math-ineq-linear-quad.js";
import mathIneqIntervals from "./math-ineq-intervals.js";
import mathIneqRational from "./math-ineq-rational.js";
import mathIneqExponential from "./math-ineq-exponential.js";
import mathIneqLogarithmic from "./math-ineq-logarithmic.js";
import mathIneqModulus from "./math-ineq-modulus.js";
import mathIneqSystems from "./math-ineq-systems.js";
import mathIneqRationalization from "./math-ineq-rationalization.js";
import mathFuncDef from "./math-func-def.js";
import mathFuncProperties from "./math-func-properties.js";
import mathFuncInverse from "./math-func-inverse.js";
import mathFuncComposite from "./math-func-composite.js";
import mathFuncPowerExpLog from "./math-func-power-exp-log.js";
import mathFuncTrigGraphs from "./math-func-trig-graphs.js";
import mathFuncTransforms from "./math-func-transforms.js";
import mathDerTable from "./math-der-table.js";
import mathDerRules from "./math-der-rules.js";
import mathDerComposite from "./math-der-composite.js";
import mathDerTangent from "./math-der-tangent.js";
import mathDerConvexity from "./math-der-convexity.js";
import mathDerOptimization from "./math-der-optimization.js";
import mathDerMeaning from "./math-der-meaning.js";
import mathDerMonotonic from "./math-der-monotonic.js";
import mathDerExtremes from "./math-der-extremes.js";
import mathIntAntiderivative from "./math-int-antiderivative.js";
import mathIntTable from "./math-int-table.js";
import mathIntNewtonLeibniz from "./math-int-newton-leibniz.js";
import mathIntVolumes from "./math-int-volumes.js";
import mathIntDefinite from "./math-int-definite.js";
import mathIntArea from "./math-int-area.js";
import mathPlanAnglesParallel from "./math-plan-angles-parallel.js";
import mathPlanTriangles from "./math-plan-triangles.js";
import mathPlanTriangleTheorems from "./math-plan-triangle-theorems.js";
import mathPlanTriangleElements from "./math-plan-triangle-elements.js";
import mathPlanRightTriangle from "./math-plan-right-triangle.js";
import mathPlanIsosceles from "./math-plan-isosceles-equilateral.js";
import mathPlanTriangleArea from "./math-plan-triangle-area.js";
import mathPlanCircles from "./math-plan-circles.js";
import mathPlanQuadrilaterals from "./math-plan-quadrilaterals.js";
import mathPlanInscribedQuadrilaterals from "./math-plan-inscribed-quadrilaterals.js";
import mathPlanRegularPolygons from "./math-plan-regular-polygons.js";
import mathPlanInscribedAngles from "./math-plan-inscribed-angles.js";
import mathPlanTransformations from "./math-plan-transformations.js";
import mathPlanMenelausCeva from "./math-plan-menelaus-ceva.js";
import mathVecOperations from "./math-vec-operations.js";
import mathVecCoordinates from "./math-vec-coordinates.js";
import mathVecDotProduct from "./math-vec-dot-product.js";
import mathVecLineCircle from "./math-vec-line-circle.js";
import mathStereoAxioms from "./math-stereo-axioms.js";
import mathStereoParallel from "./math-stereo-parallel.js";
import mathStereoPerpendicular from "./math-stereo-perpendicular.js";
import mathStereoDihedral from "./math-stereo-dihedral.js";
import mathStereoCombinations from "./math-stereo-combinations.js";
import mathStereoCoordinates from "./math-stereo-coordinates.js";
import mathStereoPlaneEquation from "./math-stereo-plane-equation.js";
import mathStereoPrisms from "./math-stereo-prisms.js";
import mathStereoPyramids from "./math-stereo-pyramids.js";
import mathStereoRound from "./math-stereo-round.js";
import mathStereoSections from "./math-stereo-sections.js";
import mathStereoAngles from "./math-stereo-angles.js";
import mathProbClassical from "./math-prob-classical.js";
import mathProbTheorems from "./math-prob-theorems.js";
import mathProbConditional from "./math-prob-conditional.js";
import mathProbTotalBayes from "./math-prob-total-bayes.js";
import mathProbBernoulli from "./math-prob-bernoulli.js";
import mathProbExpectation from "./math-prob-expectation.js";
import mathProbVariance from "./math-prob-variance.js";
import mathProbNormal from "./math-prob-normal.js";
import mathProbDiagrams from "./math-prob-diagrams.js";
import mathProbStats from "./math-prob-stats.js";
import mathCombRules from "./math-comb-rules.js";
import mathCombArrangements from "./math-comb-arrangements.js";
import mathCombBinomial from "./math-comb-binomial.js";
import mathEconDeposits from "./math-econ-deposits.js";
import mathEconCredits from "./math-econ-credits.js";
import mathEconOptimization from "./math-econ-optimization.js";
import mathParamLinearQuad from "./math-param-linear-quad.js";
import mathParamGraphical from "./math-param-graphical.js";
import mathParamAnalytical from "./math-param-analytical.js";
import mathNumDivisibility from "./math-num-divisibility.js";
import mathNumbersPrimes from "./math-numbers-primes.js";
import mathNumTests from "./math-num-tests.js";
import mathNumProgressions from "./math-num-progressions.js";
import mathProgressionsInfinite from "./math-progressions-infinite-geometric.js";
import mathSequencesLimit from "./math-sequences-limit.js";
import mathLimitsFunction from "./math-limits-function.js";
import mathLimitsIndeterminacies from "./math-limits-indeterminacies.js";
import mathLimitsContinuity from "./math-limits-continuity.js";
import mathLimitsRemarkable from "./math-limits-remarkable.js";
import mathNumSequences from "./math-num-sequences.js";
import mathNumPropertiesDivisibility from "./math-num-properties-divisibility.js";
import mathNumGames from "./math-num-properties-games.js";
import mathNumProofs from "./math-num-properties-proofs.js";
import mathLogicStatements from "./math-logic-statements.js";
import mathLogicSetOperations from "./math-logic-set-operations.js";
import mathLogicConditions from "./math-logic-conditions.js";
import mathLogicContradiction from "./math-logic-contradiction.js";
import mathLogicInduction from "./math-logic-induction.js";
import physKinUniform from "./phys-kin-uniform.js";
import physKinAccelerated from "./phys-kin-accelerated.js";
import physKinProjectile from "./phys-kin-projectile.js";
import physKinCircular from "./phys-kin-circular.js";
import physKinGraphs from "./phys-kin-graphs.js";
import physKinRelativity from "./phys-kin-relativity.js";
import physDynNewton from "./phys-dyn-newton.js";
import physDynForces from "./phys-dyn-forces.js";
import physDynGravitation from "./phys-dyn-gravitation.js";
import physDynSatellites from "./phys-dyn-satellites.js";
import physDynWeight from "./phys-dyn-weight.js";
import physDynIncline from "./phys-dyn-incline.js";
import physDynConnected from "./phys-dyn-connected.js";
import physDynCentripetal from "./phys-dyn-centripetal.js";
import physConMomentum from "./phys-con-momentum.js";
import physConJet from "./phys-con-jet.js";
import physConEfficiency from "./phys-con-efficiency.js";
import physConWorkEnergy from "./phys-con-work-energy.js";
import physConMechanical from "./phys-con-mechanical.js";
import physConCollisions from "./phys-con-collisions.js";
import physStatEquilibrium from "./phys-stat-equilibrium.js";
import physStatLever from "./phys-stat-lever.js";
import physStatCenterMass from "./phys-stat-center-mass.js";
import physStatPascal from "./phys-stat-pascal.js";
import physStatFloating from "./phys-stat-floating.js";
import physStatAtmosphere from "./phys-stat-atmosphere.js";
import physStatTorque from "./phys-stat-torque.js";
import physStatHydrostatics from "./phys-stat-hydrostatics.js";
import physOscHarmonic from "./phys-osc-harmonic.js";
import physOscPendulums from "./phys-osc-pendulums.js";
import physOscEnergy from "./phys-osc-energy.js";
import physOscWaves from "./phys-osc-waves.js";
import physOscSound from "./phys-osc-sound.js";
import physOscResonance from "./phys-osc-resonance.js";
import physOscInterference from "./phys-osc-interference.js";
import physOscDiffraction from "./phys-osc-diffraction.js";
import physOscDoppler from "./phys-osc-doppler.js";
import physMolMkt from "./phys-mol-mkt.js";
import physMolTemperature from "./phys-mol-temperature.js";
import physMolKineticEnergy from "./phys-mol-kinetic-energy.js";
import physMolMktEquation from "./phys-mol-mkt-equation.js";
import physMolIdealGas from "./phys-mol-ideal-gas.js";
import physMolIsoprocesses from "./phys-mol-isoprocesses.js";
import physMolDalton from "./phys-mol-dalton.js";
import physMolGasMixtures from "./phys-mol-gas-mixtures.js";
import physMolVapor from "./phys-mol-vapor.js";
import physMatterSurfaceTension from "./phys-matter-surface-tension.js";
import physMatterCrystals from "./phys-matter-crystals.js";
import physMatterDeformation from "./phys-matter-deformation.js";
import physElCharge from "./phys-el-charge.js";
import physThermoHeat from "./phys-thermo-heat.js";
import physThermoWorkGas from "./phys-thermo-work-gas.js";
import physThermoFirstLaw from "./phys-thermo-first-law.js";
import physThermoCycles from "./phys-thermo-cycles.js";
import physThermoCarnot from "./phys-thermo-carnot.js";
import physThermoTransitions from "./phys-thermo-transitions.js";
import physThermoHeatBalance from "./phys-thermo-heat-balance.js";
import physThermoSecondLaw from "./phys-thermo-second-law.js";
import physElCoulomb from "./phys-el-coulomb.js";
import physElField from "./phys-el-field.js";
import physElSuperposition from "./phys-el-superposition.js";
import physElWork from "./phys-el-work.js";
import physElCapacitors from "./phys-el-capacitors.js";
import physElDielectrics from "./phys-el-dielectrics.js";
import physElEnergy from "./phys-el-energy.js";
import physDcCurrent from "./phys-dc-current.js";
import physDcResistance from "./phys-dc-resistance.js";
import physDcOhm from "./phys-dc-ohm.js";
import physDcConnections from "./phys-dc-connections.js";
import physDcPower from "./phys-dc-power.js";
import physDcJouleLenz from "./phys-dc-joule-lenz.js";
import physDcEmf from "./phys-dc-emf.js";
import physDcCurrentsMedia from "./phys-dc-currents-media.js";
import physMagField from "./phys-mag-field.js";
import physMagAmpere from "./phys-mag-ampere.js";
import physMagLorentz from "./phys-mag-lorentz.js";
import physMagParticles from "./phys-mag-particles.js";
import physEmiFaraday from "./phys-emi-faraday.js";
import physEmiLenz from "./phys-emi-lenz.js";
import physEmiSelf from "./phys-emi-self.js";
import physEmiEnergy from "./phys-emi-energy.js";
import physEmoCircuit from "./phys-emo-circuit.js";
import physEmoAc from "./phys-emo-ac.js";
import physEmoTransformer from "./phys-emo-transformer.js";
import physEmoWaves from "./phys-emo-waves.js";
import physOptReflection from "./phys-opt-reflection.js";
import physOptTotalInternal from "./phys-opt-total-internal.js";
import physOptMirrors from "./phys-opt-mirrors.js";
import physOptLenses from "./phys-opt-lenses.js";
import physOptThinLens from "./phys-opt-thin-lens.js";
import physOptInterference from "./phys-opt-interference.js";
import physOptDiffractionGrating from "./phys-opt-diffraction-grating.js";
import physOptDispersion from "./phys-opt-dispersion.js";
import physOptPolarization from "./phys-opt-polarization.js";
import physSrtPostulates from "./phys-srt-postulates.js";
import physSrtSimultaneity from "./phys-srt-simultaneity.js";
import physSrtVelocityAddition from "./phys-srt-velocity-addition.js";
import physSrtEffects from "./phys-srt-effects.js";
import physSrtEnergy from "./phys-srt-energy.js";
import physSrtMomentum from "./phys-srt-momentum.js";
import physQuantPhoton from "./phys-quant-photon.js";
import physQuantStoletov from "./phys-quant-stoletov.js";
import physQuantPhotoeffect from "./phys-quant-photoeffect.js";
import physQuantLightPressure from "./phys-quant-light-pressure.js";
import physQuantDualism from "./phys-quant-dualism.js";
import physQuantDeBroglie from "./phys-quant-de-broglie.js";
import physQuantLaser from "./phys-quant-laser.js";
import physAtomBohr from "./phys-atom-bohr.js";
import physAtomSpectra from "./phys-atom-spectra.js";
import physAtomNucleusComposition from "./phys-atom-nucleus-composition.js";
import physAtomDecay from "./phys-atom-decay.js";
import physAtomReactions from "./phys-atom-reactions.js";
import physAtomMassDefect from "./phys-atom-mass-defect.js";
import physAtomNuclearBinding from "./phys-atom-nuclear-binding.js";
import physAtomFissionFusion from "./phys-atom-fission-fusion.js";
import physAtomParticles from "./phys-atom-particles.js";
import physAstroSolarSystem from "./phys-astro-solar-system.js";
import physAstroKepler from "./phys-astro-kepler.js";
import physAstroStars from "./phys-astro-stars.js";
import physAstroHrDiagram from "./phys-astro-hr-diagram.js";
import physAstroSun from "./phys-astro-sun.js";
import physAstroGalaxies from "./phys-astro-galaxies.js";
import physAstroStellarEvolution from "./phys-astro-stellar-evolution.js";
import physAstroMagnitudes from "./phys-astro-magnitudes.js";
import physMethGraphs from "./phys-meth-graphs.js";
import physMethErrors from "./phys-meth-errors.js";
import physMethUnits from "./phys-meth-units.js";
import physMethIndirect from "./phys-meth-indirect.js";
import physMethEstimates from "./phys-meth-estimates.js";
import physMethExperiment from "./phys-meth-experiment.js";
import physMethLab from "./phys-meth-lab.js";

export const TOPIC_CONTENT = {
  [mathPowProperties.id]: mathPowProperties,
  [mathFuncLinearQuad.id]: mathFuncLinearQuad,
  [mathNumbersTypes.id]: mathNumbersTypes,
  [mathNumbersProportions.id]: mathNumbersProportions,
  [mathNumbersModulus.id]: mathNumbersModulus,
  [mathNumbersStandardForm.id]: mathNumbersStandardForm,
  [mathCompArithmetic.id]: mathCompArithmetic,
  [mathCompFractions.id]: mathCompFractions,
  [mathCompRational.id]: mathCompRational,
  [mathCompShortMult.id]: mathCompShortMult,
  [mathExpressionsPolynomials.id]: mathExpressionsPolynomials,
  [mathExpressionsPolyDivision.id]: mathExpressionsPolyDivision,
  [mathExpressionsBezout.id]: mathExpressionsBezout,
  [mathExpressionsHorner.id]: mathExpressionsHorner,
  [mathExpressionsFactoring.id]: mathExpressionsFactoring,
  [mathPowRoots.id]: mathPowRoots,
  [mathPowTransform.id]: mathPowTransform,
  [mathLogDef.id]: mathLogDef,
  [mathLogTransform.id]: mathLogTransform,
  [mathLogDecimalNatural.id]: mathLogDecimalNatural,
  [mathLogNewBase.id]: mathLogNewBase,
  [mathTrigBasics.id]: mathTrigBasics,
  [mathTrigIdentity.id]: mathTrigIdentity,
  [mathTrigReduction.id]: mathTrigReduction,
  [mathTrigAddition.id]: mathTrigAddition,
  [mathTrigSumProduct.id]: mathTrigSumProduct,
  [mathTrigUniversal.id]: mathTrigUniversal,
  [mathTrigInverse.id]: mathTrigInverse,
  [mathTrigTransform.id]: mathTrigTransform,
  [mathWordMotion.id]: mathWordMotion,
  [mathWordWork.id]: mathWordWork,
  [mathWordMixtures.id]: mathWordMixtures,
  [mathWordPercent.id]: mathWordPercent,
  [mathEqLinear.id]: mathEqLinear,
  [mathEqQuadratic.id]: mathEqQuadratic,
  [mathEqModulus.id]: mathEqModulus,
  [mathEqRational.id]: mathEqRational,
  [mathEqIrrational.id]: mathEqIrrational,
  [mathEqExponential.id]: mathEqExponential,
  [mathEqLogarithmic.id]: mathEqLogarithmic,
  [mathEqTrigonometric.id]: mathEqTrigonometric,
  [mathEqSystems.id]: mathEqSystems,
  [mathEqSubstitution.id]: mathEqSubstitution,
  [mathIneqLinearQuad.id]: mathIneqLinearQuad,
  [mathIneqIntervals.id]: mathIneqIntervals,
  [mathIneqRational.id]: mathIneqRational,
  [mathIneqExponential.id]: mathIneqExponential,
  [mathIneqLogarithmic.id]: mathIneqLogarithmic,
  [mathIneqModulus.id]: mathIneqModulus,
  [mathIneqSystems.id]: mathIneqSystems,
  [mathIneqRationalization.id]: mathIneqRationalization,
  [mathFuncDef.id]: mathFuncDef,
  [mathFuncProperties.id]: mathFuncProperties,
  [mathFuncInverse.id]: mathFuncInverse,
  [mathFuncComposite.id]: mathFuncComposite,
  [mathFuncPowerExpLog.id]: mathFuncPowerExpLog,
  [mathFuncTrigGraphs.id]: mathFuncTrigGraphs,
  [mathFuncTransforms.id]: mathFuncTransforms,
  [mathDerTable.id]: mathDerTable,
  [mathDerRules.id]: mathDerRules,
  [mathDerComposite.id]: mathDerComposite,
  [mathDerTangent.id]: mathDerTangent,
  [mathDerConvexity.id]: mathDerConvexity,
  [mathDerOptimization.id]: mathDerOptimization,
  [mathDerMeaning.id]: mathDerMeaning,
  [mathDerMonotonic.id]: mathDerMonotonic,
  [mathDerExtremes.id]: mathDerExtremes,
  [mathIntAntiderivative.id]: mathIntAntiderivative,
  [mathIntTable.id]: mathIntTable,
  [mathIntNewtonLeibniz.id]: mathIntNewtonLeibniz,
  [mathIntVolumes.id]: mathIntVolumes,
  [mathIntDefinite.id]: mathIntDefinite,
  [mathIntArea.id]: mathIntArea,
  [mathPlanAnglesParallel.id]: mathPlanAnglesParallel,
  [mathPlanTriangles.id]: mathPlanTriangles,
  [mathPlanTriangleTheorems.id]: mathPlanTriangleTheorems,
  [mathPlanTriangleElements.id]: mathPlanTriangleElements,
  [mathPlanRightTriangle.id]: mathPlanRightTriangle,
  [mathPlanIsosceles.id]: mathPlanIsosceles,
  [mathPlanTriangleArea.id]: mathPlanTriangleArea,
  [mathPlanCircles.id]: mathPlanCircles,
  [mathPlanQuadrilaterals.id]: mathPlanQuadrilaterals,
  [mathPlanInscribedQuadrilaterals.id]: mathPlanInscribedQuadrilaterals,
  [mathPlanRegularPolygons.id]: mathPlanRegularPolygons,
  [mathPlanInscribedAngles.id]: mathPlanInscribedAngles,
  [mathPlanTransformations.id]: mathPlanTransformations,
  [mathPlanMenelausCeva.id]: mathPlanMenelausCeva,
  [mathVecOperations.id]: mathVecOperations,
  [mathVecCoordinates.id]: mathVecCoordinates,
  [mathVecDotProduct.id]: mathVecDotProduct,
  [mathVecLineCircle.id]: mathVecLineCircle,
  [mathStereoAxioms.id]: mathStereoAxioms,
  [mathStereoParallel.id]: mathStereoParallel,
  [mathStereoPerpendicular.id]: mathStereoPerpendicular,
  [mathStereoDihedral.id]: mathStereoDihedral,
  [mathStereoCombinations.id]: mathStereoCombinations,
  [mathStereoCoordinates.id]: mathStereoCoordinates,
  [mathStereoPlaneEquation.id]: mathStereoPlaneEquation,
  [mathStereoPrisms.id]: mathStereoPrisms,
  [mathStereoPyramids.id]: mathStereoPyramids,
  [mathStereoRound.id]: mathStereoRound,
  [mathStereoSections.id]: mathStereoSections,
  [mathStereoAngles.id]: mathStereoAngles,
  [mathProbClassical.id]: mathProbClassical,
  [mathProbTheorems.id]: mathProbTheorems,
  [mathProbConditional.id]: mathProbConditional,
  [mathProbTotalBayes.id]: mathProbTotalBayes,
  [mathProbBernoulli.id]: mathProbBernoulli,
  [mathProbExpectation.id]: mathProbExpectation,
  [mathProbVariance.id]: mathProbVariance,
  [mathProbNormal.id]: mathProbNormal,
  [mathProbDiagrams.id]: mathProbDiagrams,
  [mathProbStats.id]: mathProbStats,
  [mathCombRules.id]: mathCombRules,
  [mathCombArrangements.id]: mathCombArrangements,
  [mathCombBinomial.id]: mathCombBinomial,
  [mathEconDeposits.id]: mathEconDeposits,
  [mathEconCredits.id]: mathEconCredits,
  [mathEconOptimization.id]: mathEconOptimization,
  [mathParamLinearQuad.id]: mathParamLinearQuad,
  [mathParamGraphical.id]: mathParamGraphical,
  [mathParamAnalytical.id]: mathParamAnalytical,
  [mathNumDivisibility.id]: mathNumDivisibility,
  [mathNumbersPrimes.id]: mathNumbersPrimes,
  [mathNumTests.id]: mathNumTests,
  [mathNumProgressions.id]: mathNumProgressions,
  [mathProgressionsInfinite.id]: mathProgressionsInfinite,
  [mathSequencesLimit.id]: mathSequencesLimit,
  [mathLimitsFunction.id]: mathLimitsFunction,
  [mathLimitsIndeterminacies.id]: mathLimitsIndeterminacies,
  [mathLimitsContinuity.id]: mathLimitsContinuity,
  [mathLimitsRemarkable.id]: mathLimitsRemarkable,
  [mathNumSequences.id]: mathNumSequences,
  [mathNumPropertiesDivisibility.id]: mathNumPropertiesDivisibility,
  [mathNumGames.id]: mathNumGames,
  [mathNumProofs.id]: mathNumProofs,
  [mathLogicStatements.id]: mathLogicStatements,
  [mathLogicSetOperations.id]: mathLogicSetOperations,
  [mathLogicConditions.id]: mathLogicConditions,
  [mathLogicContradiction.id]: mathLogicContradiction,
  [mathLogicInduction.id]: mathLogicInduction,
  [physKinUniform.id]: physKinUniform,
  [physKinAccelerated.id]: physKinAccelerated,
  [physKinProjectile.id]: physKinProjectile,
  [physKinCircular.id]: physKinCircular,
  [physKinGraphs.id]: physKinGraphs,
  [physKinRelativity.id]: physKinRelativity,
  [physDynNewton.id]: physDynNewton,
  [physDynForces.id]: physDynForces,
  [physDynGravitation.id]: physDynGravitation,
  [physDynSatellites.id]: physDynSatellites,
  [physDynWeight.id]: physDynWeight,
  [physDynIncline.id]: physDynIncline,
  [physDynConnected.id]: physDynConnected,
  [physDynCentripetal.id]: physDynCentripetal,
  [physConMomentum.id]: physConMomentum,
  [physConJet.id]: physConJet,
  [physConEfficiency.id]: physConEfficiency,
  [physConWorkEnergy.id]: physConWorkEnergy,
  [physConMechanical.id]: physConMechanical,
  [physConCollisions.id]: physConCollisions,
  [physStatEquilibrium.id]: physStatEquilibrium,
  [physStatLever.id]: physStatLever,
  [physStatCenterMass.id]: physStatCenterMass,
  [physStatPascal.id]: physStatPascal,
  [physStatFloating.id]: physStatFloating,
  [physStatAtmosphere.id]: physStatAtmosphere,
  [physStatTorque.id]: physStatTorque,
  [physStatHydrostatics.id]: physStatHydrostatics,
  [physOscHarmonic.id]: physOscHarmonic,
  [physOscPendulums.id]: physOscPendulums,
  [physOscEnergy.id]: physOscEnergy,
  [physOscWaves.id]: physOscWaves,
  [physOscSound.id]: physOscSound,
  [physOscResonance.id]: physOscResonance,
  [physOscInterference.id]: physOscInterference,
  [physOscDiffraction.id]: physOscDiffraction,
  [physOscDoppler.id]: physOscDoppler,
  [physMolMkt.id]: physMolMkt,
  [physMolTemperature.id]: physMolTemperature,
  [physMolKineticEnergy.id]: physMolKineticEnergy,
  [physMolMktEquation.id]: physMolMktEquation,
  [physMolIdealGas.id]: physMolIdealGas,
  [physMolIsoprocesses.id]: physMolIsoprocesses,
  [physMolDalton.id]: physMolDalton,
  [physMolGasMixtures.id]: physMolGasMixtures,
  [physMolVapor.id]: physMolVapor,
  [physMatterSurfaceTension.id]: physMatterSurfaceTension,
  [physMatterCrystals.id]: physMatterCrystals,
  [physMatterDeformation.id]: physMatterDeformation,
  [physElCharge.id]: physElCharge,
  [physThermoHeat.id]: physThermoHeat,
  [physThermoWorkGas.id]: physThermoWorkGas,
  [physThermoFirstLaw.id]: physThermoFirstLaw,
  [physThermoCycles.id]: physThermoCycles,
  [physThermoCarnot.id]: physThermoCarnot,
  [physThermoTransitions.id]: physThermoTransitions,
  [physThermoHeatBalance.id]: physThermoHeatBalance,
  [physThermoSecondLaw.id]: physThermoSecondLaw,
  [physElCoulomb.id]: physElCoulomb,
  [physElField.id]: physElField,
  [physElSuperposition.id]: physElSuperposition,
  [physElWork.id]: physElWork,
  [physElCapacitors.id]: physElCapacitors,
  [physElDielectrics.id]: physElDielectrics,
  [physElEnergy.id]: physElEnergy,
  [physDcCurrent.id]: physDcCurrent,
  [physDcResistance.id]: physDcResistance,
  [physDcOhm.id]: physDcOhm,
  [physDcConnections.id]: physDcConnections,
  [physDcPower.id]: physDcPower,
  [physDcJouleLenz.id]: physDcJouleLenz,
  [physDcEmf.id]: physDcEmf,
  [physDcCurrentsMedia.id]: physDcCurrentsMedia,
  [physMagField.id]: physMagField,
  [physMagAmpere.id]: physMagAmpere,
  [physMagLorentz.id]: physMagLorentz,
  [physMagParticles.id]: physMagParticles,
  [physEmiFaraday.id]: physEmiFaraday,
  [physEmiLenz.id]: physEmiLenz,
  [physEmiSelf.id]: physEmiSelf,
  [physEmiEnergy.id]: physEmiEnergy,
  [physEmoCircuit.id]: physEmoCircuit,
  [physEmoAc.id]: physEmoAc,
  [physEmoTransformer.id]: physEmoTransformer,
  [physEmoWaves.id]: physEmoWaves,
  [physOptReflection.id]: physOptReflection,
  [physOptTotalInternal.id]: physOptTotalInternal,
  [physOptMirrors.id]: physOptMirrors,
  [physOptLenses.id]: physOptLenses,
  [physOptThinLens.id]: physOptThinLens,
  [physOptInterference.id]: physOptInterference,
  [physOptDiffractionGrating.id]: physOptDiffractionGrating,
  [physOptDispersion.id]: physOptDispersion,
  [physOptPolarization.id]: physOptPolarization,
  [physSrtPostulates.id]: physSrtPostulates,
  [physSrtSimultaneity.id]: physSrtSimultaneity,
  [physSrtVelocityAddition.id]: physSrtVelocityAddition,
  [physSrtEffects.id]: physSrtEffects,
  [physSrtEnergy.id]: physSrtEnergy,
  [physSrtMomentum.id]: physSrtMomentum,
  [physQuantPhoton.id]: physQuantPhoton,
  [physQuantStoletov.id]: physQuantStoletov,
  [physQuantPhotoeffect.id]: physQuantPhotoeffect,
  [physQuantLightPressure.id]: physQuantLightPressure,
  [physQuantDualism.id]: physQuantDualism,
  [physQuantDeBroglie.id]: physQuantDeBroglie,
  [physQuantLaser.id]: physQuantLaser,
  [physAtomBohr.id]: physAtomBohr,
  [physAtomSpectra.id]: physAtomSpectra,
  [physAtomNucleusComposition.id]: physAtomNucleusComposition,
  [physAtomDecay.id]: physAtomDecay,
  [physAtomReactions.id]: physAtomReactions,
  [physAtomMassDefect.id]: physAtomMassDefect,
  [physAtomNuclearBinding.id]: physAtomNuclearBinding,
  [physAtomFissionFusion.id]: physAtomFissionFusion,
  [physAtomParticles.id]: physAtomParticles,
  [physAstroSolarSystem.id]: physAstroSolarSystem,
  [physAstroKepler.id]: physAstroKepler,
  [physAstroStars.id]: physAstroStars,
  [physAstroHrDiagram.id]: physAstroHrDiagram,
  [physAstroSun.id]: physAstroSun,
  [physAstroGalaxies.id]: physAstroGalaxies,
  [physAstroStellarEvolution.id]: physAstroStellarEvolution,
  [physAstroMagnitudes.id]: physAstroMagnitudes,
  [physMethGraphs.id]: physMethGraphs,
  [physMethErrors.id]: physMethErrors,
  [physMethUnits.id]: physMethUnits,
  [physMethIndirect.id]: physMethIndirect,
  [physMethEstimates.id]: physMethEstimates,
  [physMethExperiment.id]: physMethExperiment,
  [physMethLab.id]: physMethLab,
};

export function getTopicContent(topicId) {
  return TOPIC_CONTENT[topicId] || null;
}
