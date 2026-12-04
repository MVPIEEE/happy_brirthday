import {vertexShader,fragmentShader,rainTextures} from './embedded.js';
export async function createSurface(canvas, photo) {
  const gl = canvas.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'low-power',premultipliedAlpha:false});
  if (!gl) return null;
  const sources = [vertexShader,fragmentShader];
  const program=gl.createProgram();
  const shaders=sources.map((source,index) => {
    const shader=gl.createShader(index?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    return shader;
  });
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  shaders.forEach((shader)=>gl.deleteShader(shader));
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.useProgram(program);
  const position=gl.getAttribLocation(program,'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([40,28,20,255]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const images={};
  let selectedMode='color';
  let uploadedMode='';
  for(const [mode,source] of Object.entries(rainTextures)){
    const image=new Image();
    image.onload=()=>{images[mode]=image;};
    image.src=source;
  }
  const uniforms=Object.fromEntries(['resolution','pointer','clockTime','progress','scene','strength','pulse'].map((name)=>[name,gl.getUniformLocation(program,name)]));
  return {
    draw(state){
      if(gl.isContextLost())return;
      const image=images[selectedMode];
      if(state.scene===1&&!image)return;
      if(image&&uploadedMode!==selectedMode){
        gl.bindTexture(gl.TEXTURE_2D,texture);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
        uploadedMode=selectedMode;
      }
      const bounds=canvas.getBoundingClientRect();
      const width=Math.max(1,Math.round(bounds.width*state.density));
      const height=Math.max(1,Math.round(bounds.height*state.density));
      if(canvas.width!==width||canvas.height!==height){
        canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height);
      }
      gl.uniform2f(uniforms.resolution,width,height);
      gl.uniform2fv(uniforms.pointer,state.pointer);
      gl.uniform1f(uniforms.clockTime,state.time);
      gl.uniform1f(uniforms.progress,state.progress);
      gl.uniform1f(uniforms.scene,state.scene);
      gl.uniform1f(uniforms.strength,state.strength);
      gl.uniform1f(uniforms.pulse,state.pulse||0);
      gl.drawArrays(gl.TRIANGLES,0,3);
      canvas.style.opacity='1';
    },
    setMode(mode){selectedMode=Object.hasOwn(rainTextures,mode)?mode:'color';},
    dispose(){
      gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);
    },
  };
}
