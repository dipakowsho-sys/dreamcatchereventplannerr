import {CAT} from './store'
const add=(k,n,shape,w,d,h,c,rate,seats=0,cat='Decor')=>CAT[k]=[n,w,d,h,c,rate,seats,shape,cat]
add('lighttower','Light tower','lighttower',3,3,18,'#c8c8d0',5000,0,'Lighting')
add('gufar','Entry gufa round','tunnel',10,24,11,'#efe3cc',30000,0,'Entry')
add('gufas','Entry gufa square','gufas',10,24,11,'#f6ecd9',32000,0,'Entry')
add('gufaf','Entry gufa flower','gufaf',10,24,11,'#4f6b2f',40000,0,'Entry')
add('gufac','Entry gufa curtain','gufac',10,24,11,'#e2728f',34000,0,'Entry')
add('smoke','Stage smoke effect','smoke',3,3,6,'#dfe6ee',3000,0,'Services')
add('flame','Stage flame effect','flame',2,2,7,'#ff7a18',4500,0,'Services')
add('shots','Colour shots','shots',3,3,14,'#ff4aa0',2500,0,'Services')
add('napoleon','Napoleon white chair','chair',1.8,1.8,3.4,'#ffffff',120,1,'Seating')
add('covertable','Round table with cover','rtable',5,5,2.6,'#f8f1e4',600,0,'Tables')
// client list, in the client's own order and wording
const L='trustbox|Trust box with light,post|Gol post trust with light,sofa|Sofa (rental),chair|Chair (rental),rtable|Round table,dining|Dining table (rental),mandap|Mandap,structure|Stage structure,theme|Mandap theme,backdrop|Backdrop with decoration,couple|Couple sitting,varmala|Varmala stage with decor,vback|Varmala backdrop with decor,gate|Entry gate,gufar|Entry gufa,board|Welcome board,chori|Chori,muhurat|Mandap muhurat stage with decor,par|Lighting,home|Home decoration with flowers,sound|Sound setup,catering|Catering table setup with cloth,covertable|Round table with cover,display|Counter table,pathstage|Path stage,border|Border cover all sides,ceil|Upar mandap (ceiling theme),pathdeco|Pathway,carpet|Carpet,reception|Reception stage,haldi|Haldi stage with decor,mehndi|Mehndi stage with decoration,stage|Wedding stage with decor,sangeet|Sangeet stage with decoration,sgate|Square gate,rgate|Round gate,gazebo|Gajibo (gazebo),led|LED wall,eye|Eye wall,floral|Floral backdrop,round|Round stage,table|Round table with chair,photobooth|Photobooth,fountain|Fountain,fairy|Fairy light,truss|Trust light,spot|Spot light,chandelier|Chandelier,speaker|Speaker tower,pillar|Flower pillar,cocktail|Table,cooler|Cooler,gadda|Gadla,dhol|Punjabi dhol with 4 persons,parents|Parents sitting,mirror|Mirror entry with flower garden,sfx|Stage SFX,carnival|Carnival gate,ctable|Carnival table with decor props,pipe|Pipe mandap'
export const CLIENT=L.split(',').map(x=>x.split('|'))
CLIENT.forEach(([k,n])=>CAT[k][0]=n)
// numbers exactly as in the client's message (28 AI and 29 billing are features, both gates are 37)
export const NUM=k=>{const i=CLIENT.findIndex(c=>c[0]===k);return i<27?i+1:i<35?i+3:i===35?37:i+2}
