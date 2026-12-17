// Shared movement silhouette selection for all three races.
export function flightPose71(actor,animState){if(animState==='cast')return'cast';if(actor.flightLandingTimer>0||actor.landingTimer>0)return'descend';if(!actor.isFlying)return(actor.vy||0)>0?'descend':'takeoff';return(actor.flightArtTime??actor.flightPoseTime??1)<.14?'takeoff':'flight';}
