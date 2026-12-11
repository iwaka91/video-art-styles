/* sawah */
const SAWAH={x:-26,z:4};
{const s=grp(world,SAWAH.x,0,SAWAH.z);
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){const px=-8+i*8,pz=-3+j*7;
  const wm=new THREE.Mesh(new THREE.BoxGeometry(7.4,0.1,6.4),new THREE.MeshStandardMaterial({color:col(0x7f9e74),roughness:0.15,metalness:0.1}));wm.position.set(px,0.06,pz);wm.receiveShadow=true;s.add(wm);
  B(s,7.8,0.32,0.4,0x8c6a3e,px,0.16,pz-3.4,0.06);B(s,0.4,0.32,6.8,0x8c6a3e,px-3.9,0.16,pz,0.06)}
 const geo=rb(0.22,0.6,0.22,0.06);const im=new THREE.InstancedMesh(geo,mat(0x58b83f),600);let k=0;const M=new THREE.Matrix4(),r=rng(5);
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let a=0;a<10;a++)for(let b=0;b<9;b++){if(k>=600)break;const px=-8+i*8-3.1+a*0.68,pz=-3+j*7-2.8+b*0.68;const h=0.7+r()*0.5;
  if(j==1&&a>5&&b>3)continue; M.compose(new THREE.Vector3(px,0.3*h,pz),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,r()*1.5,0)),new THREE.Vector3(1,h,1));im.setMatrixAt(k++,M)}
 im.count=k;im.castShadow=true;im.receiveShadow=true;s.add(im)}

