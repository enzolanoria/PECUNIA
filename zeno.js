// One articulated character travels between the sign-in screen and the app.
function createZeno(host) {
  const T = window.THREE;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!T || !context) {
    const fallback = document.createElement("span");
    fallback.className = "zeno-still";
    host.append(fallback);
    return fallback;
  }
  host.append(canvas);
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-2, 2, 2, -2, .1, 40);
  camera.position.set(0, .5, 9);
  camera.lookAt(0, 0, 0);
  function place(parent, object, x, y, z) {
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }
  function group(parent, x=0, y=0, z=0) {
    return place(parent, new T.Group(), x, y, z);
  }
  scene.add(new T.HemisphereLight(0xfffaff, 0xb799de, 1.55));
  place(scene, new T.DirectionalLight(0xfff7da, 2.05), -4, 6, 4);
  place(scene, new T.DirectionalLight(0xf6ffce, 3.2), 4, 4, -4);
  const materials = new Map();
  const lime = 0xafe348, trim = 0xd3fa72, dark = 0x231931, gold = 0xffb42d;
  const violet = 0x8360d2, cream = 0xfff7cc;
  const sphere = new T.SphereGeometry(1, 48, 32);
  function mesh(parent, geometry, color, x,y,z) {
    if (!materials.has(color)) {
      materials.set(color, new T.MeshStandardMaterial({color, roughness:color === gold ? .28 : .68}));
    }
    return place(parent, new T.Mesh(geometry, materials.get(color)), x,y,z);
  }
  function oval(parent, color, x,y,z, w,h,d) {
    const object = mesh(parent, sphere, color, x,y,z);
    object.scale.set(w,h,d);
    return object;
  }
  function line(parent, color, radius, points) {
    const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)));
    mesh(parent,new T.TubeGeometry(curve,32,radius,10),color,0,0,0);
    for (const point of [points[0],points.at(-1)]) oval(parent,color,...point,radius,radius,radius);
  }
  const body = group(scene);
  const head = group(body,0,.45,0);
  oval(head,lime,0,0,0,1.24,1.04,.92);
  oval(head,trim,0,-.055,.435,1.126,.91,.59);
  oval(head,0x759933,0,-.065,.493,1.054,.835,.588);
  oval(head,dark,0,-.066,.54,1.024,.808,.58);
  const eyes = [], arms = [];
  const happyEyes = group(head);
  const jacket = group(body), glasses = group(head), crown = group(head);
  oval(body,0x91bd35,0,-.88,0,.715,.79,.57);
  oval(jacket,violet,0,-.88,0,.737,.8,.59);
  oval(body,trim,0,-.48,0,.813,.285,.685);
  const earShape = new T.Shape();
  earShape.moveTo(-.42,0);
  earShape.quadraticCurveTo(-.2,.73,0,.78);
  earShape.quadraticCurveTo(.2,.73,.42,0);
  const earGeo = new T.ExtrudeGeometry(earShape,{depth:.14,bevelThickness:.135,bevelSize:.1,bevelSegments:8});
  for (const side of [-1,1]) {
    const ear = group(head,side*.72,.49,-.09);
    ear.rotation.z = -side*.33;
    mesh(ear,earGeo,lime,0,0,0);
    mesh(ear,earGeo,0x719432,0,.1,.213).scale.set(.57,.64,.38);
    const eye = group(head,.4*side,.004,1.074);
    eye.rotation.y = side*.21;
    oval(eye,cream,0,0,0,.121,.215,.056);
    eyes.push(eye);
    const arc = group(happyEyes,.4*side,0,1.088);
    arc.rotation.y = side*.24;
    line(arc,cream,.038,[[-.126,-.043,0],[0,.07,0],[.126,-.043,0]]);
    oval(head,0xff968d,.655*side,-.235,.977,.13,.061,.039).rotation.y=side*.45;
    mesh(glasses,new T.TorusGeometry(.349,.035,12,60),gold,side*.403,0,1.165);
    const arm = group(body,side*.58,-.63,0);
    oval(arm,lime,0,-.29,0,.212,.454,.232);
    oval(arm,dark,0,-.654,0,.191,.22,.211);
    arms.push(arm);
    oval(body,dark,.36*side,-1.56,.12,.311,.248,.377);
    line(body,cream,.022,[[.27*side,-.49,.601],[.241*side,-.72,.568],[.266*side,-.903,.562]]);
    oval(body,gold,.266*side,-.905,.57,.043,.069,.043);
    line(head,cream,.023,[[0,-.22,1.116],[side*.09,-.285,1.103],[side*.18,-.222,1.104]]);
  }
  oval(head,0xffb19b,0,-.17,1.117,.068,.044,.031);
  line(glasses,gold,.031,[[-.067,0,1.16],[0,.025,1.16],[.067,0,1.16]]);
  const tail = group(body,-.48,-1.23,-.32);
  line(tail,lime,.145,[[0,0,0],[-.58,-.19,0],[-.99,.073,0],[-1,.46,0]]);
  oval(tail,trim,-1,.46,0,.153,.19,.15);
  oval(body,gold,0,-.57,.684,.159,.159,.062);
  oval(body,cream,0,-.57,.745,.065,.065,.018);
  oval(crown,gold,0,1.01,.24,.435,.15,.326);
  for (const i of [-1,0,1]) {
    mesh(crown,new T.ConeGeometry(.182,.346,24),gold,i*.248,1.16,.27).rotation.z=-i*.23;
    oval(crown,cream,i*.289,1.326,.27,.053,.053,.053);
  }
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true;
  new IntersectionObserver(entries => {
    visible = entries.at(-1).isIntersecting;
  }).observe(canvas);
  let x=0, y=0, last=performance.now(), turn=0, drag=null;
  document.addEventListener("pointermove", e=>{
    last=performance.now();
    const rect=canvas.getBoundingClientRect();
    x=Math.tanh((e.clientX-rect.left-rect.width/2)/270);
    y=Math.tanh((e.clientY-rect.top-rect.height/2)/210);
    if (drag !== null) turn=(e.clientX-drag)*.012;
  });
  canvas.onpointerdown=e=>{ drag=e.clientX; canvas.setPointerCapture(e.pointerId); };
  canvas.onlostpointercapture=()=>{drag=null;};
  for (const event of ["keydown","pointerdown","scroll"]) document.addEventListener(event,()=>last=performance.now(),{passive:true});
  let previous=0, start=0, pose="";
  function animate(now) {
    requestAnimationFrame(animate);
    if (!visible || now-previous<30 || !canvas.clientWidth) return;
    previous=now;
    const width=canvas.clientWidth, height=canvas.clientHeight;
    const scale=Math.min(2,devicePixelRatio);
    if (canvas.width!==Math.floor(width*scale)||canvas.height!==Math.floor(height*scale)) {
      renderer.setSize(width*scale,height*scale,false);
      const unit=Math.max(4.24/height,3.94/width)/2;
      Object.assign(camera,{left:-width*unit,right:width*unit,top:height*unit,bottom:-height*unit});
      camera.updateProjectionMatrix();
    }
    const next=now-last>45000 ? "sleeping" : canvas.dataset.pose || "idle";
    if (next!==pose) { pose=next; start=now; }
    const quiet=motion.matches, t=quiet ? 0 : now/1000;
    const sleep=pose==="sleeping", think=pose==="thinking", cheer=pose==="celebrating";
    const wave=pose==="waving" || (canvas.parentElement.id==="portrait" && !sleep && t%9<1.6);
    const blink=sleep ? .085 : Math.min(1,Math.abs(t%4.2-3.9)*12+.06);
    const jump=cheer && !quiet ? Math.max(0,Math.sin((now-start)*.012)) : 0;
    if (drag===null) turn*=.84;
    body.rotation.y=quiet ? 0 : turn;
    body.position.y=-.063+.026*Math.sin(t*2.6)+jump*.21;
    head.rotation.y+=((quiet||sleep ? 0 : x*.4)-head.rotation.y)*.15;
    head.rotation.x+=((sleep ? .23 : quiet ? 0 : y*.205)-head.rotation.x)*.15;
    head.rotation.z+=((think ? .19 : wave ? .105 : .033*Math.sin(t*1.6))-head.rotation.z)*.15;
    happyEyes.visible=cheer;
    for (const eye of eyes) {
      eye.visible=!cheer;
      eye.scale.y=blink;
      eye.position.x=Math.sign(eye.position.x)*.4+(quiet||sleep ? 0 : x*.049);
    }
    arms.forEach((arm,index)=>{
      const raised=cheer || (wave && index===1);
      const angle=raised ? 1.99+.28*Math.sin(t*11) : .37+.066*Math.sin(t*2);
      arm.rotation.z+=((index ? angle : -angle)-arm.rotation.z)*.28;
      arm.rotation.x=raised ? -.82 : -.23;
    });
    tail.rotation.z=.165*Math.sin(t*2.1);
    glasses.visible=canvas.dataset.look==="Specs";
    jacket.visible=canvas.dataset.look==="Violet hoodie";
    crown.visible=canvas.dataset.look==="Crown";
    renderer.render(scene,camera);
  }
  requestAnimationFrame(animate);
  return canvas;
}
