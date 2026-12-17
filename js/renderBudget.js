// Lower raster cost under load. Never oscillate quality/rebuild scenes during play.
export class RenderBudget{
 constructor(){this.cap=1080;this.average=0;this.samples=0;this.fastFrames=0;this.frameAverage=0;}
 setViewport(width,height){if(width<800||width<height)this.cap=Math.min(this.cap,720);}
 sample(ms,frameMs=0){if(!Number.isFinite(ms)||ms<0)return;this.average=this.samples?this.average*.94+ms*.06:ms;this.samples++;if(Number.isFinite(frameMs)&&frameMs>0)this.frameAverage=this.frameAverage?this.frameAverage*.94+frameMs*.06:frameMs;if(this.samples>=120&&(this.average>24||this.frameAverage>32))this.cap=Math.min(this.cap,540);else if(this.samples>=45&&(this.average>18||this.frameAverage>24))this.cap=Math.min(this.cap,720);}
}
