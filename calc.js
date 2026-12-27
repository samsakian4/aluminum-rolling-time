// L = M / (ρ·b·h)  ;  t = L/v + v/a  (شتاب و توقف)
function coilLength(massKg, widthMm, hMm, rho){ return massKg / (rho * (widthMm/1000) * (hMm/1000)); }
function passTime(len, vMpm, acc){
  const v = vMpm/60;
  if(!(acc>0)) return len/v;
  return len >= v*v/acc ? len/v + v/acc : 2*Math.sqrt(len/acc);
}
function autoThickness(h0,h1,n){ return Array.from({length:n},(_,i)=> i===n-1 ? h1 : +(h0*Math.pow(h1/h0,(i+1)/n)).toFixed(3)); }
function schedule({mass,width,h0,rho,acc,setupMin,passes}){
  let hin=h0, total=0, rolling=0;
  const rows=passes.map(p=>{
    const len=coilLength(mass,width,p.h,rho), t=passTime(len,p.v,acc);
    const row={hin,hout:p.h,v:p.v,vin:p.v*p.h/hin,red:(1-p.h/hin)*100,len,t};
    hin=p.h; rolling+=t; total+=t+setupMin*60; return row;
  });
  return {rows,rolling,total};
}
if(typeof module!=='undefined') module.exports={coilLength,passTime,autoThickness,schedule};
