// Structural checks, not a replacement for a complete image decoder.
// Reject metadata, animation and trailing bytes in derivatives. Preview retains client encoding.
const ascii=(b,i,n)=>String.fromCharCode(...b.subarray(i,i+n))
const u32=(b,i)=>new DataView(b.buffer,b.byteOffset,b.byteLength).getUint32(i,true)
const u24=(b,i)=>b[i]+b[i+1]*256+b[i+2]*65536
function webp(b, derivative, maxDimension) {
  if(b.length<20||ascii(b,0,4)!=='RIFF'||ascii(b,8,4)!=='WEBP'||u32(b,4)!==b.length-8)return false
  let frames=0, w=0,h=0,extended=false,alpha=false
  for(let i=12;i<b.length;) {
    if(i+8>b.length)return false
    const tag=ascii(b,i,4), n=u32(b,i+4), start=i+8,end=start+n
    if(!n||end+(n%2)>b.length)return false
    if(tag==='VP8X') {
      if(extended||i!==12||n!==10)return false
      extended=true
      if(derivative&&(b[start]&~0x10)!==0)return false
      if(b[start]&2)return false
      if(u24(b,start+4)+1>maxDimension||u24(b,start+7)+1>maxDimension)return false
    } else if(tag==='VP8 ') {
      if(n<10||b[start]&1||ascii(b,start+3,3)!=='\x9d\x01\x2a')return false
      w=(b[start+6]+b[start+7]*256)&0x3fff;h=(b[start+8]+b[start+9]*256)&0x3fff;frames++
    } else if(tag==='VP8L') {
      if(n<5||b[start]!==0x2f)return false
      const bits=u32(b,start+1);w=(bits&0x3fff)+1;h=((bits>>>14)&0x3fff)+1;frames++
    } else if(tag==='ALPH') {
      if(alpha||frames||!extended)return false
      alpha=true
    } else if(derivative||!['ICCP','EXIF','XMP '].includes(tag))return false
    i=end+(n%2)
  }
  return frames===1&&w>0&&h>0&&w<=maxDimension&&h<=maxDimension
}
export function validImage(b,mime,variant) {
  const limit={original:10000000,display:500000,thumbnail:100000}[variant]
  if(!limit||b.length===0||b.length>limit)return false
  if(mime==='image/webp')return webp(b,variant!=='original',variant==='thumbnail'?480:variant==='display'?1920:12000)
  if(variant!=='original')return false
  if(mime==='image/jpeg')return b.length>4&&b[0]===255&&b[1]===216&&b[2]===255&&b.at(-2)===255&&b.at(-1)===217
  if(mime==='image/png')return b.length>=45&&ascii(b,0,8)==='\x89PNG\r\n\x1a\n'&&ascii(b,12,4)==='IHDR'&&ascii(b,b.length-8,4)==='IEND'
  return false
}


// Production only: the binding decodes the original and produces both stored
// variants. No client-supplied derivative is trusted or saved.
export async function serverDerivatives(binding,bytes) {
  const stream=()=>new Blob([bytes]).stream()
  const info=await binding.info(stream())
  if(!Number.isInteger(info.width)||!Number.isInteger(info.height)||info.width<1||info.height<1||
    Math.max(info.width,info.height)>12000||info.width*info.height>40_000_000)throw Error('dimensions')
  const objects=[]
  for(const [variant,size] of [['display',1920],['thumbnail',480]]){
    let accepted=false
    for(const quality of [82,65,45,28]){
      const response=(await binding.input(stream()).transform({width:size,height:size,fit:'scale-down'}).output({format:'image/webp',quality,anim:false})).response()
      if(!response.ok||response.headers.get('content-type')!=='image/webp')throw Error('decode')
      const output=new Uint8Array(await response.arrayBuffer())
      if(validImage(output,'image/webp',variant)){
        objects.push({variant,bytes:output,mime:'image/webp'});accepted=true;break
      }
    }
    if(!accepted)throw Error('derivative')
  }
  return objects
}
