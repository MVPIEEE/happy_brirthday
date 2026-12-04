#version 300 es
precision highp float;
out vec4 pixel;
uniform vec2 resolution, pointer;
uniform float clockTime, progress, scene, strength, pulse;
uniform sampler2D portrait;

float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float flow(vec2 p,float t){
 float y=p.y;
 float head=mix(-.15,1.35,t);
 float center=.53+.16*sin(y*7.+t*2.4)+.04*sin(y*17.-t*5.);
 float width=.025+.017*sin(y*20.+t*12.)+.025*t;
 float d=max(abs(p.x-center)-width,y-head);
 d=max(d,-.12-y);
 for(int i=0;i<5;i++){
  float n=float(i);
  vec2 point=vec2(center+.12*sin(n*4.7+t*4.),head-.08-n*.076);
  float drop=length(p-point)-(.008+.009*t);
  float h=max(.025-abs(d-drop),0.)/.025;
  d=min(d,drop)-h*h*.006;
 }
 vec2 pool=p-vec2(.57,.82);
 float pooled=length(pool*vec2(1.,2.3))-.31*smoothstep(.5,1.,t);
 return min(d,pooled);
}
void main(){
 vec2 uv=gl_FragCoord.xy/resolution;
 vec2 p=vec2(uv.x,1.-uv.y);
 float grain=(hash(gl_FragCoord.xy)-.5)*.05;
 if(scene<.5){
  float d=flow(p,progress);
  float edge=1.-smoothstep(-.009,.009+hash(p*940.)*.008,d);
  if(progress<.01) edge=0.;
  float glow=exp(-abs(d)*110.);
  vec3 wine=vec3(.30,.045,.10)+vec3(.17,.06,.08)*(.5+.5*sin(p.y*30.+p.x*9.+sin(clockTime*.3)*.25));
  float e=.001;
  vec2 n=normalize(vec2(flow(p+vec2(e,0),progress)-d,flow(p+vec2(0,e),progress)-d)+.00001);
  float highlight=pow(max(dot(n,normalize(vec2(-.5,-.9))),0.),6.)*.42;
  wine+=vec3(.65,.43,.23)*glow*(.4+highlight);
  pixel=vec4(wine+grain,edge*.88);
 }else{
  vec3 photo=texture(portrait,p).rgb;
  vec2 q=(p-pointer)*vec2(resolution.x/resolution.y,1.);
  float r=length(q);
  float lensRadius=.145;
  float lens=1.-smoothstep(lensRadius-.005,lensRadius,r);
  float z=sqrt(max(.0001,1.-pow(r/lensRadius,2.)));
  vec2 normal=q/max(lensRadius,.001);
  float wave=sin(r*140.-(1.-pulse)*24.)*exp(-r*6.)*pulse*.004;
  vec2 bend=normal*((.018+.02*z)*strength*lens+wave);
  float reflection=pow(1.-z,3.);
  vec3 refractColor;
  refractColor.r=texture(portrait,clamp(p+bend*1.07,0.,1.)).r;
  refractColor.g=texture(portrait,clamp(p+bend,0.,1.)).g;
  refractColor.b=texture(portrait,clamp(p+bend*.93,0.,1.)).b;
  vec2 rainGrid=vec2(p.x*19.,p.y*11.+clockTime*.08);
  vec2 cell=floor(rainGrid);
  vec2 rainUV=fract(rainGrid)-vec2(.2+.6*hash(cell),.5);
  rainUV.y*=.32;
  float drop=1.-smoothstep(.015,.05,length(rainUV));
  drop*=step(.64,hash(cell+17.));
  vec3 rainColor=texture(portrait,clamp(p+vec2(rainUV.x*.14,rainUV.y*.07)*drop*strength,0.,1.)).rgb;
  vec3 finalColor=mix(rainColor,refractColor,lens*strength);
  float spec=pow(max(0.,dot(normal,normalize(vec2(-.5,-.8)))),12.)*.28;
  finalColor+=vec3(.9,.76,.55)*(lens*(reflection*.23+spec)*strength+drop*.06*strength);
  pixel=vec4(finalColor,1.);
 }
}
