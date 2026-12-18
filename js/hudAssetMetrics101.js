// Source pixel measurements, shared by HUD layout and browser regression checks.
export const HUD_ASSET_METRICS101=Object.freeze({status:[2067,726],bar:[2158,170],level:[1200,600]});
export function hudAssetSizes101(width=328){const compact=width===260,barWidth=compact?176:228,levelWidth=compact?48:56;return{height:width*726/2067,barWidth,barHeight:barWidth*170/2158,levelWidth,levelHeight:levelWidth*600/1200};}
export function installHudAssetMetrics101(){const root=document.documentElement;for(const[width,suffix]of[[328,''],[260,'-compact']]){const g=hudAssetSizes101(width);for(const[key,value]of Object.entries(g))root.style.setProperty('--hud101-'+key+suffix,value+'px');}}
