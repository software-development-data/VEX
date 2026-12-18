// Source pixel measurements, shared by HUD layout and browser regression checks.
export const HUD_ASSET_METRICS101=Object.freeze({status:[2042,717],bar:[2158,170],level:[1774,887]});
export function hudAssetSizes101(width=328){const compact=width===260,barWidth=compact?176:228,levelWidth=compact?48:56;return{fillWidth:barWidth-(compact?24:32),height:width*717/2042,barWidth,barHeight:barWidth*170/2158,levelWidth,levelHeight:levelWidth*887/1774};}
export function installHudAssetMetrics101(){const root=document.documentElement;for(const[width,suffix]of[[328,''],[260,'-compact']]){const g=hudAssetSizes101(width);for(const[key,value]of Object.entries(g))root.style.setProperty('--hud101-'+key+suffix,value+'px');}}
