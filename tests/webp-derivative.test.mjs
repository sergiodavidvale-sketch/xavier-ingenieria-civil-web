import test from 'node:test'
import assert from 'node:assert/strict'
import {cleanWebpDerivative} from '../src/webpDerivative.ts'
import {validImage} from '../backend/portfolio/src/images.mjs'
const webp=Buffer.from('UklGRjQAAABXRUJQVlA4ICgAAACQAQCdASoIAAgAAUAmJYgCdLoAA5gA/vcNb9qYJIyl/8b4gvakwAAA','base64')
function chunk(tag,data){
  const h=Buffer.alloc(8);h.write(tag);h.writeUInt32LE(data.length,4)
  return Buffer.concat([h,data,...(data.length%2?[Buffer.alloc(1)]:[])])
}
function extended(flags,...chunks){
  const header=Buffer.from(webp.subarray(0,12))
  const x=Buffer.from([flags,0,0,0,7,0,0,7,0,0])
  const b=Buffer.concat([header,chunk('VP8X',x),...chunks,webp.subarray(12)])
  b.writeUInt32LE(b.length-8,4);return b
}
test('canvas derivatives strip ICCP, EXIF and XMP while retaining image data',()=>{
  const input=extended(0x2c,chunk('ICCP',Buffer.from([1,2,3])),chunk('EXIF',Buffer.from([4,5])),chunk('XMP ',Buffer.from([6,7,8])))
  assert.equal(validImage(input,'image/webp','display'),false)
  const result=cleanWebpDerivative(input)
  assert.equal(validImage(result,'image/webp','display'),true)
  assert.deepEqual(Buffer.from(result),extended(0))
  assert.deepEqual(Buffer.from(cleanWebpDerivative(webp)),webp)
})
test('canvas derivative normalization rejects animation, unknown chunks and invalid sizes',()=>{
  assert.throws(()=>cleanWebpDerivative(extended(2,chunk('ANIM',Buffer.alloc(6)))))
  assert.throws(()=>cleanWebpDerivative(extended(0,chunk('JUNK',Buffer.alloc(2)))))
  assert.throws(()=>cleanWebpDerivative(webp.subarray(0,webp.length-1)))
})
