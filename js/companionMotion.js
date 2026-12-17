// Foot positions use the same logical ground/platform coordinates as the player.
export function settleCompanionFeet(a,dt,platforms,owner=null){
 const ground=232,gravity=560,previous=a.y,wasGrounded=a.isGrounded,wasFlying=a.isFlying;a.landingTimer=Math.max(0,(a.landingTimer||0)-dt);
 const flying=owner?.isFlying&&!owner?.isGrounded;
 if(flying){a.flightPoseTime=wasFlying?(a.flightPoseTime||0)+dt:0;a.isFlying=true;a.isGrounded=false;a.vy=0;a.y+=(owner.y-a.y)*(1-Math.exp(-dt*8));if(a.actionTimer<=0)a.animState='fly';return;}
 a.isFlying=false;a.vy=Number.isFinite(a.vy)?a.vy:0;
 if(a.isGrounded&&a.desiredY<a.y-6){const step=platforms.find(p=>p.y<a.y-5&&p.y>=a.y-44&&a.x>=p.x-20&&a.x<=p.x+p.w+20);if(step){a.vy=-220;a.isGrounded=false;}}
 a.vy+=gravity*dt;a.y+=a.vy*dt;a.isGrounded=false;
 if(a.vy>=0){const support=platforms.filter(p=>a.x>=p.x-2&&a.x<=p.x+p.w+2&&previous<=p.y+1&&a.y>=p.y).sort((p,q)=>p.y-q.y)[0];if(support){a.y=support.y;a.vy=0;a.isGrounded=true;}}
 if(a.y>=ground){a.y=ground;a.vy=0;a.isGrounded=true;}
 if(a.isGrounded&&!wasGrounded)a.landingTimer=.16;
 if(!a.isGrounded&&a.actionTimer<=0)a.animState='jump';
}
