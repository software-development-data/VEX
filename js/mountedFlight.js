export function flightManaRate88(maxMp){return Math.min(5,.75+Math.max(0,Number(maxMp)||0)*.005);}
// All races share hold-to-lift physics; releasing never leaves a free hover active.
export function canLift(player,state){return !player.flightExhausted&&!player.flightNeedsRelease&&state.mp>0;}
export function updateMountedFlight(player,upHeld,downHeld){if(upHeld){player.isFlying=true;player.isGrounded=false;}if(player.isFlying){if(!upHeld||downHeld){player.isFlying=false;player.vy=downHeld?135:35;}else player.vy=-135;}}
export function consumeFlightMP(dt,player,state,upHeld,downHeld,hover=false){
 if(!upHeld)player.flightNeedsRelease=false;
 if(!player.isFlying)return false;
 if(!upHeld||downHeld){player.isFlying=false;player.vy=downHeld?135:35;return false;}
 if(!canLift(player,state)){if(state.mp<=0){player.flightExhausted=true;player.flightNeedsRelease=true;}player.isFlying=false;player.vy=Math.max(40,player.vy);return false;}
 const cost=flightManaRate88(state.derived.maxMp)*dt;
 if(state.mp<=cost){state.mp=0;player.flightExhausted=true;player.flightNeedsRelease=true;player.isFlying=false;player.vy=Math.max(40,player.vy);return false;}
 state.mp-=cost;const attacking=['attack','cast'].includes(player.animState)&&player.animTimer>0;player.vy=hover||attacking?0:-135;return true;
}
