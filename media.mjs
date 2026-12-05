import { readFile, writeFile, mkdir } from 'node:fs/promises';
const files=['public/index.html','public/_astro/app.CaiFYGEC.js'];
const stock=['photo-1554118811-1e0d58224f24','photo-1509042239860-f550ce710b93','photo-1495474472287-4d71bcdd2085','photo-1447933601403-0c6688de566e'];
await mkdir('public/media',{recursive:true});
for(let i=0;i<stock.length;i++){
 const id=stock[i], dest=`/media/stock-${i}.jpg`;
 try{
  const response=await fetch(`https://images.unsplash.com/${id}?fit=crop&w=1800&q=85&fm=jpg`,{signal:AbortSignal.timeout(15000)});
  if(!response.ok||!response.headers.get('content-type')?.startsWith('image/jpeg'))throw new Error('No JPEG response');
  const data=Buffer.from(await response.arrayBuffer()); if(!data.length||data.length>12000000)throw new Error('Unexpected image size');
  await writeFile('public'+dest,data);
  for(const file of files){let text=await readFile(file,'utf8');const pat=new RegExp('https://images\\.unsplash\\.com/'+id+'(?:\\?[^"\'<>\\s]*)?','g');text=text.replace(pat,dest);await writeFile(file,text);}
  console.log('Cached',id);
 }catch(error){console.warn('Stock photo not cached:',id,error.message);}
}
