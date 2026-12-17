// Distance, not render count, drives gait. Blocked actors keep the same stance.
const actors=new WeakMap();
export const RUN_STRIDE=48,RUN_FRAMES=24;
export function locomotionPhase(actor,x,time=0){
 if(!actor)return (Math.max(0,time)*24)%RUN_FRAMES;
 const last=actors.get(actor);if(!last){actors.set(actor,{x,distance:0});return 0;}
 const delta=Math.abs(x-last.x);last.x=x;if(delta>80)last.distance=0;else last.distance=(last.distance+delta)%RUN_STRIDE;
 return (last.distance/RUN_STRIDE*RUN_FRAMES)%RUN_FRAMES;
}

export function locomotionFrame(actor,x,time=0){return Math.floor(locomotionPhase(actor,x,time));}
