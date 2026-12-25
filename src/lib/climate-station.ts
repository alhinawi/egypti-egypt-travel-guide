const KNOWN:Record<string,string>={
  AlexandriaNouzha:'Alexandria Nouzha',
  CairoAP:'Cairo AP',
  HurghadaAP:'Hurghada AP',
  MersaMatruh:'Mersa Matruh',
  PortSaidElgamil:'Port Said Elgamil',
  SharmElSheikhAP:'Sharm El Sheikh AP',
};

export function stationLabel(raw?:string|null):string{
  if(!raw)return'';
  const key=raw.trim();
  if(KNOWN[key])return KNOWN[key];
  const spaced=key
    .replace(/([a-z])([A-Z])/g,'$1 $2')
    .replace(/([A-Z]{2,})([A-Z][a-z])/g,'$1 $2')
    .replace(/\s+/g,' ')
    .trim();
  return spaced;
}

export function hasCamelRun(value?:string|null):boolean{
  if(!value)return false;
  return /[a-z][A-Z]/.test(value)||/[A-Z]{2,}[A-Z][a-z]/.test(value);
}
