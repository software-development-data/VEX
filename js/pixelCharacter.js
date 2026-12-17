// The public API renders authored artwork only.
import {drawPaintedFighter} from './paintedSprites.js';
export function drawPixelFighter(c,x,y,o={}){return drawPaintedFighter(c,x,y,o);}
export {drawHDMount as drawPixelMount} from './hdCreatures.js';
