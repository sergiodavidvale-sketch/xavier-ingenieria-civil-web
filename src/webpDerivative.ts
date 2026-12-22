// Browsers can attach an ICC profile to canvas-generated WebP images.
// Keep only image chunks and the alpha flag: the server rejects derivative metadata.
export function cleanWebpDerivative(input:Uint8Array):Uint8Array<ArrayBuffer>{
  const view=new DataView(input.buffer,input.byteOffset,input.byteLength)
  const tag=(offset:number)=>String.fromCharCode(...input.subarray(offset,offset+4))
  if(input.length<20||tag(0)!=='RIFF'||tag(8)!=='WEBP'||view.getUint32(4,true)!==input.length-8)throw new Error('WebP generado inválido.')
  const output=new Uint8Array(input.length)
  output.set(input.subarray(0,12))
  let write=12,frames=0,extended=false
  for(let read=12;read<input.length;){
    if(read+8>input.length)throw new Error('WebP generado incompleto.')
    const type=tag(read),size=view.getUint32(read+4,true),end=read+8+size+(size%2)
    if(!size||end>input.length)throw new Error('WebP generado incompleto.')
    if(type==='VP8X'){
      if(extended||read!==12||size!==10||(input[read+8]&~0x3c)!==0)throw new Error('WebP generado no compatible.')
      extended=true
      output.set(input.subarray(read,end),write)
      output[write+8]&=0x10
      write+=end-read
    }else if(type==='VP8 '||type==='VP8L'||type==='ALPH'){
      if(type!=='ALPH')frames++
      output.set(input.subarray(read,end),write)
      write+=end-read
    }else if(!['ICCP','EXIF','XMP '].includes(type)){
      throw new Error('WebP generado no compatible.')
    }
    read=end
  }
  if(frames!==1)throw new Error('WebP generado no compatible.')
  new DataView(output.buffer).setUint32(4,write-8,true)
  return output.slice(0,write)
}
