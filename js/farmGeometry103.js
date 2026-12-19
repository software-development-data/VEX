// The planting surface is the soil ellipse center, not the bottom of its mound.
// Atlas cells are 384 square; every stage shares the same 296px soil pivot.
export const FARM_ART103=Object.freeze({cell:384,width:30,pivotX:192,soilY:296});
export function farmDrawBox103(x,y){const g=FARM_ART103,scale=g.width/g.cell;return{x:x-g.pivotX*scale,y:y-g.soilY*scale,w:g.width,h:g.width};}
