// Render attacks with their grounded action drawings while preserving airborne physics.
export function uprightCombatPose87(o={}){
 const a=o.actor||o,form=o.form||o.raceForm;
 if(!['attack','cast'].includes(o.animState)||o.mounted||form&&form!=='human'||o.formTimer>0||a.formTimer>0)return o;
 if(!(o.inAir||a.isFlying||a.flightArtActive||a.isGrounded===false||a.flightLandingTimer>0||a.landingTimer>0))return o;
 const grounded={isFlying:false,isGrounded:true,flightArtActive:false,flightLandingTimer:0,landingTimer:0,vy:0};
 return {...o,...grounded,inAir:false,actor:{...a,...grounded}};
}
