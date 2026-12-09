const sharp=require('sharp');
(async()=>{const s=process.argv.slice(2);const t=[];for(let i=0;i<s.length;i++)t.push({input:await sharp('public/images/blog/'+s[i]+'.webp').resize(640,360).toBuffer(),left:(i%2)*650,top:Math.floor(i/2)*370});
await sharp({create:{width:1300,height:Math.ceil(s.length/2)*370,channels:3,background:'#333'}}).composite(t).jpeg().toFile('.image-work/sheet.jpg')})();
