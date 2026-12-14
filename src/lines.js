// quotation lines: counted from the design, then any name, quantity or rate can be overridden
export function quoteLines(s){const m={};s.fns.forEach(f=>f.items.forEach(i=>{const key=f.name+'|'+i.name+'|'+i.rate;(m[key]??={key,f:f.name,n:i.name,q:0,rate:i.rate}).q++}))
 const rows=[...Object.values(m).map(r=>({...r,...s.lines[r.key]})).filter(r=>!r.hide),...s.extra]
 const sub=rows.reduce((a,r)=>a+r.q*r.rate,0),taxable=Math.max(0,sub+ +s.transport+ +s.labour- +s.discount),gst=taxable*s.gst/100;return{rows,sub,gst,total:taxable+gst}}
