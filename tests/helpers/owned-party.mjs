import {PETS_CATALOG} from '../../js/data/items.js';
// Existing combat tests explicitly model a player who has already won both hunts.
export * from '../../js/state.js';
import{createInitialState as fresh}from'../../js/state.js';
import{awardVexCompanion}from'../../js/vexWorld.js';
import{ensureCompanionProgression}from'../../js/companionProgression.js';
export function createInitialState(config){const s=fresh(config);s.pets=[{...PETS_CATALOG[0],uid:"earned-pet",level:1}];s.activePetUid="earned-pet";awardVexCompanion(s,'ifrit');awardVexCompanion(s,'zegion');ensureCompanionProgression(s);return s;}
