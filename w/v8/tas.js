// Pile de nombres compacte : mêmes valeurs qu'un tableau ordinaire converti à la fin, sans remplir la mémoire
export class Tas{constructor(C,n=4096){this.C=C;this.a=new C(n);this.l=0}
 place(k){if(this.l+k>this.a.length){const b=new this.C(Math.max(this.a.length*2,this.l+k));b.set(this.a);this.a=b}}
 p1(x){this.place(1);this.a[this.l++]=x}
 p2(x,y){this.place(2);const a=this.a,l=this.l;a[l]=x;a[l+1]=y;this.l=l+2}
 p3(x,y,z){this.place(3);const a=this.a,l=this.l;a[l]=x;a[l+1]=y;a[l+2]=z;this.l=l+3}
 fin(){const r=this.a.slice(0,this.l);this.a=null;return r}}
