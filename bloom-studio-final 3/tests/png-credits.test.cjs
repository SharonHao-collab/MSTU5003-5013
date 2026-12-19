const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),zlib=require('node:zlib');
const context=vm.createContext({TextEncoder,Blob,Uint8Array,DataView,Set});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../png-credits.js'),'utf8'),context);
(async()=>{
 const source=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jOeUAAAAASUVORK5CYII=','base64');
 const blob=new Blob([source],{type:'image/png'});const annotated=Buffer.from(await (await context.withBotanicalCredits(blob,[{id:130},{id:130},{id:103}])).arrayBuffer());
 assert.deepEqual(annotated.subarray(0,source.length-12),source.subarray(0,source.length-12),'Original PNG image chunks must be preserved byte-for-byte');
 const offset=source.length-12,length=annotated.readUInt32BE(offset),type=annotated.toString('ascii',offset+4,offset+8);
 assert.equal(type,'iTXt');assert.equal(annotated.readUInt32BE(offset+8+length),zlib.crc32(annotated.subarray(offset+4,offset+8+length)));
 const payload=annotated.subarray(offset+8,offset+8+length).toString('utf8');assert(payload.includes('creativecommons.org'));assert(payload.includes('White Calla Lily'));assert(payload.includes('Fern'));
 assert.equal(payload.match(/White Calla Lily/g).length,1,'Repeated stems must not duplicate the credit');
 assert.strictEqual(await context.withBotanicalCredits(blob,[{id:12}]),blob,'Legacy exports keep the existing behavior');
 console.log('PASS: export metadata retains source pixels, valid PNG CRC and deduplicated photographic credits.');
})().catch(e=>{console.error(e);process.exitCode=1;});
