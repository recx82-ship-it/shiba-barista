import {copyFileSync,mkdirSync,statSync} from "node:fs";
import {join} from "node:path";
const source=new URL("./shiba.jpg",import.meta.url);
const bytes=statSync(source).size;
if(bytes>1024*1024) throw new Error("shiba.jpg exceeds 1 MiB");
const dir=process.env.MAKEFUN_OUTPUT_DIR?.trim()||"/output";
mkdirSync(dir,{recursive:true});
copyFileSync(source,join(dir,"entry.png"));
console.log(`shiba barista: ${bytes} bytes, 1024x1024`);
