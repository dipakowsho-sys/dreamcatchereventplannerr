import express from 'express';import fs from 'fs';
fs.mkdirSync('uploads',{recursive:true});
const app=express();
app.use('/uploads',express.static('uploads'));app.use(express.static('dist'));
app.get('/api/project',(q,r)=>fs.existsSync('project.json')?r.sendFile('project.json',{root:'.'}):r.sendStatus(404));
app.put('/api/project',express.json({limit:'5mb'}),(q,r)=>{fs.writeFileSync('project.json',JSON.stringify(q.body));r.sendStatus(204)});
app.post('/api/upload',express.raw({type:'*/*',limit:'40mb'}),(q,r)=>{const ext=String(q.query.ext).toLowerCase();
 if(!['png','jpg','jpeg','webp','glb'].includes(ext))return r.sendStatus(400);
 const f=`uploads/${Date.now()}.${ext}`;fs.writeFileSync(f,q.body);r.json({url:'/'+f})});
// No login yet: listens on this computer only.
app.listen(4000,'127.0.0.1',()=>console.log('http://localhost:4000'));
