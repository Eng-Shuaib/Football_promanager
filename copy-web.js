const fs=require('fs');const path=require('path');
const root=path.resolve(__dirname,'..');const out=path.join(root,'www');
fs.mkdirSync(out,{recursive:true});
for(const f of ['index.html','style.css','app.js','manifest.webmanifest','sw.js']){
 const src=path.join(root,f); if(fs.existsSync(src)) fs.copyFileSync(src,path.join(out,f));
}
console.log('Web app copied to www/');
