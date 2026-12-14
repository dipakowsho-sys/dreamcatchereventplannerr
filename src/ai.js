// AI background removal that runs in the browser: Silueta model (from the rembg project) + ONNX Runtime
let session
export async function aiMask(canvas){try{const ort=await import('onnxruntime-web/wasm');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths={mjs:'/ort/ort-wasm-simd-threaded.mjs',wasm:'/ort/ort-wasm-simd-threaded.wasm'}
  session??=await ort.InferenceSession.create('/silueta.onnx')
  const S=320,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.drawImage(canvas,0,0,S,S);const d=x.getImageData(0,0,S,S).data,input=new Float32Array(3*S*S),mean=[.485,.456,.406],std=[.229,.224,.225]
  let max=1;for(let i=0;i<d.length;i+=4)max=Math.max(max,d[i],d[i+1],d[i+2])
  for(let p=0;p<S*S;p++)for(let k=0;k<3;k++)input[k*S*S+p]=(d[p*4+k]/max-mean[k])/std[k]
  const out=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',input,[1,3,S,S])}),m=out[session.outputNames[0]].data.subarray(0,S*S);let lo=1e9,hi=-1e9;for(const v of m){lo=Math.min(lo,v);hi=Math.max(hi,v)}
  const im=x.createImageData(S,S);for(let p=0;p<S*S;p++)im.data[p*4+3]=255*(m[p]-lo)/(hi-lo||1);x.putImageData(im,0,0)
  const big=document.createElement('canvas');big.width=canvas.width;big.height=canvas.height;const b=big.getContext('2d');b.drawImage(c,0,0,big.width,big.height);return b.getImageData(0,0,big.width,big.height).data
 }catch(e){console.warn('AI background removal unavailable, using colour method',e);return null}}
