export function autoRecoveryEnabled105(s,type){return s.gameSettings?.['autoRecovery'+type]===true||((s.autoFightMode>0||!!s.questAutoId105)&&s.gameSettings?.autoRecoveryInAuto!==false);}
