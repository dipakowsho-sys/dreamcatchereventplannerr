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
// new inventory from the client's reference photos
const NEW=[['trussbox','Truss box (square) with dancing lights','trussbox',10,10,14,'#c8c8d0',9000,0,'Lighting'],['trussround','Truss box round (gol) with dancing lights','trussround',10,10,14,'#c8c8d0',9500,0,'Lighting'],['trussroof','Truss stage roof structure','trussroof',30,16,16,'#b8b8c0',30000,0,'Stage'],
['archstage','Arch panel backdrop','archwall',24,2,12,'#d9c3a0',22000,0,'Backdrop'],['console1','Classic console table (pink)','console',3,2,2.6,'#f4a6c0',2450,0,'Tables'],['console2','Arch console table (white)','console',4,2.5,2.6,'#ffffff',3250,0,'Tables'],
['carn1','Carnival arch gate (purple)','carnarch',14,8,12,'#b39ddb',36000,0,'Entry'],['carn2','Pastel carnival gate','carnarch2',14,8,12,'#a5c8e8',38000,0,'Entry'],['carn3','Wavy carnival gate (orange)','carnwave',14,8,12,'#f4a340',34000,0,'Entry'],['carn4','Circus stripe gate','carntent',14,6,13,'#e63946',30000,0,'Entry'],
['gufacloth','Gufa with cloth drapes','gufacloth',12,40,13,'#f6ecd9',55000,0,'Entry'],['gufamandap','Gufa entrance with mandap','gufamandap',12,52,13,'#f6ecd9',70000,0,'Entry'],['pchair','Plastic chair with cover','coverchair',1.8,1.8,3.4,'#ffffff',60,1,'Seating'],
['bunchr','Flower bunch (round)','bunchr',2,2,2.2,'#e2728f',400,0,'Decor'],['buncht','Flower bunch (tall)','buncht',2,2,4.5,'#ffd54f',600,0,'Decor'],['bunchg','Flower garland (hanging)','bunchg',6,1,4,'#f48fb1',900,0,'Decor'],['bouquet','Flower bouquet','bouquet',1.2,1.2,1.4,'#ffffff',250,0,'Decor'],
['couplestage','Couple stage with sofa','couplestage',16,10,2.5,'#6b1830',30000,0,'Stage']]
NEW.forEach(r=>{add(...r);CLIENT.push([r[0],r[1]])})
