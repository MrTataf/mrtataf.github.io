(()=>{var Dp=Object.create;var Du=Object.defineProperty;var Np=Object.getOwnPropertyDescriptor;var Op=Object.getOwnPropertyNames;var Fp=Object.getPrototypeOf,Up=Object.prototype.hasOwnProperty;var Bp=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var zp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Op(t))!Up.call(n,s)&&s!==e&&Du(n,s,{get:()=>t[s],enumerable:!(i=Np(t,s))||i.enumerable});return n};var kp=(n,t,e)=>(e=n!=null?Dp(Fp(n)):{},zp(t||!n||!n.__esModule?Du(e,"default",{value:n,enumerable:!0}):e,n));var Sd=Bp((RS,kl)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof kl<"u"&&kl.exports?(kl.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,l=0xdeadbeefcafe,c=(l&16777215)==15715070;function u(r,a,h){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof a>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,a,h):a==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,a))}function f(){return new u(null,void 0,void 0)}function p(r,a,h,d,_,S){for(;--S>=0;){var w=a*this[r++]+h[d]+_;_=Math.floor(w/67108864),h[d++]=w&67108863}return _}function m(r,a,h,d,_,S){for(var w=a&32767,F=a>>15;--S>=0;){var U=this[r]&32767,J=this[r++]>>15,ct=F*U+J*w;U=w*U+((ct&32767)<<15)+h[d]+(_&1073741823),_=(U>>>30)+(ct>>>15)+F*J+(_>>>30),h[d++]=U&1073741823}return _}function g(r,a,h,d,_,S){for(var w=a&16383,F=a>>14;--S>=0;){var U=this[r]&16383,J=this[r++]>>14,ct=F*U+J*w;U=w*U+((ct&16383)<<14)+h[d]+_,_=(U>>28)+(ct>>14)+F*J,h[d++]=U&268435455}return _}c&&e=="Microsoft Internet Explorer"?(u.prototype.am=m,o=30):c&&e!="Netscape"?(u.prototype.am=p,o=26):(u.prototype.am=g,o=28),u.prototype.DB=o,u.prototype.DM=(1<<o)-1,u.prototype.DV=1<<o;var v=52;u.prototype.FV=Math.pow(2,v),u.prototype.F1=v-o,u.prototype.F2=2*o-v;var M="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,y,x;for(y=48,x=0;x<=9;++x)b[y++]=x;for(y=97,x=10;x<36;++x)b[y++]=x;for(y=65,x=10;x<36;++x)b[y++]=x;function R(r){return M.charAt(r)}function I(r,a){var h=b[r.charCodeAt(a)];return h??-1}function T(r){for(var a=this.t-1;a>=0;--a)r[a]=this[a];r.t=this.t,r.s=this.s}function D(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function L(r){var a=f();return a.fromInt(r),a}function O(r,a){var h;if(a==16)h=4;else if(a==8)h=3;else if(a==256)h=8;else if(a==2)h=1;else if(a==32)h=5;else if(a==4)h=2;else{this.fromRadix(r,a);return}this.t=0,this.s=0;for(var d=r.length,_=!1,S=0;--d>=0;){var w=h==8?r[d]&255:I(r,d);if(w<0){r.charAt(d)=="-"&&(_=!0);continue}_=!1,S==0?this[this.t++]=w:S+h>this.DB?(this[this.t-1]|=(w&(1<<this.DB-S)-1)<<S,this[this.t++]=w>>this.DB-S):this[this.t-1]|=w<<S,S+=h,S>=this.DB&&(S-=this.DB)}h==8&&(r[0]&128)!=0&&(this.s=-1,S>0&&(this[this.t-1]|=(1<<this.DB-S)-1<<S)),this.clamp(),_&&u.ZERO.subTo(this,this)}function k(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function P(r){if(this.s<0)return"-"+this.negate().toString(r);var a;if(r==16)a=4;else if(r==8)a=3;else if(r==2)a=1;else if(r==32)a=5;else if(r==4)a=2;else return this.toRadix(r);var h=(1<<a)-1,d,_=!1,S="",w=this.t,F=this.DB-w*this.DB%a;if(w-- >0)for(F<this.DB&&(d=this[w]>>F)>0&&(_=!0,S=R(d));w>=0;)F<a?(d=(this[w]&(1<<F)-1)<<a-F,d|=this[--w]>>(F+=this.DB-a)):(d=this[w]>>(F-=a)&h,F<=0&&(F+=this.DB,--w)),d>0&&(_=!0),_&&(S+=R(d));return _?S:"0"}function C(){var r=f();return u.ZERO.subTo(this,r),r}function z(){return this.s<0?this.negate():this}function Z(r){var a=this.s-r.s;if(a!=0)return a;var h=this.t;if(a=h-r.t,a!=0)return this.s<0?-a:a;for(;--h>=0;)if((a=this[h]-r[h])!=0)return a;return 0}function K(r){var a=1,h;return(h=r>>>16)!=0&&(r=h,a+=16),(h=r>>8)!=0&&(r=h,a+=8),(h=r>>4)!=0&&(r=h,a+=4),(h=r>>2)!=0&&(r=h,a+=2),(h=r>>1)!=0&&(r=h,a+=1),a}function nt(){return this.t<=0?0:this.DB*(this.t-1)+K(this[this.t-1]^this.s&this.DM)}function H(r,a){var h;for(h=this.t-1;h>=0;--h)a[h+r]=this[h];for(h=r-1;h>=0;--h)a[h]=0;a.t=this.t+r,a.s=this.s}function Y(r,a){for(var h=r;h<this.t;++h)a[h-r]=this[h];a.t=Math.max(this.t-r,0),a.s=this.s}function tt(r,a){var h=r%this.DB,d=this.DB-h,_=(1<<d)-1,S=Math.floor(r/this.DB),w=this.s<<h&this.DM,F;for(F=this.t-1;F>=0;--F)a[F+S+1]=this[F]>>d|w,w=(this[F]&_)<<h;for(F=S-1;F>=0;--F)a[F]=0;a[S]=w,a.t=this.t+S+1,a.s=this.s,a.clamp()}function G(r,a){a.s=this.s;var h=Math.floor(r/this.DB);if(h>=this.t){a.t=0;return}var d=r%this.DB,_=this.DB-d,S=(1<<d)-1;a[0]=this[h]>>d;for(var w=h+1;w<this.t;++w)a[w-h-1]|=(this[w]&S)<<_,a[w-h]=this[w]>>d;d>0&&(a[this.t-h-1]|=(this.s&S)<<_),a.t=this.t-h,a.clamp()}function lt(r,a){for(var h=0,d=0,_=Math.min(r.t,this.t);h<_;)d+=this[h]-r[h],a[h++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d-=r.s;h<this.t;)d+=this[h],a[h++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;h<r.t;)d-=r[h],a[h++]=d&this.DM,d>>=this.DB;d-=r.s}a.s=d<0?-1:0,d<-1?a[h++]=this.DV+d:d>0&&(a[h++]=d),a.t=h,a.clamp()}function at(r,a){var h=this.abs(),d=r.abs(),_=h.t;for(a.t=_+d.t;--_>=0;)a[_]=0;for(_=0;_<d.t;++_)a[_+h.t]=h.am(0,d[_],a,_,0,h.t);a.s=0,a.clamp(),this.s!=r.s&&u.ZERO.subTo(a,a)}function Mt(r){for(var a=this.abs(),h=r.t=2*a.t;--h>=0;)r[h]=0;for(h=0;h<a.t-1;++h){var d=a.am(h,a[h],r,2*h,0,1);(r[h+a.t]+=a.am(h+1,2*a[h],r,2*h+1,d,a.t-h-1))>=a.DV&&(r[h+a.t]-=a.DV,r[h+a.t+1]=1)}r.t>0&&(r[r.t-1]+=a.am(h,a[h],r,2*h,0,1)),r.s=0,r.clamp()}function Bt(r,a,h){var d=r.abs();if(!(d.t<=0)){var _=this.abs();if(_.t<d.t){a?.fromInt(0),h!=null&&this.copyTo(h);return}h==null&&(h=f());var S=f(),w=this.s,F=r.s,U=this.DB-K(d[d.t-1]);U>0?(d.lShiftTo(U,S),_.lShiftTo(U,h)):(d.copyTo(S),_.copyTo(h));var J=S.t,ct=S[J-1];if(ct!=0){var st=ct*(1<<this.F1)+(J>1?S[J-2]>>this.F2:0),St=this.FV/st,jt=(1<<this.F1)/st,ge=1<<this.F2,_e=h.t,Ne=_e-J,yn=a??f();for(S.dlShiftTo(Ne,yn),h.compareTo(yn)>=0&&(h[h.t++]=1,h.subTo(yn,h)),u.ONE.dlShiftTo(J,yn),yn.subTo(S,S);S.t<J;)S[S.t++]=0;for(;--Ne>=0;){var si=h[--_e]==ct?this.DM:Math.floor(h[_e]*St+(h[_e-1]+ge)*jt);if((h[_e]+=S.am(0,si,h,Ne,0,J))<si)for(S.dlShiftTo(Ne,yn),h.subTo(yn,h);h[_e]<--si;)h.subTo(yn,h)}a!=null&&(h.drShiftTo(J,a),w!=F&&u.ZERO.subTo(a,a)),h.t=J,h.clamp(),U>0&&h.rShiftTo(U,h),w<0&&u.ZERO.subTo(h,h)}}}function Zt(r){var a=f();return this.abs().divRemTo(r,null,a),this.s<0&&a.compareTo(u.ZERO)>0&&r.subTo(a,a),a}function $t(r){this.m=r}function re(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function rt(r){return r}function ht(r){r.divRemTo(this.m,null,r)}function Ct(r,a,h){r.multiplyTo(a,h),this.reduce(h)}function ne(r,a){r.squareTo(a),this.reduce(a)}$t.prototype.convert=re,$t.prototype.revert=rt,$t.prototype.reduce=ht,$t.prototype.mulTo=Ct,$t.prototype.sqrTo=ne;function Vt(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var a=r&3;return a=a*(2-(r&15)*a)&15,a=a*(2-(r&255)*a)&255,a=a*(2-((r&65535)*a&65535))&65535,a=a*(2-r*a%this.DV)%this.DV,a>0?this.DV-a:-a}function ce(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function sn(r){var a=f();return r.abs().dlShiftTo(this.m.t,a),a.divRemTo(this.m,null,a),r.s<0&&a.compareTo(u.ZERO)>0&&this.m.subTo(a,a),a}function B(r){var a=f();return r.copyTo(a),this.reduce(a),a}function Oe(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var a=0;a<this.m.t;++a){var h=r[a]&32767,d=h*this.mpl+((h*this.mph+(r[a]>>15)*this.mpl&this.um)<<15)&r.DM;for(h=a+this.m.t,r[h]+=this.m.am(0,d,r,a,0,this.m.t);r[h]>=r.DV;)r[h]-=r.DV,r[++h]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function se(r,a){r.squareTo(a),this.reduce(a)}function Qt(r,a,h){r.multiplyTo(a,h),this.reduce(h)}ce.prototype.convert=sn,ce.prototype.revert=B,ce.prototype.reduce=Oe,ce.prototype.mulTo=Qt,ce.prototype.sqrTo=se;function Nt(){return(this.t>0?this[0]&1:this.s)==0}function Fe(r,a){if(r>4294967295||r<1)return u.ONE;var h=f(),d=f(),_=a.convert(this),S=K(r)-1;for(_.copyTo(h);--S>=0;)if(a.sqrTo(h,d),(r&1<<S)>0)a.mulTo(d,_,h);else{var w=h;h=d,d=w}return a.revert(h)}function Ot(r,a){var h;return r<256||a.isEven()?h=new $t(a):h=new ce(a),this.exp(r,h)}u.prototype.copyTo=T,u.prototype.fromInt=D,u.prototype.fromString=O,u.prototype.clamp=k,u.prototype.dlShiftTo=H,u.prototype.drShiftTo=Y,u.prototype.lShiftTo=tt,u.prototype.rShiftTo=G,u.prototype.subTo=lt,u.prototype.multiplyTo=at,u.prototype.squareTo=Mt,u.prototype.divRemTo=Bt,u.prototype.invDigit=Vt,u.prototype.isEven=Nt,u.prototype.exp=Fe,u.prototype.toString=P,u.prototype.negate=C,u.prototype.abs=z,u.prototype.compareTo=Z,u.prototype.bitLength=nt,u.prototype.mod=Zt,u.prototype.modPowInt=Ot,u.ZERO=L(0),u.ONE=L(1);function he(){var r=f();return this.copyTo(r),r}function Ke(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Xe(){return this.t==0?this.s:this[0]<<24>>24}function N(){return this.t==0?this.s:this[0]<<16>>16}function E(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function q(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function it(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var a=this.chunkSize(r),h=Math.pow(r,a),d=L(h),_=f(),S=f(),w="";for(this.divRemTo(d,_,S);_.signum()>0;)w=(h+S.intValue()).toString(r).substr(1)+w,_.divRemTo(d,_,S);return S.intValue().toString(r)+w}function ut(r,a){this.fromInt(0),a==null&&(a=10);for(var h=this.chunkSize(a),d=Math.pow(a,h),_=!1,S=0,w=0,F=0;F<r.length;++F){var U=I(r,F);if(U<0){r.charAt(F)=="-"&&this.signum()==0&&(_=!0);continue}w=a*w+U,++S>=h&&(this.dMultiply(d),this.dAddOffset(w,0),S=0,w=0)}S>0&&(this.dMultiply(Math.pow(a,S)),this.dAddOffset(w,0)),_&&u.ZERO.subTo(this,this)}function et(r,a,h){if(typeof a=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,h),this.testBit(r-1)||this.bitwiseTo(u.ONE.shiftLeft(r-1),Ft,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(a);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(u.ONE.shiftLeft(r-1),this);else{var d=new Array,_=r&7;d.length=(r>>3)+1,a.nextBytes(d),_>0?d[0]&=(1<<_)-1:d[0]=0,this.fromString(d,256)}}function kt(){var r=this.t,a=new Array;a[0]=this.s;var h=this.DB-r*this.DB%8,d,_=0;if(r-- >0)for(h<this.DB&&(d=this[r]>>h)!=(this.s&this.DM)>>h&&(a[_++]=d|this.s<<this.DB-h);r>=0;)h<8?(d=(this[r]&(1<<h)-1)<<8-h,d|=this[--r]>>(h+=this.DB-8)):(d=this[r]>>(h-=8)&255,h<=0&&(h+=this.DB,--r)),(d&128)!=0&&(d|=-256),_==0&&(this.s&128)!=(d&128)&&++_,(_>0||d!=this.s)&&(a[_++]=d);return a}function _t(r){return this.compareTo(r)==0}function Ut(r){return this.compareTo(r)<0?this:r}function zt(r){return this.compareTo(r)>0?this:r}function vt(r,a,h){var d,_,S=Math.min(r.t,this.t);for(d=0;d<S;++d)h[d]=a(this[d],r[d]);if(r.t<this.t){for(_=r.s&this.DM,d=S;d<this.t;++d)h[d]=a(this[d],_);h.t=this.t}else{for(_=this.s&this.DM,d=S;d<r.t;++d)h[d]=a(_,r[d]);h.t=r.t}h.s=a(this.s,r.s),h.clamp()}function wt(r,a){return r&a}function Kt(r){var a=f();return this.bitwiseTo(r,wt,a),a}function Ft(r,a){return r|a}function bt(r){var a=f();return this.bitwiseTo(r,Ft,a),a}function oe(r,a){return r^a}function V(r){var a=f();return this.bitwiseTo(r,oe,a),a}function gt(r,a){return r&~a}function yt(r){var a=f();return this.bitwiseTo(r,gt,a),a}function Pt(){for(var r=f(),a=0;a<this.t;++a)r[a]=this.DM&~this[a];return r.t=this.t,r.s=~this.s,r}function ft(r){var a=f();return r<0?this.rShiftTo(-r,a):this.lShiftTo(r,a),a}function ot(r){var a=f();return r<0?this.lShiftTo(-r,a):this.rShiftTo(r,a),a}function Lt(r){if(r==0)return-1;var a=0;return(r&65535)==0&&(r>>=16,a+=16),(r&255)==0&&(r>>=8,a+=8),(r&15)==0&&(r>>=4,a+=4),(r&3)==0&&(r>>=2,a+=2),(r&1)==0&&++a,a}function ie(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Lt(this[r]);return this.s<0?this.t*this.DB:-1}function Re(r){for(var a=0;r!=0;)r&=r-1,++a;return a}function be(){for(var r=0,a=this.s&this.DM,h=0;h<this.t;++h)r+=Re(this[h]^a);return r}function Yn(r){var a=Math.floor(r/this.DB);return a>=this.t?this.s!=0:(this[a]&1<<r%this.DB)!=0}function Nn(r,a){var h=u.ONE.shiftLeft(r);return this.bitwiseTo(h,a,h),h}function Xo(r){return this.changeBit(r,Ft)}function vi(r){return this.changeBit(r,gt)}function Fs(r){return this.changeBit(r,oe)}function Wo(r,a){for(var h=0,d=0,_=Math.min(r.t,this.t);h<_;)d+=this[h]+r[h],a[h++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d+=r.s;h<this.t;)d+=this[h],a[h++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;h<r.t;)d+=r[h],a[h++]=d&this.DM,d>>=this.DB;d+=r.s}a.s=d<0?-1:0,d>0?a[h++]=d:d<-1&&(a[h++]=this.DV+d),a.t=h,a.clamp()}function Yo(r){var a=f();return this.addTo(r,a),a}function zr(r){var a=f();return this.subTo(r,a),a}function qo(r){var a=f();return this.multiplyTo(r,a),a}function kr(){var r=f();return this.squareTo(r),r}function Zo(r){var a=f();return this.divRemTo(r,a,null),a}function Jo(r){var a=f();return this.divRemTo(r,null,a),a}function fc(r){var a=f(),h=f();return this.divRemTo(r,a,h),new Array(a,h)}function dc(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function pc(r,a){if(r!=0){for(;this.t<=a;)this[this.t++]=0;for(this[a]+=r;this[a]>=this.DV;)this[a]-=this.DV,++a>=this.t&&(this[this.t++]=0),++this[a]}}function or(){}function $o(r){return r}function mc(r,a,h){r.multiplyTo(a,h)}function A(r,a){r.squareTo(a)}or.prototype.convert=$o,or.prototype.revert=$o,or.prototype.mulTo=mc,or.prototype.sqrTo=A;function W(r){return this.exp(r,new or)}function j(r,a,h){var d=Math.min(this.t+r.t,a);for(h.s=0,h.t=d;d>0;)h[--d]=0;var _;for(_=h.t-this.t;d<_;++d)h[d+this.t]=this.am(0,r[d],h,d,0,this.t);for(_=Math.min(r.t,a);d<_;++d)this.am(0,r[d],h,d,0,a-d);h.clamp()}function Q(r,a,h){--a;var d=h.t=this.t+r.t-a;for(h.s=0;--d>=0;)h[d]=0;for(d=Math.max(a-this.t,0);d<r.t;++d)h[this.t+d-a]=this.am(a-d,r[d],h,0,0,this.t+d-a);h.clamp(),h.drShiftTo(1,h)}function X(r){this.r2=f(),this.q3=f(),u.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function pt(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var a=f();return r.copyTo(a),this.reduce(a),a}function Et(r){return r}function Rt(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function At(r,a){r.squareTo(a),this.reduce(a)}function Jt(r,a,h){r.multiplyTo(a,h),this.reduce(h)}X.prototype.convert=pt,X.prototype.revert=Et,X.prototype.reduce=Rt,X.prototype.mulTo=Jt,X.prototype.sqrTo=At;function te(r,a){var h=r.bitLength(),d,_=L(1),S;if(h<=0)return _;h<18?d=1:h<48?d=3:h<144?d=4:h<768?d=5:d=6,h<8?S=new $t(a):a.isEven()?S=new X(a):S=new ce(a);var w=new Array,F=3,U=d-1,J=(1<<d)-1;if(w[1]=S.convert(this),d>1){var ct=f();for(S.sqrTo(w[1],ct);F<=J;)w[F]=f(),S.mulTo(ct,w[F-2],w[F]),F+=2}var st=r.t-1,St,jt=!0,ge=f(),_e;for(h=K(r[st])-1;st>=0;){for(h>=U?St=r[st]>>h-U&J:(St=(r[st]&(1<<h+1)-1)<<U-h,st>0&&(St|=r[st-1]>>this.DB+h-U)),F=d;(St&1)==0;)St>>=1,--F;if((h-=F)<0&&(h+=this.DB,--st),jt)w[St].copyTo(_),jt=!1;else{for(;F>1;)S.sqrTo(_,ge),S.sqrTo(ge,_),F-=2;F>0?S.sqrTo(_,ge):(_e=_,_=ge,ge=_e),S.mulTo(ge,w[St],_)}for(;st>=0&&(r[st]&1<<h)==0;)S.sqrTo(_,ge),_e=_,_=ge,ge=_e,--h<0&&(h=this.DB-1,--st)}return S.revert(_)}function Ht(r){var a=this.s<0?this.negate():this.clone(),h=r.s<0?r.negate():r.clone();if(a.compareTo(h)<0){var d=a;a=h,h=d}var _=a.getLowestSetBit(),S=h.getLowestSetBit();if(S<0)return a;for(_<S&&(S=_),S>0&&(a.rShiftTo(S,a),h.rShiftTo(S,h));a.signum()>0;)(_=a.getLowestSetBit())>0&&a.rShiftTo(_,a),(_=h.getLowestSetBit())>0&&h.rShiftTo(_,h),a.compareTo(h)>=0?(a.subTo(h,a),a.rShiftTo(1,a)):(h.subTo(a,h),h.rShiftTo(1,h));return S>0&&h.lShiftTo(S,h),h}function pe(r){if(r<=0)return 0;var a=this.DV%r,h=this.s<0?r-1:0;if(this.t>0)if(a==0)h=this[0]%r;else for(var d=this.t-1;d>=0;--d)h=(a*h+this[d])%r;return h}function Ee(r){var a=r.isEven();if(this.isEven()&&a||r.signum()==0)return u.ZERO;for(var h=r.clone(),d=this.clone(),_=L(1),S=L(0),w=L(0),F=L(1);h.signum()!=0;){for(;h.isEven();)h.rShiftTo(1,h),a?((!_.isEven()||!S.isEven())&&(_.addTo(this,_),S.subTo(r,S)),_.rShiftTo(1,_)):S.isEven()||S.subTo(r,S),S.rShiftTo(1,S);for(;d.isEven();)d.rShiftTo(1,d),a?((!w.isEven()||!F.isEven())&&(w.addTo(this,w),F.subTo(r,F)),w.rShiftTo(1,w)):F.isEven()||F.subTo(r,F),F.rShiftTo(1,F);h.compareTo(d)>=0?(h.subTo(d,h),a&&_.subTo(w,_),S.subTo(F,S)):(d.subTo(h,d),a&&w.subTo(_,w),F.subTo(S,F))}if(d.compareTo(u.ONE)!=0)return u.ZERO;if(F.compareTo(r)>=0)return F.subtract(r);if(F.signum()<0)F.addTo(r,F);else return F;return F.signum()<0?F.add(r):F}var me=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],De=(1<<26)/me[me.length-1];function Ce(r){var a,h=this.abs();if(h.t==1&&h[0]<=me[me.length-1]){for(a=0;a<me.length;++a)if(h[0]==me[a])return!0;return!1}if(h.isEven())return!1;for(a=1;a<me.length;){for(var d=me[a],_=a+1;_<me.length&&d<De;)d*=me[_++];for(d=h.modInt(d);a<_;)if(d%me[a++]==0)return!1}return h.millerRabin(r)}function Xt(r){var a=this.subtract(u.ONE),h=a.getLowestSetBit();if(h<=0)return!1;var d=a.shiftRight(h);r=r+1>>1,r>me.length&&(r=me.length);for(var _=f(),S=0;S<r;++S){_.fromInt(me[Math.floor(Math.random()*me.length)]);var w=_.modPow(d,this);if(w.compareTo(u.ONE)!=0&&w.compareTo(a)!=0){for(var F=1;F++<h&&w.compareTo(a)!=0;)if(w=w.modPowInt(2,this),w.compareTo(u.ONE)==0)return!1;if(w.compareTo(a)!=0)return!1}}return!0}u.prototype.chunkSize=E,u.prototype.toRadix=it,u.prototype.fromRadix=ut,u.prototype.fromNumber=et,u.prototype.bitwiseTo=vt,u.prototype.changeBit=Nn,u.prototype.addTo=Wo,u.prototype.dMultiply=dc,u.prototype.dAddOffset=pc,u.prototype.multiplyLowerTo=j,u.prototype.multiplyUpperTo=Q,u.prototype.modInt=pe,u.prototype.millerRabin=Xt,u.prototype.clone=he,u.prototype.intValue=Ke,u.prototype.byteValue=Xe,u.prototype.shortValue=N,u.prototype.signum=q,u.prototype.toByteArray=kt,u.prototype.equals=_t,u.prototype.min=Ut,u.prototype.max=zt,u.prototype.and=Kt,u.prototype.or=bt,u.prototype.xor=V,u.prototype.andNot=yt,u.prototype.not=Pt,u.prototype.shiftLeft=ft,u.prototype.shiftRight=ot,u.prototype.getLowestSetBit=ie,u.prototype.bitCount=be,u.prototype.testBit=Yn,u.prototype.setBit=Xo,u.prototype.clearBit=vi,u.prototype.flipBit=Fs,u.prototype.add=Yo,u.prototype.subtract=zr,u.prototype.multiply=qo,u.prototype.divide=Zo,u.prototype.remainder=Jo,u.prototype.divideAndRemainder=fc,u.prototype.modPow=te,u.prototype.modInverse=Ee,u.prototype.pow=W,u.prototype.gcd=Ht,u.prototype.isProbablePrime=Ce,u.prototype.square=kr;var Dt=u;Dt.prototype.IsNegative=function(){return this.compareTo(Dt.ZERO)==-1},Dt.op_Equality=function(r,a){return r.compareTo(a)==0},Dt.op_Inequality=function(r,a){return r.compareTo(a)!=0},Dt.op_GreaterThan=function(r,a){return r.compareTo(a)>0},Dt.op_LessThan=function(r,a){return r.compareTo(a)<0},Dt.op_Addition=function(r,a){return new Dt(r,void 0,void 0).add(new Dt(a,void 0,void 0))},Dt.op_Subtraction=function(r,a){return new Dt(r,void 0,void 0).subtract(new Dt(a,void 0,void 0))},Dt.Int128Mul=function(r,a){return new Dt(r,void 0,void 0).multiply(new Dt(a,void 0,void 0))},Dt.op_Division=function(r,a){return r.divide(a)},Dt.prototype.ToDouble=function(){return parseFloat(this.toString())};var ye=function(r,a){var h;if(typeof Object.getOwnPropertyNames>"u"){for(h in a.prototype)(typeof r.prototype[h]>"u"||r.prototype[h]===Object.prototype[h])&&(r.prototype[h]=a.prototype[h]);for(h in a)typeof r[h]>"u"&&(r[h]=a[h]);r.$baseCtor=a}else{for(var d=Object.getOwnPropertyNames(a.prototype),_=0;_<d.length;_++)typeof Object.getOwnPropertyDescriptor(r.prototype,d[_])>"u"&&Object.defineProperty(r.prototype,d[_],Object.getOwnPropertyDescriptor(a.prototype,d[_]));for(h in a)typeof r[h]>"u"&&(r[h]=a[h]);r.$baseCtor=a}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,a){this.X=r,this.Y=a},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,a=this.m_Parent;a!==null;)r=!r,a=a.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var a=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=a},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,a=this.m_AllPolys.length;r<a;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},ye(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,a){return Math.max(r,a)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,a=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,a===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(a===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(a===1)if(r[0]instanceof n.DoublePoint){var h=r[0];this.X=n.Clipper.Round(h.X),this.Y=n.Clipper.Round(h.Y),this.Z=0}else{var d=r[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(a===2)this.X=r[0],this.Y=r[1];else if(a===1)if(r[0]instanceof n.DoublePoint){var h=r[0];this.X=n.Clipper.Round(h.X),this.Y=n.Clipper.Round(h.Y)}else{var d=r[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,a){return r.X===a.X&&r.Y===a.Y},n.IntPoint.op_Inequality=function(r,a){return r.X!==a.X||r.Y!==a.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,a,h){this.X=r,this.Y=a,n.use_xyz&&(typeof h>"u"?this.Z=0:this.Z=h)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,a=r.length;if(a===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(a===1){var h=r[0];this.left=h.left,this.top=h.top,this.right=h.right,this.bottom=h.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,a,h,d){this.left=r,this.top=a,this.right=h,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,a){var h=a.Pt.Y-r.Pt.Y;return h>0?1:h<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,a){var h=a;do{if(n.IntPoint.op_Equality(h.Pt,r))return!0;h=h.Next}while(h!==a);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,a,h,d){return d?r.X===a.X&&r.Y===a.Y||r.X===h.X&&r.Y===h.Y||r.X>a.X==r.X<h.X&&r.Y>a.Y==r.Y<h.Y&&Dt.op_Equality(Dt.Int128Mul(r.X-a.X,h.Y-a.Y),Dt.Int128Mul(h.X-a.X,r.Y-a.Y)):r.X===a.X&&r.Y===a.Y||r.X===h.X&&r.Y===h.Y||r.X>a.X==r.X<h.X&&r.Y>a.Y==r.Y<h.Y&&(r.X-a.X)*(h.Y-a.Y)===(h.X-a.X)*(r.Y-a.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,a,h){for(var d=a;;){if(this.PointOnLineSegment(r,d.Pt,d.Next.Pt,h))return!0;if(d=d.Next,d===a)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,a=r.length,h,d,_,S,w,F,U;return a===3?(h=r[0],d=r[1],U=r[2],U?Dt.op_Equality(Dt.Int128Mul(h.Delta.Y,d.Delta.X),Dt.Int128Mul(h.Delta.X,d.Delta.Y)):n.Cast_Int64(h.Delta.Y*d.Delta.X)===n.Cast_Int64(h.Delta.X*d.Delta.Y)):a===4?(_=r[0],S=r[1],w=r[2],U=r[3],U?Dt.op_Equality(Dt.Int128Mul(_.Y-S.Y,S.X-w.X),Dt.Int128Mul(_.X-S.X,S.Y-w.Y)):n.Cast_Int64((_.Y-S.Y)*(S.X-w.X))-n.Cast_Int64((_.X-S.X)*(S.Y-w.Y))===0):(_=r[0],S=r[1],w=r[2],F=r[3],U=r[4],U?Dt.op_Equality(Dt.Int128Mul(_.Y-S.Y,w.X-F.X),Dt.Int128Mul(_.X-S.X,w.Y-F.Y)):n.Cast_Int64((_.Y-S.Y)*(w.X-F.X))-n.Cast_Int64((_.X-S.X)*(w.Y-F.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,a,h){return h?Dt.op_Equality(Dt.Int128Mul(r.Delta.Y,a.Delta.X),Dt.Int128Mul(r.Delta.X,a.Delta.Y)):n.Cast_Int64(r.Delta.Y*a.Delta.X)===n.Cast_Int64(r.Delta.X*a.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,a,h,d){return d?Dt.op_Equality(Dt.Int128Mul(r.Y-a.Y,a.X-h.X),Dt.Int128Mul(r.X-a.X,a.Y-h.Y)):n.Cast_Int64((r.Y-a.Y)*(a.X-h.X))-n.Cast_Int64((r.X-a.X)*(a.Y-h.Y))===0},n.ClipperBase.SlopesEqual5=function(r,a,h,d,_){return _?Dt.op_Equality(Dt.Int128Mul(r.Y-a.Y,h.X-d.X),Dt.Int128Mul(r.X-a.X,h.Y-d.Y)):n.Cast_Int64((r.Y-a.Y)*(h.X-d.X))-n.Cast_Int64((r.X-a.X)*(h.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,a=this.m_edges.length;r<a;++r){for(var h=0,d=this.m_edges[r].length;h<d;++h)this.m_edges[r][h]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,a){a.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(a.Value=!0,this.RangeTest(r,a))},n.ClipperBase.prototype.InitEdge=function(r,a,h,d){r.Next=a,r.Prev=h,r.Curr.X=d.X,r.Curr.Y=d.Y,n.use_xyz&&(r.Curr.Z=d.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,a){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=a},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var a;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(a=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){a.Prev.Bot.X<r.Bot.X&&(r=a);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,a){var h,d=r,_;if(d.OutIdx===n.ClipperBase.Skip){if(r=d,a){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===d)a?d=r.Next:d=r.Prev;else{a?r=d.Next:r=d.Prev;var S=new n.LocalMinima;S.Next=null,S.Y=r.Bot.Y,S.LeftBound=null,S.RightBound=r,r.WindDelta=0,d=this.ProcessBound(r,a),this.InsertLocalMinima(S)}return d}if(r.Dx===n.ClipperBase.horizontal&&(a?h=r.Prev:h=r.Next,h.Dx===n.ClipperBase.horizontal?h.Bot.X!==r.Bot.X&&h.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):h.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),h=r,a){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(_=d;_.Prev.Dx===n.ClipperBase.horizontal;)_=_.Prev;_.Prev.Top.X>d.Next.Top.X&&(d=_.Prev)}for(;r!==d;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==h&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==h&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(_=d;_.Next.Dx===n.ClipperBase.horizontal;)_=_.Next;(_.Next.Top.X===d.Prev.Top.X||_.Next.Top.X>d.Prev.Top.X)&&(d=_.Next)}for(;r!==d;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==h&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==h&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(r,a,h){n.use_lines?!h&&a===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):h||n.Error("AddPath: Open paths have been disabled.");var d=r.length-1;if(h)for(;d>0&&n.IntPoint.op_Equality(r[d],r[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(r[d],r[d-1]);)--d;if(h&&d<2||!h&&d<1)return!1;for(var _=new Array,S=0;S<=d;S++)_.push(new n.TEdge);var w=!0;_[1].Curr.X=r[1].X,_[1].Curr.Y=r[1].Y,n.use_xyz&&(_[1].Curr.Z=r[1].Z);var F={Value:this.m_UseFullRange};this.RangeTest(r[0],F),this.m_UseFullRange=F.Value,F.Value=this.m_UseFullRange,this.RangeTest(r[d],F),this.m_UseFullRange=F.Value,this.InitEdge(_[0],_[1],_[d],r[0]),this.InitEdge(_[d],_[0],_[d-1],r[d]);for(var S=d-1;S>=1;--S)F.Value=this.m_UseFullRange,this.RangeTest(r[S],F),this.m_UseFullRange=F.Value,this.InitEdge(_[S],_[S+1],_[S-1],r[S]);for(var U=_[0],J=U,ct=U;;){if(J.Curr===J.Next.Curr&&(h||J.Next!==U)){if(J===J.Next)break;J===U&&(U=J.Next),J=this.RemoveEdge(J),ct=J;continue}if(J.Prev===J.Next)break;if(h&&n.ClipperBase.SlopesEqual4(J.Prev.Curr,J.Curr,J.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(J.Prev.Curr,J.Curr,J.Next.Curr))){J===U&&(U=J.Next),J=this.RemoveEdge(J),J=J.Prev,ct=J;continue}if(J=J.Next,J===ct||!h&&J.Next===U)break}if(!h&&J===J.Next||h&&J.Prev===J.Next)return!1;h||(this.m_HasOpenPaths=!0,U.Prev.OutIdx=n.ClipperBase.Skip),J=U;do this.InitEdge2(J,a),J=J.Next,w&&J.Curr.Y!==U.Curr.Y&&(w=!1);while(J!==U);if(w){if(h)return!1;J.Prev.OutIdx=n.ClipperBase.Skip;var st=new n.LocalMinima;for(st.Next=null,st.Y=J.Bot.Y,st.LeftBound=null,st.RightBound=J,st.RightBound.Side=n.EdgeSide.esRight,st.RightBound.WindDelta=0;J.Bot.X!==J.Prev.Top.X&&this.ReverseHorizontal(J),J.Next.OutIdx!==n.ClipperBase.Skip;)J.NextInLML=J.Next,J=J.Next;return this.InsertLocalMinima(st),this.m_edges.push(_),!0}this.m_edges.push(_);var St,jt=null;for(n.IntPoint.op_Equality(J.Prev.Bot,J.Prev.Top)&&(J=J.Next);J=this.FindNextLocMin(J),J!==jt;){jt===null&&(jt=J);var st=new n.LocalMinima;st.Next=null,st.Y=J.Bot.Y,J.Dx<J.Prev.Dx?(st.LeftBound=J.Prev,st.RightBound=J,St=!1):(st.LeftBound=J,st.RightBound=J.Prev,St=!0),st.LeftBound.Side=n.EdgeSide.esLeft,st.RightBound.Side=n.EdgeSide.esRight,h?st.LeftBound.Next===st.RightBound?st.LeftBound.WindDelta=-1:st.LeftBound.WindDelta=1:st.LeftBound.WindDelta=0,st.RightBound.WindDelta=-st.LeftBound.WindDelta,J=this.ProcessBound(st.LeftBound,St),J.OutIdx===n.ClipperBase.Skip&&(J=this.ProcessBound(J,St));var ge=this.ProcessBound(st.RightBound,!St);ge.OutIdx===n.ClipperBase.Skip&&(ge=this.ProcessBound(ge,!St)),st.LeftBound.OutIdx===n.ClipperBase.Skip?st.LeftBound=null:st.RightBound.OutIdx===n.ClipperBase.Skip&&(st.RightBound=null),this.InsertLocalMinima(st),St||(J=ge)}return!0},n.ClipperBase.prototype.AddPaths=function(r,a,h){for(var d=!1,_=0,S=r.length;_<S;++_)this.AddPath(r[_],a,h)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,a,h){return n.IntPoint.op_Equality(r,h)||n.IntPoint.op_Equality(r,a)||n.IntPoint.op_Equality(h,a)?!1:r.X!==h.X?a.X>r.X==a.X<h.X:a.Y>r.Y==a.Y<h.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var a=r.Next;return r.Prev=null,a},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var a=this.m_MinimaList;a.Next!==null&&r.Y<a.Next.Y;)a=a.Next;r.Next=a.Next,a.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,a){return a.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var a=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=a,n.use_xyz&&(a=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=a)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var a=r.LeftBound;a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),a=r.RightBound,a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var a=new n.Scanbeam;a.Y=r,a.Next=this.m_Scanbeam,this.m_Scanbeam=a}else{for(var h=this.m_Scanbeam;h.Next!==null&&r<=h.Next.Y;)h=h.Next;if(r===h.Y)return;var d=new n.Scanbeam;d.Y=r,d.Next=h.Next,h.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var a=this.m_PolyOuts[r];a.Pts=null,a=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var a=r.PrevInAEL,h=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,a!==null?a.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,h!==null&&(h.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=a,r.NextInAEL=h,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,a){if(!(r.NextInAEL===r.PrevInAEL||a.NextInAEL===a.PrevInAEL)){if(r.NextInAEL===a){var h=a.NextInAEL;h!==null&&(h.PrevInAEL=r);var d=r.PrevInAEL;d!==null&&(d.NextInAEL=a),a.PrevInAEL=d,a.NextInAEL=r,r.PrevInAEL=a,r.NextInAEL=h}else if(a.NextInAEL===r){var _=r.NextInAEL;_!==null&&(_.PrevInAEL=a);var S=a.PrevInAEL;S!==null&&(S.NextInAEL=r),r.PrevInAEL=S,r.NextInAEL=a,a.PrevInAEL=r,a.NextInAEL=_}else{var w=r.NextInAEL,F=r.PrevInAEL;r.NextInAEL=a.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=a.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),a.NextInAEL=w,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=a),a.PrevInAEL=F,a.PrevInAEL!==null&&(a.PrevInAEL.NextInAEL=a)}r.PrevInAEL===null?this.m_ActiveEdges=r:a.PrevInAEL===null&&(this.m_ActiveEdges=a)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var a=r.PrevInAEL,h=r.NextInAEL;a===null&&h===null&&r!==this.m_ActiveEdges||(a!==null?a.NextInAEL=h:this.m_ActiveEdges=h,h!==null&&(h.PrevInAEL=a),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var a=new n.Maxima;if(a.X=r,this.m_Maxima===null)this.m_Maxima=a,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)a.Next=this.m_Maxima,a.Prev=null,this.m_Maxima=a;else{for(var h=this.m_Maxima;h.Next!==null&&r>=h.Next.X;)h=h.Next;if(r===h.X)return;a.Next=h.Next,a.Prev=h,h.Next!==null&&(h.Next.Prev=a),h.Next=a}},n.Clipper.prototype.Execute=function(){var r=arguments,a=r.length,h=r[1]instanceof n.PolyTree;if(a===4&&!h){var d=r[0],_=r[1],S=r[2],w=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(_),this.m_SubjFillType=S,this.m_ClipFillType=w,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var F=this.ExecuteInternal();F&&this.BuildResult(_)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(a===4&&h){var d=r[0],U=r[1],S=r[2],w=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=S,this.m_ClipFillType=w,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var F=this.ExecuteInternal();F&&this.BuildResult2(U)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(a===2&&!h){var d=r[0],_=r[1];return this.Execute(d,_,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(a===2&&h){var d=r[0],U=r[1];return this.Execute(d,U,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var a=r.FirstLeft;a!==null&&(a.IsHole===r.IsHole||a.Pts===null);)a=a.FirstLeft;r.FirstLeft=a}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},a={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(a)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(a.v))return!1;this.ProcessEdgesAtTopOfScanbeam(a.v),r.v=a.v,this.InsertLocalMinimaIntoAEL(r.v)}var h,d,_;for(d=0,_=this.m_PolyOuts.length;d<_;d++)h=this.m_PolyOuts[d],!(h.Pts===null||h.IsOpen)&&(h.IsHole^this.ReverseSolution)==this.Area$1(h)>0&&this.ReversePolyPtLinks(h.Pts);for(this.JoinCommonEdges(),d=0,_=this.m_PolyOuts.length;d<_;d++)h=this.m_PolyOuts[d],h.Pts!==null&&(h.IsOpen?this.FixupOutPolyline(h):this.FixupOutPolygon(h));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,a=this.m_PolyOuts.length;r<a;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,a,h){var d=new n.Join;d.OutPt1=r,d.OutPt2=a,d.OffPt.X=h.X,d.OffPt.Y=h.Y,n.use_xyz&&(d.OffPt.Z=h.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(r,a){var h=new n.Join;h.OutPt1=r,h.OffPt.X=a.X,h.OffPt.Y=a.Y,n.use_xyz&&(h.OffPt.Z=a.Z),this.m_GhostJoins.push(h)},n.Clipper.prototype.SetZ=function(r,a,h){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,a.Bot)?r.Z=a.Bot.Z:n.IntPoint.op_Equality(r,a.Top)?r.Z=a.Top.Z:n.IntPoint.op_Equality(r,h.Bot)?r.Z=h.Bot.Z:n.IntPoint.op_Equality(r,h.Top)?r.Z=h.Top.Z:this.ZFillFunction(a.Bot,a.Top,h.Bot,h.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var a={},h,d;this.PopLocalMinima(r,a);){h=a.v.LeftBound,d=a.v.RightBound;var _=null;if(h===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(_=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(h,null),this.SetWindingCount(h),this.IsContributing(h)&&(_=this.AddOutPt(h,h.Bot)),this.InsertScanbeam(h.Top.Y)):(this.InsertEdgeIntoAEL(h,null),this.InsertEdgeIntoAEL(d,h),this.SetWindingCount(h),d.WindCnt=h.WindCnt,d.WindCnt2=h.WindCnt2,this.IsContributing(h)&&(_=this.AddLocalMinPoly(h,d,h.Bot)),this.InsertScanbeam(h.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(h===null||d===null)){if(_!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var S=0,w=this.m_GhostJoins.length;S<w;S++){var F=this.m_GhostJoins[S];this.HorzSegmentsOverlap(F.OutPt1.Pt.X,F.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(F.OutPt1,_,F.OffPt)}if(h.OutIdx>=0&&h.PrevInAEL!==null&&h.PrevInAEL.Curr.X===h.Bot.X&&h.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(h.PrevInAEL.Curr,h.PrevInAEL.Top,h.Curr,h.Top,this.m_UseFullRange)&&h.WindDelta!==0&&h.PrevInAEL.WindDelta!==0){var U=this.AddOutPt(h.PrevInAEL,h.Bot);this.AddJoin(_,U,h.Top)}if(h.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var U=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(_,U,d.Top)}var J=h.NextInAEL;if(J!==null)for(;J!==d;)this.IntersectEdges(d,J,h.Curr),J=J.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,a){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(a===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(a===null&&(a=this.m_ActiveEdges);a.NextInAEL!==null&&!this.E2InsertsBeforeE1(a.NextInAEL,r);)a=a.NextInAEL;r.NextInAEL=a.NextInAEL,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=r),r.PrevInAEL=a,a.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,a){return a.Curr.X===r.Curr.X?a.Top.Y>r.Top.Y?a.Top.X<n.Clipper.TopX(r,a.Top.Y):r.Top.X>n.Clipper.TopX(a,r.Top.Y):a.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var a,h;switch(r.PolyTyp===n.PolyType.ptSubject?(a=this.m_SubjFillType,h=this.m_ClipFillType):(a=this.m_ClipFillType,h=this.m_SubjFillType),a){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(h){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(h){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(h){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(h){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(h){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var a=r.PrevInAEL;a!==null&&(a.PolyTyp!==r.PolyTyp||a.WindDelta===0);)a=a.PrevInAEL;if(a===null){var h=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=h===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,a=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=a.WindCnt2,a=a.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var d=!0,_=a.PrevInAEL;_!==null;)_.PolyTyp===a.PolyTyp&&_.WindDelta!==0&&(d=!d),_=_.PrevInAEL;r.WindCnt=d?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=a.WindCnt2,a=a.NextInAEL}else a.WindCnt*a.WindDelta<0?Math.abs(a.WindCnt)>1?a.WindDelta*r.WindDelta<0?r.WindCnt=a.WindCnt:r.WindCnt=a.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=a.WindCnt<0?a.WindCnt-1:a.WindCnt+1:a.WindDelta*r.WindDelta<0?r.WindCnt=a.WindCnt:r.WindCnt=a.WindCnt+r.WindDelta,r.WindCnt2=a.WindCnt2,a=a.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;a!==r;)a.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),a=a.NextInAEL;else for(;a!==r;)r.WindCnt2+=a.WindDelta,a=a.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var a=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),a.NextInSEL=null,a.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,a){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(a.NextInSEL===null&&a.PrevInSEL===null)){if(r.NextInSEL===a){var h=a.NextInSEL;h!==null&&(h.PrevInSEL=r);var d=r.PrevInSEL;d!==null&&(d.NextInSEL=a),a.PrevInSEL=d,a.NextInSEL=r,r.PrevInSEL=a,r.NextInSEL=h}else if(a.NextInSEL===r){var h=r.NextInSEL;h!==null&&(h.PrevInSEL=a);var d=a.PrevInSEL;d!==null&&(d.NextInSEL=r),r.PrevInSEL=d,r.NextInSEL=a,a.PrevInSEL=r,a.NextInSEL=h}else{var h=r.NextInSEL,d=r.PrevInSEL;r.NextInSEL=a.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=a.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),a.NextInSEL=h,a.NextInSEL!==null&&(a.NextInSEL.PrevInSEL=a),a.PrevInSEL=d,a.PrevInSEL!==null&&(a.PrevInSEL.NextInSEL=a)}r.PrevInSEL===null?this.m_SortedEdges=r:a.PrevInSEL===null&&(this.m_SortedEdges=a)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,a,h){this.AddOutPt(r,h),a.WindDelta===0&&this.AddOutPt(a,h),r.OutIdx===a.OutIdx?(r.OutIdx=-1,a.OutIdx=-1):r.OutIdx<a.OutIdx?this.AppendPolygon(r,a):this.AppendPolygon(a,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,a,h){var d,_,S;if(n.ClipperBase.IsHorizontal(a)||r.Dx>a.Dx?(d=this.AddOutPt(r,h),a.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,a.Side=n.EdgeSide.esRight,_=r,_.PrevInAEL===a?S=a.PrevInAEL:S=_.PrevInAEL):(d=this.AddOutPt(a,h),r.OutIdx=a.OutIdx,r.Side=n.EdgeSide.esRight,a.Side=n.EdgeSide.esLeft,_=a,_.PrevInAEL===r?S=r.PrevInAEL:S=_.PrevInAEL),S!==null&&S.OutIdx>=0&&S.Top.Y<h.Y&&_.Top.Y<h.Y){var w=n.Clipper.TopX(S,h.Y),F=n.Clipper.TopX(_,h.Y);if(w===F&&_.WindDelta!==0&&S.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(w,h.Y),S.Top,new n.IntPoint2(F,h.Y),_.Top,this.m_UseFullRange)){var U=this.AddOutPt(S,h);this.AddJoin(d,U,_.Top)}}return d},n.Clipper.prototype.AddOutPt=function(r,a){if(r.OutIdx<0){var h=this.CreateOutRec();h.IsOpen=r.WindDelta===0;var d=new n.OutPt;return h.Pts=d,d.Idx=h.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=d,d.Prev=d,h.IsOpen||this.SetHoleState(r,h),r.OutIdx=h.Idx,d}else{var h=this.m_PolyOuts[r.OutIdx],_=h.Pts,S=r.Side===n.EdgeSide.esLeft;if(S&&n.IntPoint.op_Equality(a,_.Pt))return _;if(!S&&n.IntPoint.op_Equality(a,_.Prev.Pt))return _.Prev;var d=new n.OutPt;return d.Idx=h.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=_,d.Prev=_.Prev,d.Prev.Next=d,_.Prev=d,S&&(h.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(r){var a=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?a.Pts:a.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,a){var h=new n.IntPoint1(r.Value);r.Value.X=a.Value.X,r.Value.Y=a.Value.Y,n.use_xyz&&(r.Value.Z=a.Value.Z),a.Value.X=h.X,a.Value.Y=h.Y,n.use_xyz&&(a.Value.Z=h.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,a,h,d){var _;return r>a&&(_=r,r=a,a=_),h>d&&(_=h,h=d,d=_),r<d&&h<a},n.Clipper.prototype.SetHoleState=function(r,a){for(var h=r.PrevInAEL,d=null;h!==null;)h.OutIdx>=0&&h.WindDelta!==0&&(d===null?d=h:d.OutIdx===h.OutIdx&&(d=null)),h=h.PrevInAEL;d===null?(a.FirstLeft=null,a.IsHole=!1):(a.FirstLeft=this.m_PolyOuts[d.OutIdx],a.IsHole=!a.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,a){return r.Y===a.Y?n.ClipperBase.horizontal:(a.X-r.X)/(a.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,a){for(var h=r.Prev;n.IntPoint.op_Equality(h.Pt,r.Pt)&&h!==r;)h=h.Prev;var d=Math.abs(this.GetDx(r.Pt,h.Pt));for(h=r.Next;n.IntPoint.op_Equality(h.Pt,r.Pt)&&h!==r;)h=h.Next;var _=Math.abs(this.GetDx(r.Pt,h.Pt));for(h=a.Prev;n.IntPoint.op_Equality(h.Pt,a.Pt)&&h!==a;)h=h.Prev;var S=Math.abs(this.GetDx(a.Pt,h.Pt));for(h=a.Next;n.IntPoint.op_Equality(h.Pt,a.Pt)&&h!==a;)h=h.Next;var w=Math.abs(this.GetDx(a.Pt,h.Pt));return Math.max(d,_)===Math.max(S,w)&&Math.min(d,_)===Math.min(S,w)?this.Area(r)>0:d>=S&&d>=w||_>=S&&_>=w},n.Clipper.prototype.GetBottomPt=function(r){for(var a=null,h=r.Next;h!==r;)h.Pt.Y>r.Pt.Y?(r=h,a=null):h.Pt.Y===r.Pt.Y&&h.Pt.X<=r.Pt.X&&(h.Pt.X<r.Pt.X?(a=null,r=h):h.Next!==r&&h.Prev!==r&&(a=h)),h=h.Next;if(a!==null)for(;a!==h;)for(this.FirstIsBottomPt(h,a)||(r=a),a=a.Next;n.IntPoint.op_Inequality(a.Pt,r.Pt);)a=a.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,a){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),a.BottomPt===null&&(a.BottomPt=this.GetBottomPt(a.Pts));var h=r.BottomPt,d=a.BottomPt;return h.Pt.Y>d.Pt.Y?r:h.Pt.Y<d.Pt.Y?a:h.Pt.X<d.Pt.X?r:h.Pt.X>d.Pt.X||h.Next===h?a:d.Next===d||this.FirstIsBottomPt(h,d)?r:a},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,a){do if(r=r.FirstLeft,r===a)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var a=this.m_PolyOuts[r];a!==this.m_PolyOuts[a.Idx];)a=this.m_PolyOuts[a.Idx];return a},n.Clipper.prototype.AppendPolygon=function(r,a){var h=this.m_PolyOuts[r.OutIdx],d=this.m_PolyOuts[a.OutIdx],_;this.OutRec1RightOfOutRec2(h,d)?_=d:this.OutRec1RightOfOutRec2(d,h)?_=h:_=this.GetLowermostRec(h,d);var S=h.Pts,w=S.Prev,F=d.Pts,U=F.Prev;r.Side===n.EdgeSide.esLeft?a.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(F),F.Next=S,S.Prev=F,w.Next=U,U.Prev=w,h.Pts=U):(U.Next=S,S.Prev=U,F.Prev=w,w.Next=F,h.Pts=F):a.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(F),w.Next=U,U.Prev=w,F.Next=S,S.Prev=F):(w.Next=F,F.Prev=w,S.Prev=U,U.Next=S),h.BottomPt=null,_===d&&(d.FirstLeft!==h&&(h.FirstLeft=d.FirstLeft),h.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=h;var J=r.OutIdx,ct=a.OutIdx;r.OutIdx=-1,a.OutIdx=-1;for(var st=this.m_ActiveEdges;st!==null;){if(st.OutIdx===ct){st.OutIdx=J,st.Side=r.Side;break}st=st.NextInAEL}d.Idx=h.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var a,h;a=r;do h=a.Next,a.Next=a.Prev,a.Prev=h,a=h;while(a!==r)}},n.Clipper.SwapSides=function(r,a){var h=r.Side;r.Side=a.Side,a.Side=h},n.Clipper.SwapPolyIndexes=function(r,a){var h=r.OutIdx;r.OutIdx=a.OutIdx,a.OutIdx=h},n.Clipper.prototype.IntersectEdges=function(r,a,h){var d=r.OutIdx>=0,_=a.OutIdx>=0;if(n.use_xyz&&this.SetZ(h,r,a),n.use_lines&&(r.WindDelta===0||a.WindDelta===0)){if(r.WindDelta===0&&a.WindDelta===0)return;r.PolyTyp===a.PolyTyp&&r.WindDelta!==a.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?_&&(this.AddOutPt(r,h),d&&(r.OutIdx=-1)):d&&(this.AddOutPt(a,h),_&&(a.OutIdx=-1)):r.PolyTyp!==a.PolyTyp&&(r.WindDelta===0&&Math.abs(a.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||a.WindCnt2===0)?(this.AddOutPt(r,h),d&&(r.OutIdx=-1)):a.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(a,h),_&&(a.OutIdx=-1)));return}if(r.PolyTyp===a.PolyTyp)if(this.IsEvenOddFillType(r)){var S=r.WindCnt;r.WindCnt=a.WindCnt,a.WindCnt=S}else r.WindCnt+a.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=a.WindDelta,a.WindCnt-r.WindDelta===0?a.WindCnt=-a.WindCnt:a.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(a)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=a.WindDelta,this.IsEvenOddFillType(r)?a.WindCnt2=a.WindCnt2===0?1:0:a.WindCnt2-=r.WindDelta;var w,F,U,J;r.PolyTyp===n.PolyType.ptSubject?(w=this.m_SubjFillType,U=this.m_ClipFillType):(w=this.m_ClipFillType,U=this.m_SubjFillType),a.PolyTyp===n.PolyType.ptSubject?(F=this.m_SubjFillType,J=this.m_ClipFillType):(F=this.m_ClipFillType,J=this.m_SubjFillType);var ct,st;switch(w){case n.PolyFillType.pftPositive:ct=r.WindCnt;break;case n.PolyFillType.pftNegative:ct=-r.WindCnt;break;default:ct=Math.abs(r.WindCnt);break}switch(F){case n.PolyFillType.pftPositive:st=a.WindCnt;break;case n.PolyFillType.pftNegative:st=-a.WindCnt;break;default:st=Math.abs(a.WindCnt);break}if(d&&_)ct!==0&&ct!==1||st!==0&&st!==1||r.PolyTyp!==a.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,a,h):(this.AddOutPt(r,h),this.AddOutPt(a,h),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if(d)(st===0||st===1)&&(this.AddOutPt(r,h),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if(_)(ct===0||ct===1)&&(this.AddOutPt(a,h),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if((ct===0||ct===1)&&(st===0||st===1)){var St,jt;switch(U){case n.PolyFillType.pftPositive:St=r.WindCnt2;break;case n.PolyFillType.pftNegative:St=-r.WindCnt2;break;default:St=Math.abs(r.WindCnt2);break}switch(J){case n.PolyFillType.pftPositive:jt=a.WindCnt2;break;case n.PolyFillType.pftNegative:jt=-a.WindCnt2;break;default:jt=Math.abs(a.WindCnt2);break}if(r.PolyTyp!==a.PolyTyp)this.AddLocalMinPoly(r,a,h);else if(ct===1&&st===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:St>0&&jt>0&&this.AddLocalMinPoly(r,a,h);break;case n.ClipType.ctUnion:St<=0&&jt<=0&&this.AddLocalMinPoly(r,a,h);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&St>0&&jt>0||r.PolyTyp===n.PolyType.ptSubject&&St<=0&&jt<=0)&&this.AddLocalMinPoly(r,a,h);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,a,h);break}else n.Clipper.SwapSides(r,a)}},n.Clipper.prototype.DeleteFromSEL=function(r){var a=r.PrevInSEL,h=r.NextInSEL;a===null&&h===null&&r!==this.m_SortedEdges||(a!==null?a.NextInSEL=h:this.m_SortedEdges=h,h!==null&&(h.PrevInSEL=a),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,a){r.Bot.X<r.Top.X?(a.Left=r.Bot.X,a.Right=r.Top.X,a.Dir=n.Direction.dLeftToRight):(a.Left=r.Top.X,a.Right=r.Bot.X,a.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var a={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,a);for(var h=a.Dir,d=a.Left,_=a.Right,S=r.WindDelta===0,w=r,F=null;w.NextInLML!==null&&n.ClipperBase.IsHorizontal(w.NextInLML);)w=w.NextInLML;w.NextInLML===null&&(F=this.GetMaximaPair(w));var U=this.m_Maxima;if(U!==null)if(h===n.Direction.dLeftToRight){for(;U!==null&&U.X<=r.Bot.X;)U=U.Next;U!==null&&U.X>=w.Top.X&&(U=null)}else{for(;U.Next!==null&&U.Next.X<r.Bot.X;)U=U.Next;U.X<=w.Top.X&&(U=null)}for(var J=null;;){for(var ct=r===w,st=this.GetNextInAEL(r,h);st!==null;){if(U!==null)if(h===n.Direction.dLeftToRight)for(;U!==null&&U.X<st.Curr.X;)r.OutIdx>=0&&!S&&this.AddOutPt(r,new n.IntPoint2(U.X,r.Bot.Y)),U=U.Next;else for(;U!==null&&U.X>st.Curr.X;)r.OutIdx>=0&&!S&&this.AddOutPt(r,new n.IntPoint2(U.X,r.Bot.Y)),U=U.Prev;if(h===n.Direction.dLeftToRight&&st.Curr.X>_||h===n.Direction.dRightToLeft&&st.Curr.X<d||st.Curr.X===r.Top.X&&r.NextInLML!==null&&st.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!S){n.use_xyz&&(h===n.Direction.dLeftToRight?this.SetZ(st.Curr,r,st):this.SetZ(st.Curr,st,r)),J=this.AddOutPt(r,st.Curr);for(var St=this.m_SortedEdges;St!==null;){if(St.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,St.Bot.X,St.Top.X)){var jt=this.GetLastOutPt(St);this.AddJoin(jt,J,St.Top)}St=St.NextInSEL}this.AddGhostJoin(J,r.Bot)}if(st===F&&ct){r.OutIdx>=0&&this.AddLocalMaxPoly(r,F,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(F);return}if(h===n.Direction.dLeftToRight){var ge=new n.IntPoint2(st.Curr.X,r.Curr.Y);this.IntersectEdges(r,st,ge)}else{var ge=new n.IntPoint2(st.Curr.X,r.Curr.Y);this.IntersectEdges(st,r,ge)}var _e=this.GetNextInAEL(st,h);this.SwapPositionsInAEL(r,st),st=_e}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),a={Dir:h,Left:d,Right:_},this.GetHorzDirection(r,a),h=a.Dir,d=a.Left,_=a.Right}if(r.OutIdx>=0&&J===null){J=this.GetLastOutPt(r);for(var St=this.m_SortedEdges;St!==null;){if(St.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,St.Bot.X,St.Top.X)){var jt=this.GetLastOutPt(St);this.AddJoin(jt,J,St.Top)}St=St.NextInSEL}this.AddGhostJoin(J,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(J=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Ne=r.PrevInAEL,_e=r.NextInAEL;if(Ne!==null&&Ne.Curr.X===r.Bot.X&&Ne.Curr.Y===r.Bot.Y&&Ne.WindDelta===0&&Ne.OutIdx>=0&&Ne.Curr.Y>Ne.Top.Y&&n.ClipperBase.SlopesEqual3(r,Ne,this.m_UseFullRange)){var jt=this.AddOutPt(Ne,r.Bot);this.AddJoin(J,jt,r.Top)}else if(_e!==null&&_e.Curr.X===r.Bot.X&&_e.Curr.Y===r.Bot.Y&&_e.WindDelta!==0&&_e.OutIdx>=0&&_e.Curr.Y>_e.Top.Y&&n.ClipperBase.SlopesEqual3(r,_e,this.m_UseFullRange)){var jt=this.AddOutPt(_e,r.Bot);this.AddJoin(J,jt,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,a){return a===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,a){return r!==null&&r.Top.Y===a&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,a){return r.Top.Y===a&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var a=this.GetMaximaPair(r);return a===null||a.OutIdx===n.ClipperBase.Skip||a.NextInAEL===a.PrevInAEL&&!n.ClipperBase.IsHorizontal(a)?null:a},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var a=this.m_ActiveEdges;for(this.m_SortedEdges=a;a!==null;)a.PrevInSEL=a.PrevInAEL,a.NextInSEL=a.NextInAEL,a.Curr.X=n.Clipper.TopX(a,r),a=a.NextInAEL;for(var h=!0;h&&this.m_SortedEdges!==null;){for(h=!1,a=this.m_SortedEdges;a.NextInSEL!==null;){var d=a.NextInSEL,_=new n.IntPoint0;if(a.Curr.X>d.Curr.X){this.IntersectPoint(a,d,_),_.Y<r&&(_=new n.IntPoint2(n.Clipper.TopX(a,r),r));var S=new n.IntersectNode;S.Edge1=a,S.Edge2=d,S.Pt.X=_.X,S.Pt.Y=_.Y,n.use_xyz&&(S.Pt.Z=_.Z),this.m_IntersectList.push(S),this.SwapPositionsInSEL(a,d),h=!0}else a=d}if(a.PrevInSEL!==null)a.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,a){return a.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,a=0;a<r;a++){if(!this.EdgesAdjacent(this.m_IntersectList[a])){for(var h=a+1;h<r&&!this.EdgesAdjacent(this.m_IntersectList[h]);)h++;if(h===r)return!1;var d=this.m_IntersectList[a];this.m_IntersectList[a]=this.m_IntersectList[h],this.m_IntersectList[h]=d}this.SwapPositionsInSEL(this.m_IntersectList[a].Edge1,this.m_IntersectList[a].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,a=this.m_IntersectList.length;r<a;r++){var h=this.m_IntersectList[r];this.IntersectEdges(h.Edge1,h.Edge2,h.Pt),this.SwapPositionsInAEL(h.Edge1,h.Edge2)}this.m_IntersectList.length=0};var pn=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Fi=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},mn=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},ar=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=pn:s.chromium?n.Clipper.Round=mn:s.safari?n.Clipper.Round=ar:n.Clipper.Round=Fi,n.Clipper.TopX=function(r,a){return a===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(a-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,a,h){h.X=0,h.Y=0;var d,_;if(r.Dx===a.Dx){h.Y=r.Curr.Y,h.X=n.Clipper.TopX(r,h.Y);return}if(r.Delta.X===0)h.X=r.Bot.X,n.ClipperBase.IsHorizontal(a)?h.Y=a.Bot.Y:(_=a.Bot.Y-a.Bot.X/a.Dx,h.Y=n.Clipper.Round(h.X/a.Dx+_));else if(a.Delta.X===0)h.X=a.Bot.X,n.ClipperBase.IsHorizontal(r)?h.Y=r.Bot.Y:(d=r.Bot.Y-r.Bot.X/r.Dx,h.Y=n.Clipper.Round(h.X/r.Dx+d));else{d=r.Bot.X-r.Bot.Y*r.Dx,_=a.Bot.X-a.Bot.Y*a.Dx;var S=(_-d)/(r.Dx-a.Dx);h.Y=n.Clipper.Round(S),Math.abs(r.Dx)<Math.abs(a.Dx)?h.X=n.Clipper.Round(r.Dx*S+d):h.X=n.Clipper.Round(a.Dx*S+_)}if(h.Y<r.Top.Y||h.Y<a.Top.Y){if(r.Top.Y>a.Top.Y)return h.Y=r.Top.Y,h.X=n.Clipper.TopX(a,r.Top.Y),h.X<r.Top.X;h.Y=a.Top.Y,Math.abs(r.Dx)<Math.abs(a.Dx)?h.X=n.Clipper.TopX(r,h.Y):h.X=n.Clipper.TopX(a,h.Y)}h.Y>r.Curr.Y&&(h.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(a.Dx)?h.X=n.Clipper.TopX(a,h.Y):h.X=n.Clipper.TopX(r,h.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var a=this.m_ActiveEdges;a!==null;){var h=this.IsMaxima(a,r);if(h){var d=this.GetMaximaPairEx(a);h=d===null||!n.ClipperBase.IsHorizontal(d)}if(h){this.StrictlySimple&&this.InsertMaxima(a.Top.X);var _=a.PrevInAEL;this.DoMaxima(a),_===null?a=this.m_ActiveEdges:a=_.NextInAEL}else{if(this.IsIntermediate(a,r)&&n.ClipperBase.IsHorizontal(a.NextInLML)?(a=this.UpdateEdgeIntoAEL(a),a.OutIdx>=0&&this.AddOutPt(a,a.Bot),this.AddEdgeToSEL(a)):(a.Curr.X=n.Clipper.TopX(a,r),a.Curr.Y=r),n.use_xyz&&(a.Top.Y===r?a.Curr.Z=a.Top.Z:a.Bot.Y===r?a.Curr.Z=a.Bot.Z:a.Curr.Z=0),this.StrictlySimple){var _=a.PrevInAEL;if(a.OutIdx>=0&&a.WindDelta!==0&&_!==null&&_.OutIdx>=0&&_.Curr.X===a.Curr.X&&_.WindDelta!==0){var S=new n.IntPoint1(a.Curr);n.use_xyz&&this.SetZ(S,_,a);var w=this.AddOutPt(_,S),F=this.AddOutPt(a,S);this.AddJoin(w,F,S)}}a=a.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,a=this.m_ActiveEdges;a!==null;){if(this.IsIntermediate(a,r)){var w=null;a.OutIdx>=0&&(w=this.AddOutPt(a,a.Top)),a=this.UpdateEdgeIntoAEL(a);var _=a.PrevInAEL,U=a.NextInAEL;if(_!==null&&_.Curr.X===a.Bot.X&&_.Curr.Y===a.Bot.Y&&w!==null&&_.OutIdx>=0&&_.Curr.Y===_.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,_.Curr,_.Top,this.m_UseFullRange)&&a.WindDelta!==0&&_.WindDelta!==0){var F=this.AddOutPt(ePrev2,a.Bot);this.AddJoin(w,F,a.Top)}else if(U!==null&&U.Curr.X===a.Bot.X&&U.Curr.Y===a.Bot.Y&&w!==null&&U.OutIdx>=0&&U.Curr.Y===U.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,U.Curr,U.Top,this.m_UseFullRange)&&a.WindDelta!==0&&U.WindDelta!==0){var F=this.AddOutPt(U,a.Bot);this.AddJoin(w,F,a.Top)}}a=a.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var a=this.GetMaximaPairEx(r);if(a===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var h=r.NextInAEL;h!==null&&h!==a;)this.IntersectEdges(r,h,r.Top),this.SwapPositionsInAEL(r,h),h=r.NextInAEL;r.OutIdx===-1&&a.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(a)):r.OutIdx>=0&&a.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,a,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(a)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),a.OutIdx>=0&&(this.AddOutPt(a,r.Top),a.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(a)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var a=0,h=r.length;a<h;a++)r[a].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var a=0,h=r;do a++,h=h.Next;while(h!==r);return a},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var a=0,h=this.m_PolyOuts.length;a<h;a++){var d=this.m_PolyOuts[a];if(d.Pts!==null){var _=d.Pts.Prev,S=this.PointCount(_);if(!(S<2)){for(var w=new Array(S),F=0;F<S;F++)w[F]=_.Pt,_=_.Prev;r.push(w)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var a=0,h=this.m_PolyOuts.length;a<h;a++){var d=this.m_PolyOuts[a],_=this.PointCount(d.Pts);if(!(d.IsOpen&&_<2||!d.IsOpen&&_<3)){this.FixHoleLinkage(d);var S=new n.PolyNode;r.m_AllPolys.push(S),d.PolyNode=S,S.m_polygon.length=_;for(var w=d.Pts.Prev,F=0;F<_;F++)S.m_polygon[F]=w.Pt,w=w.Prev}}for(var a=0,h=this.m_PolyOuts.length;a<h;a++){var d=this.m_PolyOuts[a];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,r.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):r.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var a=r.Pts,h=a.Prev;a!==h;)if(a=a.Next,n.IntPoint.op_Equality(a.Pt,a.Prev.Pt)){a===h&&(h=a.Prev);var d=a.Prev;d.Next=a.Next,a.Next.Prev=d,a=d}a===a.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var a=null;r.BottomPt=null;for(var h=r.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(h.Prev===h||h.Prev===h.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(h.Pt,h.Next.Pt)||n.IntPoint.op_Equality(h.Pt,h.Prev.Pt)||n.ClipperBase.SlopesEqual4(h.Prev.Pt,h.Pt,h.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(h.Prev.Pt,h.Pt,h.Next.Pt)))a=null,h.Prev.Next=h.Next,h.Next.Prev=h.Prev,h=h.Prev;else{if(h===a)break;a===null&&(a=h),h=h.Next}}r.Pts=h},n.Clipper.prototype.DupOutPt=function(r,a){var h=new n.OutPt;return h.Pt.X=r.Pt.X,h.Pt.Y=r.Pt.Y,n.use_xyz&&(h.Pt.Z=r.Pt.Z),h.Idx=r.Idx,a?(h.Next=r.Next,h.Prev=r,r.Next.Prev=h,r.Next=h):(h.Prev=r.Prev,h.Next=r,r.Prev.Next=h,r.Prev=h),h},n.Clipper.prototype.GetOverlap=function(r,a,h,d,_){return r<a?h<d?(_.Left=Math.max(r,h),_.Right=Math.min(a,d)):(_.Left=Math.max(r,d),_.Right=Math.min(a,h)):h<d?(_.Left=Math.max(a,h),_.Right=Math.min(r,d)):(_.Left=Math.max(a,d),_.Right=Math.min(r,h)),_.Left<_.Right},n.Clipper.prototype.JoinHorz=function(r,a,h,d,_,S){var w=r.Pt.X>a.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,F=h.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(w===F)return!1;if(w===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=_.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;S&&r.Pt.X!==_.X&&(r=r.Next),a=this.DupOutPt(r,!S),n.IntPoint.op_Inequality(a.Pt,_)&&(r=a,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),a=this.DupOutPt(r,!S))}else{for(;r.Next.Pt.X>=_.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;!S&&r.Pt.X!==_.X&&(r=r.Next),a=this.DupOutPt(r,S),n.IntPoint.op_Inequality(a.Pt,_)&&(r=a,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),a=this.DupOutPt(r,S))}if(F===n.Direction.dLeftToRight){for(;h.Next.Pt.X<=_.X&&h.Next.Pt.X>=h.Pt.X&&h.Next.Pt.Y===_.Y;)h=h.Next;S&&h.Pt.X!==_.X&&(h=h.Next),d=this.DupOutPt(h,!S),n.IntPoint.op_Inequality(d.Pt,_)&&(h=d,h.Pt.X=_.X,h.Pt.Y=_.Y,n.use_xyz&&(h.Pt.Z=_.Z),d=this.DupOutPt(h,!S))}else{for(;h.Next.Pt.X>=_.X&&h.Next.Pt.X<=h.Pt.X&&h.Next.Pt.Y===_.Y;)h=h.Next;!S&&h.Pt.X!==_.X&&(h=h.Next),d=this.DupOutPt(h,S),n.IntPoint.op_Inequality(d.Pt,_)&&(h=d,h.Pt.X=_.X,h.Pt.Y=_.Y,n.use_xyz&&(h.Pt.Z=_.Z),d=this.DupOutPt(h,S))}return w===n.Direction.dLeftToRight===S?(r.Prev=h,h.Next=r,a.Next=d,d.Prev=a):(r.Next=h,h.Prev=r,a.Prev=d,d.Next=a),!0},n.Clipper.prototype.JoinPoints=function(r,a,h){var d=r.OutPt1,_=new n.OutPt,S=r.OutPt2,w=new n.OutPt,F=r.OutPt1.Pt.Y===r.OffPt.Y;if(F&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(a!==h)return!1;for(_=r.OutPt1.Next;_!==d&&n.IntPoint.op_Equality(_.Pt,r.OffPt);)_=_.Next;var U=_.Pt.Y>r.OffPt.Y;for(w=r.OutPt2.Next;w!==S&&n.IntPoint.op_Equality(w.Pt,r.OffPt);)w=w.Next;var J=w.Pt.Y>r.OffPt.Y;return U===J?!1:U?(_=this.DupOutPt(d,!1),w=this.DupOutPt(S,!0),d.Prev=S,S.Next=d,_.Next=w,w.Prev=_,r.OutPt1=d,r.OutPt2=_,!0):(_=this.DupOutPt(d,!0),w=this.DupOutPt(S,!1),d.Next=S,S.Prev=d,_.Prev=w,w.Next=_,r.OutPt1=d,r.OutPt2=_,!0)}else if(F){for(_=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==_&&d.Prev!==S;)d=d.Prev;for(;_.Next.Pt.Y===_.Pt.Y&&_.Next!==d&&_.Next!==S;)_=_.Next;if(_.Next===d||_.Next===S)return!1;for(w=S;S.Prev.Pt.Y===S.Pt.Y&&S.Prev!==w&&S.Prev!==_;)S=S.Prev;for(;w.Next.Pt.Y===w.Pt.Y&&w.Next!==S&&w.Next!==d;)w=w.Next;if(w.Next===S||w.Next===d)return!1;var ct={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,_.Pt.X,S.Pt.X,w.Pt.X,ct))return!1;var st=ct.Left,St=ct.Right,jt=new n.IntPoint0,ge;return d.Pt.X>=st&&d.Pt.X<=St?(jt.X=d.Pt.X,jt.Y=d.Pt.Y,n.use_xyz&&(jt.Z=d.Pt.Z),ge=d.Pt.X>_.Pt.X):S.Pt.X>=st&&S.Pt.X<=St?(jt.X=S.Pt.X,jt.Y=S.Pt.Y,n.use_xyz&&(jt.Z=S.Pt.Z),ge=S.Pt.X>w.Pt.X):_.Pt.X>=st&&_.Pt.X<=St?(jt.X=_.Pt.X,jt.Y=_.Pt.Y,n.use_xyz&&(jt.Z=_.Pt.Z),ge=_.Pt.X>d.Pt.X):(jt.X=w.Pt.X,jt.Y=w.Pt.Y,n.use_xyz&&(jt.Z=w.Pt.Z),ge=w.Pt.X>S.Pt.X),r.OutPt1=d,r.OutPt2=S,this.JoinHorz(d,_,S,w,jt,ge)}else{for(_=d.Next;n.IntPoint.op_Equality(_.Pt,d.Pt)&&_!==d;)_=_.Next;var _e=_.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,_.Pt,r.OffPt,this.m_UseFullRange);if(_e){for(_=d.Prev;n.IntPoint.op_Equality(_.Pt,d.Pt)&&_!==d;)_=_.Prev;if(_.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,_.Pt,r.OffPt,this.m_UseFullRange))return!1}for(w=S.Next;n.IntPoint.op_Equality(w.Pt,S.Pt)&&w!==S;)w=w.Next;var Ne=w.Pt.Y>S.Pt.Y||!n.ClipperBase.SlopesEqual4(S.Pt,w.Pt,r.OffPt,this.m_UseFullRange);if(Ne){for(w=S.Prev;n.IntPoint.op_Equality(w.Pt,S.Pt)&&w!==S;)w=w.Prev;if(w.Pt.Y>S.Pt.Y||!n.ClipperBase.SlopesEqual4(S.Pt,w.Pt,r.OffPt,this.m_UseFullRange))return!1}return _===d||w===S||_===w||a===h&&_e===Ne?!1:_e?(_=this.DupOutPt(d,!1),w=this.DupOutPt(S,!0),d.Prev=S,S.Next=d,_.Next=w,w.Prev=_,r.OutPt1=d,r.OutPt2=_,!0):(_=this.DupOutPt(d,!0),w=this.DupOutPt(S,!1),d.Next=S,S.Prev=d,_.Prev=w,w.Next=_,r.OutPt1=d,r.OutPt2=_,!0)}},n.Clipper.GetBounds=function(r){for(var a=0,h=r.length;a<h&&r[a].length===0;)a++;if(a===h)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=r[a][0].X,d.right=d.left,d.top=r[a][0].Y,d.bottom=d.top;a<h;a++)for(var _=0,S=r[a].length;_<S;_++)r[a][_].X<d.left?d.left=r[a][_].X:r[a][_].X>d.right&&(d.right=r[a][_].X),r[a][_].Y<d.top?d.top=r[a][_].Y:r[a][_].Y>d.bottom&&(d.bottom=r[a][_].Y);return d},n.Clipper.prototype.GetBounds2=function(r){var a=r,h=new n.IntRect;for(h.left=r.Pt.X,h.right=r.Pt.X,h.top=r.Pt.Y,h.bottom=r.Pt.Y,r=r.Next;r!==a;)r.Pt.X<h.left&&(h.left=r.Pt.X),r.Pt.X>h.right&&(h.right=r.Pt.X),r.Pt.Y<h.top&&(h.top=r.Pt.Y),r.Pt.Y>h.bottom&&(h.bottom=r.Pt.Y),r=r.Next;return h},n.Clipper.PointInPolygon=function(r,a){var h=0,d=a.length;if(d<3)return 0;for(var _=a[0],S=1;S<=d;++S){var w=S===d?a[0]:a[S];if(w.Y===r.Y&&(w.X===r.X||_.Y===r.Y&&w.X>r.X==_.X<r.X))return-1;if(_.Y<r.Y!=w.Y<r.Y){if(_.X>=r.X)if(w.X>r.X)h=1-h;else{var F=(_.X-r.X)*(w.Y-r.Y)-(w.X-r.X)*(_.Y-r.Y);if(F===0)return-1;F>0==w.Y>_.Y&&(h=1-h)}else if(w.X>r.X){var F=(_.X-r.X)*(w.Y-r.Y)-(w.X-r.X)*(_.Y-r.Y);if(F===0)return-1;F>0==w.Y>_.Y&&(h=1-h)}}_=w}return h},n.Clipper.prototype.PointInPolygon=function(r,a){var h=0,d=a,_=r.X,S=r.Y,w=a.Pt.X,F=a.Pt.Y;do{a=a.Next;var U=a.Pt.X,J=a.Pt.Y;if(J===S&&(U===_||F===S&&U>_==w<_))return-1;if(F<S!=J<S){if(w>=_)if(U>_)h=1-h;else{var ct=(w-_)*(J-S)-(U-_)*(F-S);if(ct===0)return-1;ct>0==J>F&&(h=1-h)}else if(U>_){var ct=(w-_)*(J-S)-(U-_)*(F-S);if(ct===0)return-1;ct>0==J>F&&(h=1-h)}}w=U,F=J}while(d!==a);return h},n.Clipper.prototype.Poly2ContainsPoly1=function(r,a){var h=r;do{var d=this.PointInPolygon(h.Pt,a);if(d>=0)return d>0;h=h.Next}while(h!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,a){for(var h,d,_=0,S=this.m_PolyOuts.length;_<S;_++)h=this.m_PolyOuts[_],d=n.Clipper.ParseFirstLeft(h.FirstLeft),h.Pts!==null&&d===r&&this.Poly2ContainsPoly1(h.Pts,a.Pts)&&(h.FirstLeft=a)},n.Clipper.prototype.FixupFirstLefts2=function(r,a){for(var h=a.FirstLeft,d,_,S=0,w=this.m_PolyOuts.length;S<w;S++)d=this.m_PolyOuts[S],!(d.Pts===null||d===a||d===r)&&(_=n.Clipper.ParseFirstLeft(d.FirstLeft),!(_!==h&&_!==r&&_!==a)&&(this.Poly2ContainsPoly1(d.Pts,r.Pts)?d.FirstLeft=r:this.Poly2ContainsPoly1(d.Pts,a.Pts)?d.FirstLeft=a:(d.FirstLeft===r||d.FirstLeft===a)&&(d.FirstLeft=h)))},n.Clipper.prototype.FixupFirstLefts3=function(r,a){for(var h,d,_=0,S=this.m_PolyOuts.length;_<S;_++)h=this.m_PolyOuts[_],d=n.Clipper.ParseFirstLeft(h.FirstLeft),h.Pts!==null&&d===r&&(h.FirstLeft=a)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,a=this.m_Joins.length;r<a;r++){var h=this.m_Joins[r],d=this.GetOutRec(h.OutPt1.Idx),_=this.GetOutRec(h.OutPt2.Idx);if(!(d.Pts===null||_.Pts===null)&&!(d.IsOpen||_.IsOpen)){var S;d===_?S=d:this.OutRec1RightOfOutRec2(d,_)?S=_:this.OutRec1RightOfOutRec2(_,d)?S=d:S=this.GetLowermostRec(d,_),this.JoinPoints(h,d,_)&&(d===_?(d.Pts=h.OutPt1,d.BottomPt=null,_=this.CreateOutRec(),_.Pts=h.OutPt2,this.UpdateOutPtIdxs(_),this.Poly2ContainsPoly1(_.Pts,d.Pts)?(_.IsHole=!d.IsHole,_.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(_,d),(_.IsHole^this.ReverseSolution)==this.Area$1(_)>0&&this.ReversePolyPtLinks(_.Pts)):this.Poly2ContainsPoly1(d.Pts,_.Pts)?(_.IsHole=d.IsHole,d.IsHole=!_.IsHole,_.FirstLeft=d.FirstLeft,d.FirstLeft=_,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,_),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(_.IsHole=d.IsHole,_.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,_))):(_.Pts=null,_.BottomPt=null,_.Idx=d.Idx,d.IsHole=S.IsHole,S===_&&(d.FirstLeft=_.FirstLeft),_.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(_,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var a=r.Pts;do a.Idx=r.Idx,a=a.Prev;while(a!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var a=this.m_PolyOuts[r++],h=a.Pts;if(!(h===null||a.IsOpen))do{for(var d=h.Next;d!==a.Pts;){if(n.IntPoint.op_Equality(h.Pt,d.Pt)&&d.Next!==h&&d.Prev!==h){var _=h.Prev,S=d.Prev;h.Prev=S,S.Next=h,d.Prev=_,_.Next=d,a.Pts=h;var w=this.CreateOutRec();w.Pts=d,this.UpdateOutPtIdxs(w),this.Poly2ContainsPoly1(w.Pts,a.Pts)?(w.IsHole=!a.IsHole,w.FirstLeft=a,this.m_UsingPolyTree&&this.FixupFirstLefts2(w,a)):this.Poly2ContainsPoly1(a.Pts,w.Pts)?(w.IsHole=a.IsHole,a.IsHole=!w.IsHole,w.FirstLeft=a.FirstLeft,a.FirstLeft=w,this.m_UsingPolyTree&&this.FixupFirstLefts2(a,w)):(w.IsHole=a.IsHole,w.FirstLeft=a.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(a,w)),d=h}d=d.Next}h=h.Next}while(h!==a.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var a=r.length;if(a<3)return 0;for(var h=0,d=0,_=a-1;d<a;++d)h+=(r[_].X+r[d].X)*(r[_].Y-r[d].Y),_=d;return-h*.5},n.Clipper.prototype.Area=function(r){var a=r;if(r===null)return 0;var h=0;do h=h+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==a);return h*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,a){var h=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,h,a,a),h},n.Clipper.SimplifyPolygons=function(r,a){typeof a>"u"&&(a=n.PolyFillType.pftEvenOdd);var h=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,h,a,a),h},n.Clipper.DistanceSqrd=function(r,a){var h=r.X-a.X,d=r.Y-a.Y;return h*h+d*d},n.Clipper.DistanceFromLineSqrd=function(r,a,h){var d=a.Y-h.Y,_=h.X-a.X,S=d*a.X+_*a.Y;return S=d*r.X+_*r.Y-S,S*S/(d*d+_*_)},n.Clipper.SlopesNearCollinear=function(r,a,h,d){return Math.abs(r.X-a.X)>Math.abs(r.Y-a.Y)?r.X>a.X==r.X<h.X?n.Clipper.DistanceFromLineSqrd(r,a,h)<d:a.X>r.X==a.X<h.X?n.Clipper.DistanceFromLineSqrd(a,r,h)<d:n.Clipper.DistanceFromLineSqrd(h,r,a)<d:r.Y>a.Y==r.Y<h.Y?n.Clipper.DistanceFromLineSqrd(r,a,h)<d:a.Y>r.Y==a.Y<h.Y?n.Clipper.DistanceFromLineSqrd(a,r,h)<d:n.Clipper.DistanceFromLineSqrd(h,r,a)<d},n.Clipper.PointsAreClose=function(r,a,h){var d=r.X-a.X,_=r.Y-a.Y;return d*d+_*_<=h},n.Clipper.ExcludeOp=function(r){var a=r.Prev;return a.Next=r.Next,r.Next.Prev=a,a.Idx=0,a},n.Clipper.CleanPolygon=function(r,a){typeof a>"u"&&(a=1.415);var h=r.length;if(h===0)return new Array;for(var d=new Array(h),_=0;_<h;++_)d[_]=new n.OutPt;for(var _=0;_<h;++_)d[_].Pt=r[_],d[_].Next=d[(_+1)%h],d[_].Next.Prev=d[_],d[_].Idx=0;for(var S=a*a,w=d[0];w.Idx===0&&w.Next!==w.Prev;)n.Clipper.PointsAreClose(w.Pt,w.Prev.Pt,S)?(w=n.Clipper.ExcludeOp(w),h--):n.Clipper.PointsAreClose(w.Prev.Pt,w.Next.Pt,S)?(n.Clipper.ExcludeOp(w.Next),w=n.Clipper.ExcludeOp(w),h-=2):n.Clipper.SlopesNearCollinear(w.Prev.Pt,w.Pt,w.Next.Pt,S)?(w=n.Clipper.ExcludeOp(w),h--):(w.Idx=1,w=w.Next);h<3&&(h=0);for(var F=new Array(h),_=0;_<h;++_)F[_]=new n.IntPoint1(w.Pt),w=w.Next;return d=null,F},n.Clipper.CleanPolygons=function(r,a){for(var h=new Array(r.length),d=0,_=r.length;d<_;d++)h[d]=n.Clipper.CleanPolygon(r[d],a);return h},n.Clipper.Minkowski=function(r,a,h,d){var _=d?1:0,S=r.length,w=a.length,F=new Array;if(h)for(var U=0;U<w;U++){for(var J=new Array(S),ct=0,st=r.length,St=r[ct];ct<st;ct++,St=r[ct])J[ct]=new n.IntPoint2(a[U].X+St.X,a[U].Y+St.Y);F.push(J)}else for(var U=0;U<w;U++){for(var J=new Array(S),ct=0,st=r.length,St=r[ct];ct<st;ct++,St=r[ct])J[ct]=new n.IntPoint2(a[U].X-St.X,a[U].Y-St.Y);F.push(J)}for(var jt=new Array,U=0;U<w-1+_;U++)for(var ct=0;ct<S;ct++){var ge=new Array;ge.push(F[U%w][ct%S]),ge.push(F[(U+1)%w][ct%S]),ge.push(F[(U+1)%w][(ct+1)%S]),ge.push(F[U%w][(ct+1)%S]),n.Clipper.Orientation(ge)||ge.reverse(),jt.push(ge)}return jt},n.Clipper.MinkowskiSum=function(r,a,h){if(a[0]instanceof Array){for(var _=a,w=new n.Paths,S=new n.Clipper,F=0;F<_.length;++F){var U=n.Clipper.Minkowski(r,_[F],!0,h);if(S.AddPaths(U,n.PolyType.ptSubject,!0),h){var d=n.Clipper.TranslatePath(_[F],r[0]);S.AddPath(d,n.PolyType.ptClip,!0)}}return S.Execute(n.ClipType.ctUnion,w,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),w}else{var d=a,_=n.Clipper.Minkowski(r,d,!0,h),S=new n.Clipper;return S.AddPaths(_,n.PolyType.ptSubject,!0),S.Execute(n.ClipType.ctUnion,_,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),_}},n.Clipper.TranslatePath=function(r,a){for(var h=new n.Path,d=0;d<r.length;d++)h.push(new n.IntPoint2(r[d].X+a.X,r[d].Y+a.Y));return h},n.Clipper.MinkowskiDiff=function(r,a){var h=n.Clipper.Minkowski(r,a,!1,!0),d=new n.Clipper;return d.AddPaths(h,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,h,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),h},n.Clipper.PolyTreeToPaths=function(r){var a=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,a),a},n.Clipper.AddPolyNodeToPaths=function(r,a,h){var d=!0;switch(a){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!r.IsOpen;break;default:break}r.m_polygon.length>0&&d&&h.push(r.m_polygon);for(var _=0,S=r.Childs(),w=S.length,F=S[_];_<w;_++,F=S[_])n.Clipper.AddPolyNodeToPaths(F,a,h)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var a=new n.Paths,h=0,d=r.ChildCount();h<d;h++)r.Childs()[h].IsOpen&&a.push(r.Childs()[h].m_polygon);return a},n.Clipper.ClosedPathsFromPolyTree=function(r){var a=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,a),a},ye(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,a){typeof r>"u"&&(r=2),typeof a>"u"&&(a=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=a,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,a,h){var d=r.length-1;if(!(d<0)){var _=new n.PolyNode;if(_.m_jointype=a,_.m_endtype=h,h===n.EndType.etClosedLine||h===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(r[0],r[d]);)d--;_.m_polygon.push(r[0]);for(var S=0,w=0,F=1;F<=d;F++)n.IntPoint.op_Inequality(_.m_polygon[S],r[F])&&(S++,_.m_polygon.push(r[F]),(r[F].Y>_.m_polygon[w].Y||r[F].Y===_.m_polygon[w].Y&&r[F].X<_.m_polygon[w].X)&&(w=S));if(!(h===n.EndType.etClosedPolygon&&S<2)&&(this.m_polyNodes.AddChild(_),h===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,w);else{var U=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(_.m_polygon[w].Y>U.Y||_.m_polygon[w].Y===U.Y&&_.m_polygon[w].X<U.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,w))}}},n.ClipperOffset.prototype.AddPaths=function(r,a,h){for(var d=0,_=r.length;d<_;d++)this.AddPath(r[d],a,h)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var a=this.m_polyNodes.Childs()[r];(a.m_endtype===n.EndType.etClosedPolygon||a.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(a.m_polygon))&&a.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var a=this.m_polyNodes.Childs()[r];a.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(a.m_polygon)&&a.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,a){var h=a.X-r.X,d=a.Y-r.Y;if(h===0&&d===0)return new n.DoublePoint2(0,0);var _=1/Math.sqrt(h*h+d*d);return h*=_,d*=_,new n.DoublePoint2(d,-h)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var a=0;a<this.m_polyNodes.ChildCount();a++){var h=this.m_polyNodes.Childs()[a];h.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(h.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var _=3.14159265358979/Math.acos(1-d/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/_),this.m_cos=Math.cos(n.ClipperOffset.two_pi/_),this.m_StepsPerRad=_/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var a=0;a<this.m_polyNodes.ChildCount();a++){var h=this.m_polyNodes.Childs()[a];this.m_srcPoly=h.m_polygon;var S=this.m_srcPoly.length;if(!(S===0||r<=0&&(S<3||h.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,S===1){if(h.m_jointype===n.JoinType.jtRound)for(var w=1,F=0,U=1;U<=_;U++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+w*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+F*r)));var J=w;w=w*this.m_cos-this.m_sin*F,F=J*this.m_sin+F*this.m_cos}else for(var w=-1,F=-1,U=0;U<4;++U)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+w*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+F*r))),w<0?w=1:F<0?F=1:w=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var U=0;U<S-1;U++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[U],this.m_srcPoly[U+1]));if(h.m_endtype===n.EndType.etClosedLine||h.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[S-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[S-2])),h.m_endtype===n.EndType.etClosedPolygon){for(var ct=S-1,U=0;U<S;U++)ct=this.OffsetPoint(U,ct,h.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(h.m_endtype===n.EndType.etClosedLine){for(var ct=S-1,U=0;U<S;U++)ct=this.OffsetPoint(U,ct,h.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var st=this.m_normals[S-1],U=S-1;U>0;U--)this.m_normals[U]=new n.DoublePoint2(-this.m_normals[U-1].X,-this.m_normals[U-1].Y);this.m_normals[0]=new n.DoublePoint2(-st.X,-st.Y),ct=0;for(var U=S-1;U>=0;U--)ct=this.OffsetPoint(U,ct,h.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var ct=0,U=1;U<S-1;++U)ct=this.OffsetPoint(U,ct,h.m_jointype);var St;if(h.m_endtype===n.EndType.etOpenButt){var U=S-1;St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[U].X+this.m_normals[U].X*r),n.ClipperOffset.Round(this.m_srcPoly[U].Y+this.m_normals[U].Y*r)),this.m_destPoly.push(St),St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[U].X-this.m_normals[U].X*r),n.ClipperOffset.Round(this.m_srcPoly[U].Y-this.m_normals[U].Y*r)),this.m_destPoly.push(St)}else{var U=S-1;ct=S-2,this.m_sinA=0,this.m_normals[U]=new n.DoublePoint2(-this.m_normals[U].X,-this.m_normals[U].Y),h.m_endtype===n.EndType.etOpenSquare?this.DoSquare(U,ct):this.DoRound(U,ct)}for(var U=S-1;U>0;U--)this.m_normals[U]=new n.DoublePoint2(-this.m_normals[U-1].X,-this.m_normals[U-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),ct=S-1;for(var U=ct-1;U>0;--U)ct=this.OffsetPoint(U,ct,h.m_jointype);h.m_endtype===n.EndType.etOpenButt?(St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(St),St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(St)):(ct=1,this.m_sinA=0,h.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,a=r[0]instanceof n.PolyTree;if(a){var h=r[0],d=r[1];h.Clear(),this.FixOrientations(),this.DoOffset(d);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)_.Execute(n.ClipType.ctUnion,h,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var S=n.Clipper.GetBounds(this.m_destPolys),w=new n.Path;if(w.push(new n.IntPoint2(S.left-10,S.bottom+10)),w.push(new n.IntPoint2(S.right+10,S.bottom+10)),w.push(new n.IntPoint2(S.right+10,S.top-10)),w.push(new n.IntPoint2(S.left-10,S.top-10)),_.AddPath(w,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,h,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),h.ChildCount()===1&&h.Childs()[0].ChildCount()>0){var F=h.Childs()[0];h.Childs()[0]=F.Childs()[0],h.Childs()[0].m_Parent=h;for(var U=1;U<F.ChildCount();U++)h.AddChild(F.Childs()[U])}else h.Clear()}}else{var h=r[0],d=r[1];n.Clear(h),this.FixOrientations(),this.DoOffset(d);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)_.Execute(n.ClipType.ctUnion,h,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var S=n.Clipper.GetBounds(this.m_destPolys),w=new n.Path;w.push(new n.IntPoint2(S.left-10,S.bottom+10)),w.push(new n.IntPoint2(S.right+10,S.bottom+10)),w.push(new n.IntPoint2(S.right+10,S.top-10)),w.push(new n.IntPoint2(S.left-10,S.top-10)),_.AddPath(w,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,h,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),h.length>0&&h.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,a,h){if(this.m_sinA=this.m_normals[a].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[a].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[a].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[a].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[a].Y*this.m_delta))),a}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[a].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(h){case n.JoinType.jtMiter:{var _=1+(this.m_normals[r].X*this.m_normals[a].X+this.m_normals[r].Y*this.m_normals[a].Y);_>=this.m_miterLim?this.DoMiter(r,a,_):this.DoSquare(r,a);break}case n.JoinType.jtSquare:this.DoSquare(r,a);break;case n.JoinType.jtRound:this.DoRound(r,a);break}return a=r,a},n.ClipperOffset.prototype.DoSquare=function(r,a){var h=Math.tan(Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[r].X+this.m_normals[a].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[a].X-this.m_normals[a].Y*h)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[a].Y+this.m_normals[a].X*h)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*h)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*h))))},n.ClipperOffset.prototype.DoMiter=function(r,a,h){var d=this.m_delta/h;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[a].X+this.m_normals[r].X)*d),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[a].Y+this.m_normals[r].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(r,a){for(var h=Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[r].X+this.m_normals[a].Y*this.m_normals[r].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(h))),1),_=this.m_normals[a].X,S=this.m_normals[a].Y,w,F=0;F<d;++F)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+_*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+S*this.m_delta))),w=_,_=_*this.m_cos-this.m_sin*S,S=w*this.m_sin+S*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(a){alert(a.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,a){return a||(a=1),n.Clipper.Area(r)/(a*a)},n.JS.AreaOfPolygons=function(r,a){a||(a=1);for(var h=0,d=0;d<r.length;d++)h+=n.Clipper.Area(r[d]);return h/(a*a)},n.JS.BoundsOfPath=function(r,a){return n.JS.BoundsOfPaths([r],a)},n.JS.BoundsOfPaths=function(r,a){a||(a=1);var h=n.Clipper.GetBounds(r);return h.left/=a,h.bottom/=a,h.right/=a,h.top/=a,h},n.JS.Clean=function(d,a){if(!(d instanceof Array))return[];var h=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof a!="number"||a===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||a<0)return d;h||(d=[d]);for(var _=d.length,S,w,F,U,J,ct,st,St=[],jt=0;jt<_;jt++)if(w=d[jt],S=w.length,S!==0){if(S<3){F=w,St.push(F);continue}for(F=w,U=a*a,J=w[0],ct=1,st=1;st<S;st++)(w[st].X-J.X)*(w[st].X-J.X)+(w[st].Y-J.Y)*(w[st].Y-J.Y)<=U||(F[ct]=w[st],J=w[st],ct++);J=w[ct-1],(w[0].X-J.X)*(w[0].X-J.X)+(w[0].Y-J.Y)*(w[0].Y-J.Y)<=U&&ct--,ct<S&&F.splice(ct,S-ct),F.length&&St.push(F)}return!h&&St.length?St=St[0]:!h&&St.length===0?St=[]:h&&St.length===0&&(St=[[]]),St},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var a=r[0]instanceof Array;a||(r=[r]);var h=r.length,d,_,S,w,F=new Array(h);for(_=0;_<h;_++){for(d=r[_].length,w=new Array(d),S=0;S<d;S++)w[S]={X:r[_][S].X,Y:r[_][S].Y};F[_]=w}return a||(F=F[0]),F},n.JS.Lighten=function(r,a){if(!(r instanceof Array))return[];if(typeof a!="number"||a===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||a<0)return n.JS.Clone(r);var h=r[0]instanceof Array;h||(r=[r]);var d,_,S,w,F,U,J,ct,st,St,jt,ge,_e,Ne,yn,si,Vr,Rp=r.length,Lp=a*a,Hr=[];for(d=0;d<Rp;d++)if(S=r[d],U=S.length,U!==0){for(w=0;w<1e6;w++){for(F=[],U=S.length,S[U-1].X!==S[0].X||S[U-1].Y!==S[0].Y?(ge=1,S.push({X:S[0].X,Y:S[0].Y}),U=S.length):ge=0,jt=[],_=0;_<U-2;_++)J=S[_],st=S[_+1],ct=S[_+2],si=J.X,Vr=J.Y,_e=ct.X-si,Ne=ct.Y-Vr,(_e!==0||Ne!==0)&&(yn=((st.X-si)*_e+(st.Y-Vr)*Ne)/(_e*_e+Ne*Ne),yn>1?(si=ct.X,Vr=ct.Y):yn>0&&(si+=_e*yn,Vr+=Ne*yn)),_e=st.X-si,Ne=st.Y-Vr,St=_e*_e+Ne*Ne,St<=Lp&&(jt[_+1]=1,_++);for(F.push({X:S[0].X,Y:S[0].Y}),_=1;_<U-1;_++)jt[_]||F.push({X:S[_].X,Y:S[_].Y});if(F.push({X:S[U-1].X,Y:S[U-1].Y}),ge&&S.pop(),jt.length)S=F;else break}U=F.length,F[U-1].X===F[0].X&&F[U-1].Y===F[0].Y&&F.pop(),F.length>2&&Hr.push(F)}return h||(Hr=Hr[0]),typeof Hr>"u"&&(Hr=[]),Hr},n.JS.PerimeterOfPath=function(r,a,h){if(typeof r>"u")return 0;var d=Math.sqrt,_=0,S,w,F=0,U=0,J=0,ct=0,st=r.length;if(st<2)return 0;for(a&&(r[st]=r[0],st++);--st;)S=r[st],F=S.X,U=S.Y,w=r[st-1],J=w.X,ct=w.Y,_+=d((F-J)*(F-J)+(U-ct)*(U-ct));return a&&r.pop(),_/h},n.JS.PerimeterOfPaths=function(r,a,h){h||(h=1);for(var d=0,_=0;_<r.length;_++)d+=n.JS.PerimeterOfPath(r[_],a,h);return d},n.JS.ScaleDownPath=function(r,a){var h,d;for(a||(a=1),h=r.length;h--;)d=r[h],d.X=d.X/a,d.Y=d.Y/a},n.JS.ScaleDownPaths=function(r,a){var h,d,_;for(a||(a=1),h=r.length;h--;)for(d=r[h].length;d--;)_=r[h][d],_.X=_.X/a,_.Y=_.Y/a},n.JS.ScaleUpPath=function(r,a){var h,d,_=Math.round;for(a||(a=1),h=r.length;h--;)d=r[h],d.X=_(d.X*a),d.Y=_(d.Y*a)},n.JS.ScaleUpPaths=function(r,a){var h,d,_,S=Math.round;for(a||(a=1),h=r.length;h--;)for(d=r[h].length;d--;)_=r[h][d],_.X=S(_.X*a),_.Y=S(_.Y*a)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,a){var h=new n.ExPolygon;h.outer=r.Contour();var d=r.Childs(),_=d.length;h.holes=new Array(_);var S,w,F,U,J,ct;for(F=0;F<_;F++)for(S=d[F],h.holes[F]=S.Contour(),U=0,J=S.Childs(),ct=J.length;U<ct;U++)w=J[U],n.JS.AddOuterPolyNodeToExPolygons(w,a);a.push(h)},n.JS.ExPolygonsToPaths=function(r){var a,h,d,_,S=new n.Paths;for(a=0,d=r.length;a<d;a++)for(S.push(r[a].outer),h=0,_=r[a].holes.length;h<_;h++)S.push(r[a].holes[h]);return S},n.JS.PolyTreeToExPolygons=function(r){var a=new n.ExPolygons,h,d,_,S;for(d=0,_=r.Childs(),S=_.length;d<S;d++)h=_[d],n.JS.AddOuterPolyNodeToExPolygons(h,a);return a}})()});var ef=0,Jc=1,nf=2;var $c=1,Ha=2,ci=3,Ti=0,vn=1,_n=2,Ci=0,dr=1,cs=2,Kc=3,jc=4,rf=5,Wi=100,sf=101,of=102,af=103,lf=104,cf=200,hf=201,uf=202,ff=203,_a=204,xa=205,df=206,pf=207,mf=208,gf=209,vf=210,_f=211,xf=212,yf=213,Mf=214,Ga=0,Xa=1,Wa=2,pr=3,Ya=4,qa=5,Za=6,Ja=7,Qc=0,Sf=1,bf=2,Un=0,Tf=1,Ef=2,wf=3,$a=4,Af=5,Cf=6,Pf=7;var th=300,xr=301,yr=302,Ka=303,ja=304,co=306,ya=1e3,Xi=1001,Ma=1002,Fn=1003,If=1004;var ho=1005;var Kn=1006,Qa=1007;var hi=1008;var ti=1009,eh=1010,nh=1011,hs=1012,tl=1013,Ki=1014,ui=1015,us=1016,el=1017,nl=1018,fs=1020,ih=35902,rh=35899,sh=1021,oh=1022,Bn=1023,ns=1026,ds=1027,ah=1028,il=1029,lh=1030,rl=1031;var sl=1033,uo=33776,fo=33777,po=33778,mo=33779,ol=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,vl=37812,_l=37813,xl=37814,yl=37815,Ml=37816,Sl=37817,bl=37818,Tl=37819,El=37820,wl=37821,Al=36492,Cl=36494,Pl=36495,Il=36283,Rl=36284,Ll=36285,Dl=36286;var Hs=2300,Sa=2301,va=2302,kc=2400,Vc=2401,Hc=2402;var Rf=3200,Lf=3201;var ch=0,Df=1,zn="",An="srgb",mr="srgb-linear",Gs="linear",Pe="srgb";var fr=7680;var Gc=519,Nf=512,Of=513,Ff=514,hh=515,Uf=516,Bf=517,zf=518,kf=519,Xc=35044,uh=35048;var fh="300 es",$n=2e3,Xs=2001;var Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,Ws=180/Math.PI;function go(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function Vp(n,t){return(n%t+t)%t}function vc(n,t,e){return(1-e)*n+e*t}function Us(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*s+t.x,this.y=o*s+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,l,c){let u=i[s+0],f=i[s+1],p=i[s+2],m=i[s+3],g=o[l+0],v=o[l+1],M=o[l+2],b=o[l+3];if(c===0){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(c===1){t[e+0]=g,t[e+1]=v,t[e+2]=M,t[e+3]=b;return}if(m!==b||u!==g||f!==v||p!==M){let y=1-c,x=u*g+f*v+p*M+m*b,R=x>=0?1:-1,I=1-x*x;if(I>Number.EPSILON){let D=Math.sqrt(I),L=Math.atan2(D,x*R);y=Math.sin(y*L)/D,c=Math.sin(c*L)/D}let T=c*R;if(u=u*y+g*T,f=f*y+v*T,p=p*y+M*T,m=m*y+b*T,y===1-c){let D=1/Math.sqrt(u*u+f*f+p*p+m*m);u*=D,f*=D,p*=D,m*=D}}t[e]=u,t[e+1]=f,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,o,l){let c=i[s],u=i[s+1],f=i[s+2],p=i[s+3],m=o[l],g=o[l+1],v=o[l+2],M=o[l+3];return t[e]=c*M+p*m+u*v-f*g,t[e+1]=u*M+p*g+f*m-c*v,t[e+2]=f*M+p*v+c*g-u*m,t[e+3]=p*M-c*m-u*g-f*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,l=t._order,c=Math.cos,u=Math.sin,f=c(i/2),p=c(s/2),m=c(o/2),g=u(i/2),v=u(s/2),M=u(o/2);switch(l){case"XYZ":this._x=g*p*m+f*v*M,this._y=f*v*m-g*p*M,this._z=f*p*M+g*v*m,this._w=f*p*m-g*v*M;break;case"YXZ":this._x=g*p*m+f*v*M,this._y=f*v*m-g*p*M,this._z=f*p*M-g*v*m,this._w=f*p*m+g*v*M;break;case"ZXY":this._x=g*p*m-f*v*M,this._y=f*v*m+g*p*M,this._z=f*p*M+g*v*m,this._w=f*p*m-g*v*M;break;case"ZYX":this._x=g*p*m-f*v*M,this._y=f*v*m+g*p*M,this._z=f*p*M-g*v*m,this._w=f*p*m+g*v*M;break;case"YZX":this._x=g*p*m+f*v*M,this._y=f*v*m+g*p*M,this._z=f*p*M-g*v*m,this._w=f*p*m-g*v*M;break;case"XZY":this._x=g*p*m-f*v*M,this._y=f*v*m-g*p*M,this._z=f*p*M+g*v*m,this._w=f*p*m+g*v*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],l=e[1],c=e[5],u=e[9],f=e[2],p=e[6],m=e[10],g=i+c+m;if(g>0){let v=.5/Math.sqrt(g+1);this._w=.25/v,this._x=(p-u)*v,this._y=(o-f)*v,this._z=(l-s)*v}else if(i>c&&i>m){let v=2*Math.sqrt(1+i-c-m);this._w=(p-u)/v,this._x=.25*v,this._y=(s+l)/v,this._z=(o+f)/v}else if(c>m){let v=2*Math.sqrt(1+c-i-m);this._w=(o-f)/v,this._x=(s+l)/v,this._y=.25*v,this._z=(u+p)/v}else{let v=2*Math.sqrt(1+m-i-c);this._w=(l-s)/v,this._x=(o+f)/v,this._y=(u+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,l=t._w,c=e._x,u=e._y,f=e._z,p=e._w;return this._x=i*p+l*c+s*f-o*u,this._y=s*p+l*u+o*c-i*f,this._z=o*p+l*f+i*u-s*c,this._w=l*p-i*c-s*u-o*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,l=this._w,c=l*t._w+i*t._x+s*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=l,this._x=i,this._y=s,this._z=o,this;let u=1-c*c;if(u<=Number.EPSILON){let v=1-e;return this._w=v*l+e*this._w,this._x=v*i+e*this._x,this._y=v*s+e*this._y,this._z=v*o+e*this._z,this.normalize(),this}let f=Math.sqrt(u),p=Math.atan2(f,c),m=Math.sin((1-e)*p)/f,g=Math.sin(e*p)/f;return this._w=l*m+this._w*g,this._x=i*m+this._x*g,this._y=s*m+this._y*g,this._z=o*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,l=t.y,c=t.z,u=t.w,f=2*(l*s-c*i),p=2*(c*e-o*s),m=2*(o*i-l*e);return this.x=e+u*f+l*m-c*p,this.y=i+u*p+c*f-o*m,this.z=s+u*m+o*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,l=e.x,c=e.y,u=e.z;return this.x=s*u-o*c,this.y=o*l-i*u,this.z=i*c-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new $,Nu=new wi,ue=class n{constructor(t,e,i,s,o,l,c,u,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,l,c,u,f)}set(t,e,i,s,o,l,c,u,f){let p=this.elements;return p[0]=t,p[1]=s,p[2]=c,p[3]=e,p[4]=o,p[5]=u,p[6]=i,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,l=i[0],c=i[3],u=i[6],f=i[1],p=i[4],m=i[7],g=i[2],v=i[5],M=i[8],b=s[0],y=s[3],x=s[6],R=s[1],I=s[4],T=s[7],D=s[2],L=s[5],O=s[8];return o[0]=l*b+c*R+u*D,o[3]=l*y+c*I+u*L,o[6]=l*x+c*T+u*O,o[1]=f*b+p*R+m*D,o[4]=f*y+p*I+m*L,o[7]=f*x+p*T+m*O,o[2]=g*b+v*R+M*D,o[5]=g*y+v*I+M*L,o[8]=g*x+v*T+M*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],c=t[5],u=t[6],f=t[7],p=t[8];return e*l*p-e*c*f-i*o*p+i*c*u+s*o*f-s*l*u}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],c=t[5],u=t[6],f=t[7],p=t[8],m=p*l-c*f,g=c*u-p*o,v=f*o-l*u,M=e*m+i*g+s*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/M;return t[0]=m*b,t[1]=(s*f-p*i)*b,t[2]=(c*i-s*l)*b,t[3]=g*b,t[4]=(p*e-s*u)*b,t[5]=(s*o-c*e)*b,t[6]=v*b,t[7]=(i*u-f*e)*b,t[8]=(l*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,l,c){let u=Math.cos(o),f=Math.sin(o);return this.set(i*u,i*f,-i*(u*l+f*c)+l+t,-s*f,s*u,-s*(-f*l+u*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(xc.makeScale(t,e)),this}rotate(t){return this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new ue;function dh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vf(){let n=Ys("canvas");return n.style.display="block",n}var Ou={};function is(n){n in Ou||(Ou[n]=!0,console.warn(n))}function Hf(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var Fu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Pe&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Pe&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:t,whitePoint:i,transfer:Gs,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var Se=Hp();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=Ys("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=bi(o[l]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bi(e[i]/255)*255):e[i]=bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,rs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=go(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,c=s.length;l<c;l++)s[l].isDataTexture?o.push(yc(s[l].image)):o.push(yc(s[l]))}else o=yc(s);i.url=o}return e||(t.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xp=0,Mc=new $,Sn=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xi,s=Xi,o=Kn,l=hi,c=Bn,u=ti,f=n.DEFAULT_ANISOTROPY,p=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=go(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=u,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=th;Sn.DEFAULT_ANISOTROPY=1;var Ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*s+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*s+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*s+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*s+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,u=t.elements,f=u[0],p=u[4],m=u[8],g=u[1],v=u[5],M=u[9],b=u[2],y=u[6],x=u[10];if(Math.abs(p-g)<.01&&Math.abs(m-b)<.01&&Math.abs(M-y)<.01){if(Math.abs(p+g)<.1&&Math.abs(m+b)<.1&&Math.abs(M+y)<.1&&Math.abs(f+v+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(f+1)/2,T=(v+1)/2,D=(x+1)/2,L=(p+g)/4,O=(m+b)/4,k=(M+y)/4;return I>T&&I>D?I<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(I),s=L/i,o=O/i):T>D?T<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),i=L/s,o=k/s):D<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),i=O/o,s=k/o),this.set(i,s,o,e),this}let R=Math.sqrt((y-M)*(y-M)+(m-b)*(m-b)+(g-p)*(g-p));return Math.abs(R)<.001&&(R=1),this.x=(y-M)/R,this.y=(m-b)/R,this.z=(g-p)/R,this.w=Math.acos((f+v+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:i.depth},o=new Sn(s);this.textures=[];let l=i.count;for(let c=0;c<l;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qs=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=o.count;l<c;l++)t.isMesh===!0?t.getVertexPosition(l,qn):qn.fromBufferAttribute(o,l),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ko.copy(i.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),jo.subVectors(this.max,Bs),Xr.subVectors(t.a,Bs),Wr.subVectors(t.b,Bs),Yr.subVectors(t.c,Bs),Ui.subVectors(Wr,Xr),Bi.subVectors(Yr,Wr),lr.subVectors(Xr,Yr);let e=[0,-Ui.z,Ui.y,0,-Bi.z,Bi.y,0,-lr.z,lr.y,Ui.z,0,-Ui.x,Bi.z,0,-Bi.x,lr.z,0,-lr.x,-Ui.y,Ui.x,0,-Bi.y,Bi.x,0,-lr.y,lr.x,0];return!Sc(e,Xr,Wr,Yr,jo)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Xr,Wr,Yr,jo))?!1:(Qo.crossVectors(Ui,Bi),e=[Qo.x,Qo.y,Qo.z],Sc(e,Xr,Wr,Yr,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new $,new $,new $,new $,new $,new $,new $,new $],qn=new $,Ko=new Yi,Xr=new $,Wr=new $,Yr=new $,Ui=new $,Bi=new $,lr=new $,Bs=new $,jo=new $,Qo=new $,cr=new $;function Sc(n,t,e,i,s){for(let o=0,l=n.length-3;o<=l;o+=3){cr.fromArray(n,o);let c=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),u=t.dot(cr),f=e.dot(cr),p=i.dot(cr);if(Math.max(-Math.max(u,f,p),Math.min(u,f,p))>c)return!1}return!0}var Wp=new Yi,zs=new $,bc=new $,gr=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wp.setFromPoints(t).getCenter(i);let s=0;for(let o=0,l=t.length;o<l;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(bc)),this.expandByPoint(zs.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xi=new $,Tc=new $,ta=new $,zi=new $,Ec=new $,ea=new $,wc=new $,Zs=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tc.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Tc);let o=t.distanceTo(e)*.5,l=-this.direction.dot(ta),c=zi.dot(this.direction),u=-zi.dot(ta),f=zi.lengthSq(),p=Math.abs(1-l*l),m,g,v,M;if(p>0)if(m=l*u-c,g=l*c-u,M=o*p,m>=0)if(g>=-M)if(g<=M){let b=1/p;m*=b,g*=b,v=m*(m+l*g+2*c)+g*(l*m+g+2*u)+f}else g=o,m=Math.max(0,-(l*g+c)),v=-m*m+g*(g+2*u)+f;else g=-o,m=Math.max(0,-(l*g+c)),v=-m*m+g*(g+2*u)+f;else g<=-M?(m=Math.max(0,-(-l*o+c)),g=m>0?-o:Math.min(Math.max(-o,-u),o),v=-m*m+g*(g+2*u)+f):g<=M?(m=0,g=Math.min(Math.max(-o,-u),o),v=g*(g+2*u)+f):(m=Math.max(0,-(l*o+c)),g=m>0?o:Math.min(Math.max(-o,-u),o),v=-m*m+g*(g+2*u)+f);else g=l>0?-o:o,m=Math.max(0,-(l*g+c)),v=-m*m+g*(g+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Tc).addScaledVector(ta,g),v}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,o=t.radius*t.radius;if(s>o)return null;let l=Math.sqrt(o-s),c=i-l,u=i+l;return u<0?null:c<0?this.at(u,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,l,c,u,f=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,g=this.origin;return f>=0?(i=(t.min.x-g.x)*f,s=(t.max.x-g.x)*f):(i=(t.max.x-g.x)*f,s=(t.min.x-g.x)*f),p>=0?(o=(t.min.y-g.y)*p,l=(t.max.y-g.y)*p):(o=(t.max.y-g.y)*p,l=(t.min.y-g.y)*p),i>l||o>s||((o>i||isNaN(i))&&(i=o),(l<s||isNaN(s))&&(s=l),m>=0?(c=(t.min.z-g.z)*m,u=(t.max.z-g.z)*m):(c=(t.max.z-g.z)*m,u=(t.min.z-g.z)*m),i>u||c>s)||((c>i||i!==i)&&(i=c),(u<s||s!==s)&&(s=u),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,s,o){Ec.subVectors(e,t),ea.subVectors(i,t),wc.crossVectors(Ec,ea);let l=this.direction.dot(wc),c;if(l>0){if(s)return null;c=1}else if(l<0)c=-1,l=-l;else return null;zi.subVectors(this.origin,t);let u=c*this.direction.dot(ea.crossVectors(zi,ea));if(u<0)return null;let f=c*this.direction.dot(Ec.cross(zi));if(f<0||u+f>l)return null;let p=-c*zi.dot(wc);return p<0?null:this.at(p/l,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class n{constructor(t,e,i,s,o,l,c,u,f,p,m,g,v,M,b,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,l,c,u,f,p,m,g,v,M,b,y)}set(t,e,i,s,o,l,c,u,f,p,m,g,v,M,b,y){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=o,x[5]=l,x[9]=c,x[13]=u,x[2]=f,x[6]=p,x[10]=m,x[14]=g,x[3]=v,x[7]=M,x[11]=b,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),o=1/qr.setFromMatrixColumn(t,1).length(),l=1/qr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s),p=Math.cos(o),m=Math.sin(o);if(t.order==="XYZ"){let g=l*p,v=l*m,M=c*p,b=c*m;e[0]=u*p,e[4]=-u*m,e[8]=f,e[1]=v+M*f,e[5]=g-b*f,e[9]=-c*u,e[2]=b-g*f,e[6]=M+v*f,e[10]=l*u}else if(t.order==="YXZ"){let g=u*p,v=u*m,M=f*p,b=f*m;e[0]=g+b*c,e[4]=M*c-v,e[8]=l*f,e[1]=l*m,e[5]=l*p,e[9]=-c,e[2]=v*c-M,e[6]=b+g*c,e[10]=l*u}else if(t.order==="ZXY"){let g=u*p,v=u*m,M=f*p,b=f*m;e[0]=g-b*c,e[4]=-l*m,e[8]=M+v*c,e[1]=v+M*c,e[5]=l*p,e[9]=b-g*c,e[2]=-l*f,e[6]=c,e[10]=l*u}else if(t.order==="ZYX"){let g=l*p,v=l*m,M=c*p,b=c*m;e[0]=u*p,e[4]=M*f-v,e[8]=g*f+b,e[1]=u*m,e[5]=b*f+g,e[9]=v*f-M,e[2]=-f,e[6]=c*u,e[10]=l*u}else if(t.order==="YZX"){let g=l*u,v=l*f,M=c*u,b=c*f;e[0]=u*p,e[4]=b-g*m,e[8]=M*m+v,e[1]=m,e[5]=l*p,e[9]=-c*p,e[2]=-f*p,e[6]=v*m+M,e[10]=g-b*m}else if(t.order==="XZY"){let g=l*u,v=l*f,M=c*u,b=c*f;e[0]=u*p,e[4]=-m,e[8]=f*p,e[1]=g*m+b,e[5]=l*p,e[9]=v*m-M,e[2]=M*m-v,e[6]=c*p,e[10]=b*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,qp)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),ki.crossVectors(i,En),ki.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ki.crossVectors(i,En)),ki.normalize(),na.crossVectors(En,ki),s[0]=ki.x,s[4]=na.x,s[8]=En.x,s[1]=ki.y,s[5]=na.y,s[9]=En.y,s[2]=ki.z,s[6]=na.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,l=i[0],c=i[4],u=i[8],f=i[12],p=i[1],m=i[5],g=i[9],v=i[13],M=i[2],b=i[6],y=i[10],x=i[14],R=i[3],I=i[7],T=i[11],D=i[15],L=s[0],O=s[4],k=s[8],P=s[12],C=s[1],z=s[5],Z=s[9],K=s[13],nt=s[2],H=s[6],Y=s[10],tt=s[14],G=s[3],lt=s[7],at=s[11],Mt=s[15];return o[0]=l*L+c*C+u*nt+f*G,o[4]=l*O+c*z+u*H+f*lt,o[8]=l*k+c*Z+u*Y+f*at,o[12]=l*P+c*K+u*tt+f*Mt,o[1]=p*L+m*C+g*nt+v*G,o[5]=p*O+m*z+g*H+v*lt,o[9]=p*k+m*Z+g*Y+v*at,o[13]=p*P+m*K+g*tt+v*Mt,o[2]=M*L+b*C+y*nt+x*G,o[6]=M*O+b*z+y*H+x*lt,o[10]=M*k+b*Z+y*Y+x*at,o[14]=M*P+b*K+y*tt+x*Mt,o[3]=R*L+I*C+T*nt+D*G,o[7]=R*O+I*z+T*H+D*lt,o[11]=R*k+I*Z+T*Y+D*at,o[15]=R*P+I*K+T*tt+D*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],l=t[1],c=t[5],u=t[9],f=t[13],p=t[2],m=t[6],g=t[10],v=t[14],M=t[3],b=t[7],y=t[11],x=t[15];return M*(+o*u*m-s*f*m-o*c*g+i*f*g+s*c*v-i*u*v)+b*(+e*u*v-e*f*g+o*l*g-s*l*v+s*f*p-o*u*p)+y*(+e*f*m-e*c*v-o*l*m+i*l*v+o*c*p-i*f*p)+x*(-s*c*p-e*u*m+e*c*g+s*l*m-i*l*g+i*u*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],c=t[5],u=t[6],f=t[7],p=t[8],m=t[9],g=t[10],v=t[11],M=t[12],b=t[13],y=t[14],x=t[15],R=m*y*f-b*g*f+b*u*v-c*y*v-m*u*x+c*g*x,I=M*g*f-p*y*f-M*u*v+l*y*v+p*u*x-l*g*x,T=p*b*f-M*m*f+M*c*v-l*b*v-p*c*x+l*m*x,D=M*m*u-p*b*u-M*c*g+l*b*g+p*c*y-l*m*y,L=e*R+i*I+s*T+o*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return t[0]=R*O,t[1]=(b*g*o-m*y*o-b*s*v+i*y*v+m*s*x-i*g*x)*O,t[2]=(c*y*o-b*u*o+b*s*f-i*y*f-c*s*x+i*u*x)*O,t[3]=(m*u*o-c*g*o-m*s*f+i*g*f+c*s*v-i*u*v)*O,t[4]=I*O,t[5]=(p*y*o-M*g*o+M*s*v-e*y*v-p*s*x+e*g*x)*O,t[6]=(M*u*o-l*y*o-M*s*f+e*y*f+l*s*x-e*u*x)*O,t[7]=(l*g*o-p*u*o+p*s*f-e*g*f-l*s*v+e*u*v)*O,t[8]=T*O,t[9]=(M*m*o-p*b*o-M*i*v+e*b*v+p*i*x-e*m*x)*O,t[10]=(l*b*o-M*c*o+M*i*f-e*b*f-l*i*x+e*c*x)*O,t[11]=(p*c*o-l*m*o-p*i*f+e*m*f+l*i*v-e*c*v)*O,t[12]=D*O,t[13]=(p*b*s-M*m*s+M*i*g-e*b*g-p*i*y+e*m*y)*O,t[14]=(M*c*s-l*b*s-M*i*u+e*b*u+l*i*y-e*c*y)*O,t[15]=(l*m*s-p*c*s+p*i*u-e*m*u-l*i*g+e*c*g)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,l=t.x,c=t.y,u=t.z,f=o*l,p=o*c;return this.set(f*l+i,f*c-s*u,f*u+s*c,0,f*c+s*u,p*c+i,p*u-s*l,0,f*u-s*c,p*u+s*l,o*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,l){return this.set(1,i,o,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,l=e._y,c=e._z,u=e._w,f=o+o,p=l+l,m=c+c,g=o*f,v=o*p,M=o*m,b=l*p,y=l*m,x=c*m,R=u*f,I=u*p,T=u*m,D=i.x,L=i.y,O=i.z;return s[0]=(1-(b+x))*D,s[1]=(v+T)*D,s[2]=(M-I)*D,s[3]=0,s[4]=(v-T)*L,s[5]=(1-(g+x))*L,s[6]=(y+R)*L,s[7]=0,s[8]=(M+I)*O,s[9]=(y-R)*O,s[10]=(1-(g+b))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,o=qr.set(s[0],s[1],s[2]).length(),l=qr.set(s[4],s[5],s[6]).length(),c=qr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let f=1/o,p=1/l,m=1/c;return Zn.elements[0]*=f,Zn.elements[1]*=f,Zn.elements[2]*=f,Zn.elements[4]*=p,Zn.elements[5]*=p,Zn.elements[6]*=p,Zn.elements[8]*=m,Zn.elements[9]*=m,Zn.elements[10]*=m,e.setFromRotationMatrix(Zn),i.x=o,i.y=l,i.z=c,this}makePerspective(t,e,i,s,o,l,c=$n,u=!1){let f=this.elements,p=2*o/(e-t),m=2*o/(i-s),g=(e+t)/(e-t),v=(i+s)/(i-s),M,b;if(u)M=o/(l-o),b=l*o/(l-o);else if(c===$n)M=-(l+o)/(l-o),b=-2*l*o/(l-o);else if(c===Xs)M=-l/(l-o),b=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=p,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,l,c=$n,u=!1){let f=this.elements,p=2/(e-t),m=2/(i-s),g=-(e+t)/(e-t),v=-(i+s)/(i-s),M,b;if(u)M=1/(l-o),b=l/(l-o);else if(c===$n)M=-2/(l-o),b=-(l+o)/(l-o);else if(c===Xs)M=-1/(l-o),b=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=p,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=m,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=M,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qr=new $,Zn=new qe,Yp=new $(0,0,0),qp=new $(1,1,1),ki=new $,na=new $,En=new $,Bu=new qe,zu=new wi,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],l=s[4],c=s[8],u=s[1],f=s[5],p=s[9],m=s[2],g=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(xe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,v),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-p,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,ku=new $,Zr=new wi,yi=new qe,ia=new $,ks=new $,Jp=new $,$p=new wi,Vu=new $(1,0,0),Hu=new $(0,1,0),Gu=new $(0,0,1),Xu={type:"added"},Kp={type:"removed"},Jr={type:"childadded",child:null},Ac={type:"childremoved",child:null},ln=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new jn,i=new wi,s=new $(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new ue}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(ks,ia,this.up):yi.lookAt(ia,ks,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(yi),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let f=0,p=u.length;f<p;f++){let m=u[f];o(t.shapes,m)}else o(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,f=this.material.length;u<f;u++)c.push(o(t.materials,this.material[u]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];s.animations.push(o(t.animations,u))}}if(e){let c=l(t.geometries),u=l(t.materials),f=l(t.textures),p=l(t.images),m=l(t.shapes),g=l(t.skeletons),v=l(t.animations),M=l(t.nodes);c.length>0&&(i.geometries=c),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),g.length>0&&(i.skeletons=g),v.length>0&&(i.animations=v),M.length>0&&(i.nodes=M)}return i.object=s,i;function l(c){let u=[];for(let f in c){let p=c[f];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new $(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new $,Mi=new $,Cc=new $,Si=new $,$r=new $,Kr=new $,Wu=new $,Pc=new $,Ic=new $,Rc=new $,Lc=new Ue,Dc=new Ue,Nc=new Ue,Gi=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Jn.subVectors(s,e),Mi.subVectors(i,e),Cc.subVectors(t,e);let l=Jn.dot(Jn),c=Jn.dot(Mi),u=Jn.dot(Cc),f=Mi.dot(Mi),p=Mi.dot(Cc),m=l*f-c*c;if(m===0)return o.set(0,0,0),null;let g=1/m,v=(f*u-c*p)*g,M=(l*p-c*u)*g;return o.set(1-v-M,M,v)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,o,l,c,u){return this.getBarycoord(t,e,i,s,Si)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,Si.x),u.addScaledVector(l,Si.y),u.addScaledVector(c,Si.z),u)}static getInterpolatedAttribute(t,e,i,s,o,l){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,i),Nc.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(Lc,o.x),l.addScaledVector(Dc,o.y),l.addScaledVector(Nc,o.z),l}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),Mi.subVectors(t,e),Jn.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,l,c;$r.subVectors(s,i),Kr.subVectors(o,i),Pc.subVectors(t,i);let u=$r.dot(Pc),f=Kr.dot(Pc);if(u<=0&&f<=0)return e.copy(i);Ic.subVectors(t,s);let p=$r.dot(Ic),m=Kr.dot(Ic);if(p>=0&&m<=p)return e.copy(s);let g=u*m-p*f;if(g<=0&&u>=0&&p<=0)return l=u/(u-p),e.copy(i).addScaledVector($r,l);Rc.subVectors(t,o);let v=$r.dot(Rc),M=Kr.dot(Rc);if(M>=0&&v<=M)return e.copy(o);let b=v*f-u*M;if(b<=0&&f>=0&&M<=0)return c=f/(f-M),e.copy(i).addScaledVector(Kr,c);let y=p*M-v*m;if(y<=0&&m-p>=0&&v-M>=0)return Wu.subVectors(o,s),c=(m-p)/(m-p+(v-M)),e.copy(s).addScaledVector(Wu,c);let x=1/(y+b+g);return l=b*x,c=g*x,e.copy(i).addScaledVector($r,l).addScaledVector(Kr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Oc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Vp(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=Oc(l,o,t+1/3),this.g=Oc(l,o,t),this.b=Oc(l,o,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=s[1],c=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=Gf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Se.workingToColorSpace(un.copy(this),t),Math.round(xe(un.r*255,0,255))*65536+Math.round(xe(un.g*255,0,255))*256+Math.round(xe(un.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(un.copy(this),e);let i=un.r,s=un.g,o=un.b,l=Math.max(i,s,o),c=Math.min(i,s,o),u,f,p=(c+l)/2;if(c===l)u=0,f=0;else{let m=l-c;switch(f=p<=.5?m/(l+c):m/(2-l-c),l){case i:u=(s-o)/m+(s<o?6:0);break;case s:u=(o-i)/m+2;break;case o:u=(i-s)/m+4;break}u/=6}return t.h=u,t.s=f,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=An){Se.workingToColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(ra);let i=vc(Vi.h,ra.h,e),s=vc(Vi.s,ra.s,e),o=vc(Vi.l,ra.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ee;ee.NAMES=Gf;var jp=0,Ai=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=go(),this.name="",this.type="Material",this.blending=dr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=xa,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_a&&(i.blendSrc=this.blendSrc),this.blendDst!==xa&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}if(e){let o=s(t.textures),l=s(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},li=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new $,sa=new fe,Qp=0,Ze=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Us(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),s=Mn(s,this.array),o=Mn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}};var $s=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ks=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fn=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},tm=0,On=new qe,Fc=new ln,jr=new $,wn=new Yi,Vs=new Yi,on=new $,gn=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?Ks:$s)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ue().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let l=t[s];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new fn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];wn.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let c=e[o];Vs.setFromBufferAttribute(c),this.morphTargetsRelative?(on.addVectors(wn.min,Vs.min),wn.expandByPoint(on),on.addVectors(wn.max,Vs.max),wn.expandByPoint(on)):(wn.expandByPoint(Vs.min),wn.expandByPoint(Vs.max))}wn.getCenter(i);let s=0;for(let o=0,l=t.count;o<l;o++)on.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(on));if(e)for(let o=0,l=e.length;o<l;o++){let c=e[o],u=this.morphTargetsRelative;for(let f=0,p=c.count;f<p;f++)on.fromBufferAttribute(c,f),u&&(jr.fromBufferAttribute(t,f),on.add(jr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));let l=this.getAttribute("tangent"),c=[],u=[];for(let k=0;k<i.count;k++)c[k]=new $,u[k]=new $;let f=new $,p=new $,m=new $,g=new fe,v=new fe,M=new fe,b=new $,y=new $;function x(k,P,C){f.fromBufferAttribute(i,k),p.fromBufferAttribute(i,P),m.fromBufferAttribute(i,C),g.fromBufferAttribute(o,k),v.fromBufferAttribute(o,P),M.fromBufferAttribute(o,C),p.sub(f),m.sub(f),v.sub(g),M.sub(g);let z=1/(v.x*M.y-M.x*v.y);isFinite(z)&&(b.copy(p).multiplyScalar(M.y).addScaledVector(m,-v.y).multiplyScalar(z),y.copy(m).multiplyScalar(v.x).addScaledVector(p,-M.x).multiplyScalar(z),c[k].add(b),c[P].add(b),c[C].add(b),u[k].add(y),u[P].add(y),u[C].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let k=0,P=R.length;k<P;++k){let C=R[k],z=C.start,Z=C.count;for(let K=z,nt=z+Z;K<nt;K+=3)x(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let I=new $,T=new $,D=new $,L=new $;function O(k){D.fromBufferAttribute(s,k),L.copy(D);let P=c[k];I.copy(P),I.sub(D.multiplyScalar(D.dot(P))).normalize(),T.crossVectors(L,P);let z=T.dot(u[k])<0?-1:1;l.setXYZW(k,I.x,I.y,I.z,z)}for(let k=0,P=R.length;k<P;++k){let C=R[k],z=C.start,Z=C.count;for(let K=z,nt=z+Z;K<nt;K+=3)O(t.getX(K+0)),O(t.getX(K+1)),O(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,v=i.count;g<v;g++)i.setXYZ(g,0,0,0);let s=new $,o=new $,l=new $,c=new $,u=new $,f=new $,p=new $,m=new $;if(t)for(let g=0,v=t.count;g<v;g+=3){let M=t.getX(g+0),b=t.getX(g+1),y=t.getX(g+2);s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,b),l.fromBufferAttribute(e,y),p.subVectors(l,o),m.subVectors(s,o),p.cross(m),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),c.add(p),u.add(p),f.add(p),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(b,u.x,u.y,u.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let g=0,v=e.count;g<v;g+=3)s.fromBufferAttribute(e,g+0),o.fromBufferAttribute(e,g+1),l.fromBufferAttribute(e,g+2),p.subVectors(l,o),m.subVectors(s,o),p.cross(m),i.setXYZ(g+0,p.x,p.y,p.z),i.setXYZ(g+1,p.x,p.y,p.z),i.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(c,u){let f=c.array,p=c.itemSize,m=c.normalized,g=new f.constructor(u.length*p),v=0,M=0;for(let b=0,y=u.length;b<y;b++){c.isInterleavedBufferAttribute?v=u[b]*c.data.stride+c.offset:v=u[b]*p;for(let x=0;x<p;x++)g[M++]=f[v++]}return new Ze(g,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let u=s[c],f=t(u,i);e.setAttribute(c,f)}let o=this.morphAttributes;for(let c in o){let u=[],f=o[c];for(let p=0,m=f.length;p<m;p++){let g=f[p],v=t(g,i);u.push(v)}e.morphAttributes[c]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let f=l[c];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let f in u)u[f]!==void 0&&(t[f]=u[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let u in i){let f=i[u];t.data.attributes[u]=f.toJSON(t.data)}let s={},o=!1;for(let u in this.morphAttributes){let f=this.morphAttributes[u],p=[];for(let m=0,g=f.length;m<g;m++){let v=f[m];p.push(v.toJSON(t.data))}p.length>0&&(s[u]=p,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let p=s[f];this.setAttribute(f,p.clone(e))}let o=t.morphAttributes;for(let f in o){let p=[],m=o[f];for(let g=0,v=m.length;g<v;g++)p.push(m[g].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let m=l[f];this.addGroup(m.start,m.count,m.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new qe,hr=new Zs,oa=new gr,qu=new $,aa=new $,la=new $,ca=new $,Uc=new $,ha=new $,Zu=new $,ua=new $,Ve=class extends ln{constructor(t=new gn,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,l=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){ha.set(0,0,0);for(let u=0,f=o.length;u<f;u++){let p=c[u],m=o[u];p!==0&&(Uc.fromBufferAttribute(m,t),l?ha.addScaledVector(Uc,p):ha.addScaledVector(Uc.sub(e),p))}e.add(ha)}return e}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(o),hr.copy(t.ray).recast(t.near),!(oa.containsPoint(hr.origin)===!1&&(hr.intersectSphere(oa,qu)===null||hr.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Yu.copy(o).invert(),hr.copy(t.ray).applyMatrix4(Yu),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,i){let s,o=this.geometry,l=this.material,c=o.index,u=o.attributes.position,f=o.attributes.uv,p=o.attributes.uv1,m=o.attributes.normal,g=o.groups,v=o.drawRange;if(c!==null)if(Array.isArray(l))for(let M=0,b=g.length;M<b;M++){let y=g[M],x=l[y.materialIndex],R=Math.max(y.start,v.start),I=Math.min(c.count,Math.min(y.start+y.count,v.start+v.count));for(let T=R,D=I;T<D;T+=3){let L=c.getX(T),O=c.getX(T+1),k=c.getX(T+2);s=fa(this,x,t,i,f,p,m,L,O,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,v.start),b=Math.min(c.count,v.start+v.count);for(let y=M,x=b;y<x;y+=3){let R=c.getX(y),I=c.getX(y+1),T=c.getX(y+2);s=fa(this,l,t,i,f,p,m,R,I,T),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,b=g.length;M<b;M++){let y=g[M],x=l[y.materialIndex],R=Math.max(y.start,v.start),I=Math.min(u.count,Math.min(y.start+y.count,v.start+v.count));for(let T=R,D=I;T<D;T+=3){let L=T,O=T+1,k=T+2;s=fa(this,x,t,i,f,p,m,L,O,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,v.start),b=Math.min(u.count,v.start+v.count);for(let y=M,x=b;y<x;y+=3){let R=y,I=y+1,T=y+2;s=fa(this,l,t,i,f,p,m,R,I,T),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function em(n,t,e,i,s,o,l,c){let u;if(t.side===vn?u=i.intersectTriangle(l,o,s,!0,c):u=i.intersectTriangle(s,o,l,t.side===Ti,c),u===null)return null;ua.copy(c),ua.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(ua);return f<e.near||f>e.far?null:{distance:f,point:ua.clone(),object:n}}function fa(n,t,e,i,s,o,l,c,u,f){n.getVertexPosition(c,aa),n.getVertexPosition(u,la),n.getVertexPosition(f,ca);let p=em(n,t,e,i,aa,la,ca,Zu);if(p){let m=new $;Gi.getBarycoord(Zu,aa,la,ca,m),s&&(p.uv=Gi.getInterpolatedAttribute(s,c,u,f,m,new fe)),o&&(p.uv1=Gi.getInterpolatedAttribute(o,c,u,f,m,new fe)),l&&(p.normal=Gi.getInterpolatedAttribute(l,c,u,f,m,new $),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let g={a:c,b:u,c:f,normal:new $,materialIndex:0};Gi.getNormal(aa,la,ca,g.normal),p.face=g,p.barycoord=m}return p}var qi=class n extends gn{constructor(t=1,e=1,i=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:l};let c=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);let u=[],f=[],p=[],m=[],g=0,v=0;M("z","y","x",-1,-1,i,e,t,l,o,0),M("z","y","x",1,-1,i,e,-t,l,o,1),M("x","z","y",1,1,t,i,e,s,l,2),M("x","z","y",1,-1,t,i,-e,s,l,3),M("x","y","z",1,-1,t,e,i,s,o,4),M("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(u),this.setAttribute("position",new fn(f,3)),this.setAttribute("normal",new fn(p,3)),this.setAttribute("uv",new fn(m,2));function M(b,y,x,R,I,T,D,L,O,k,P){let C=T/O,z=D/k,Z=T/2,K=D/2,nt=L/2,H=O+1,Y=k+1,tt=0,G=0,lt=new $;for(let at=0;at<Y;at++){let Mt=at*z-K;for(let Bt=0;Bt<H;Bt++){let Zt=Bt*C-Z;lt[b]=Zt*R,lt[y]=Mt*I,lt[x]=nt,f.push(lt.x,lt.y,lt.z),lt[b]=0,lt[y]=0,lt[x]=L>0?1:-1,p.push(lt.x,lt.y,lt.z),m.push(Bt/O),m.push(1-at/k),tt+=1}}for(let at=0;at<k;at++)for(let Mt=0;Mt<O;Mt++){let Bt=g+Mt+H*at,Zt=g+Mt+H*(at+1),$t=g+(Mt+1)+H*(at+1),re=g+(Mt+1)+H*at;u.push(Bt,Zt,re),u.push(Zt,$t,re),G+=6}c.addGroup(v,G,P),v+=G,g+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=Mr(n[e]);for(let s in i)t[s]=i[s]}return t}function nm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ph(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Xf={clone:Mr,merge:dn},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},js=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new $,Ju=new fe,$u=new fe,an=class extends js{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,$u),e.subVectors($u,Ju)}setViewOffset(t,e,i,s,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,f=l.fullHeight;o+=l.offsetX*s/u,e-=l.offsetY*i/f,s*=l.width/u,i*=l.height/f}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qr=-90,ts=1,wa=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Qr,ts,t,e);s.layers=this.layers,this.add(s);let o=new an(Qr,ts,t,e);o.layers=this.layers,this.add(o);let l=new an(Qr,ts,t,e);l.layers=this.layers,this.add(l);let c=new an(Qr,ts,t,e);c.layers=this.layers,this.add(c);let u=new an(Qr,ts,t,e);u.layers=this.layers,this.add(u);let f=new an(Qr,ts,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,l,c,u]=e;for(let f of e)this.remove(f);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,c,u,f,p]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,l),t.setRenderTarget(i,2,s),t.render(e,c),t.setRenderTarget(i,3,s),t.render(e,u),t.setRenderTarget(i,4,s),t.render(e,f),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(e,p),t.setRenderTarget(m,g,v),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},Qs=class extends Sn{constructor(t=[],e=xr,i,s,o,l,c,u,f,p){super(t,e,i,s,o,l,c,u,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Aa=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qi(5,5,5),o=new tn({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Ci});o.uniforms.tEquirect.value=e;let l=new Ve(s,o),c=e.minFilter;return e.minFilter===hi&&(e.minFilter=Kn),new wa(1,10,this).update(t,l),e.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,s);t.setRenderTarget(o)}},ai=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,l=null,c=this._targetRay,u=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,i),x=this._getHandJoint(f,b);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}let p=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],g=p.position.distanceTo(m.position),v=.02,M=.005;f.inputState.pinching&&g>v+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&g<=v-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Zi=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Bc=new $,om=new $,am=new ue,oi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bc.subVectors(i,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||am.getNormalMatrix(t),s=this.coplanarPoint(Bc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new gr,lm=new fe(.5,.5),da=new $,os=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,o=new oi,l=new oi){this.planes=[t,e,i,s,o,l]}set(t,e,i,s,o,l){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){let s=this.planes,o=t.elements,l=o[0],c=o[1],u=o[2],f=o[3],p=o[4],m=o[5],g=o[6],v=o[7],M=o[8],b=o[9],y=o[10],x=o[11],R=o[12],I=o[13],T=o[14],D=o[15];if(s[0].setComponents(f-l,v-p,x-M,D-R).normalize(),s[1].setComponents(f+l,v+p,x+M,D+R).normalize(),s[2].setComponents(f+c,v+m,x+b,D+I).normalize(),s[3].setComponents(f-c,v-m,x-b,D-I).normalize(),i)s[4].setComponents(u,g,y,T).normalize(),s[5].setComponents(f-u,v-g,x-y,D-T).normalize();else if(s[4].setComponents(f-u,v-g,x-y,D-T).normalize(),e===$n)s[5].setComponents(f+u,v+g,x+y,D+T).normalize();else if(e===Xs)s[5].setComponents(u,g,y,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=lm.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ca=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new qe,Wc=new Zs,pa=new gr,ma=new $,to=class extends ln{constructor(t=new gn,e=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=o,t.ray.intersectsSphere(pa)===!1)return;Ku.copy(s).invert(),Wc.copy(t.ray).applyMatrix4(Ku);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,f=i.index,m=i.attributes.position;if(f!==null){let g=Math.max(0,l.start),v=Math.min(f.count,l.start+l.count);for(let M=g,b=v;M<b;M++){let y=f.getX(M);ma.fromBufferAttribute(m,y),ju(ma,y,u,s,t,e,this)}}else{let g=Math.max(0,l.start),v=Math.min(m.count,l.start+l.count);for(let M=g,b=v;M<b;M++)ma.fromBufferAttribute(m,M),ju(ma,M,u,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function ju(n,t,e,i,s,o,l){let c=Wc.distanceSqToPoint(n);if(c<e){let u=new $;Wc.closestPointToPoint(n,u),u.applyMatrix4(i);let f=s.ray.origin.distanceTo(u);if(f<s.near||f>s.far)return;o.push({distance:f,distanceToRay:Math.sqrt(c),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}var as=class extends Sn{constructor(t,e,i,s,o,l,c,u,f){super(t,e,i,s,o,l,c,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends Sn{constructor(t,e,i=Ki,s,o,l,c=Fn,u=Fn,f,p=ns,m=1){if(p!==ns&&p!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:m};super(g,s,o,l,c,u,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},no=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var io=class n extends gn{constructor(t=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let o=[],l=[],c=[],u=[],f=[],p=1/e,m=new $,g=new fe,v=new $,M=new $,b=new $,y=0,x=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:y=t[R+1].x-t[R].x,x=t[R+1].y-t[R].y,v.x=x*1,v.y=-y,v.z=x*0,b.copy(v),v.normalize(),u.push(v.x,v.y,v.z);break;case t.length-1:u.push(b.x,b.y,b.z);break;default:y=t[R+1].x-t[R].x,x=t[R+1].y-t[R].y,v.x=x*1,v.y=-y,v.z=x*0,M.copy(v),v.x+=b.x,v.y+=b.y,v.z+=b.z,v.normalize(),u.push(v.x,v.y,v.z),b.copy(M)}for(let R=0;R<=e;R++){let I=i+R*p*s,T=Math.sin(I),D=Math.cos(I);for(let L=0;L<=t.length-1;L++){m.x=t[L].x*T,m.y=t[L].y,m.z=t[L].x*D,l.push(m.x,m.y,m.z),g.x=R/e,g.y=L/(t.length-1),c.push(g.x,g.y);let O=u[3*L+0]*T,k=u[3*L+1],P=u[3*L+0]*D;f.push(O,k,P)}}for(let R=0;R<e;R++)for(let I=0;I<t.length-1;I++){let T=I+R*t.length,D=T,L=T+t.length,O=T+t.length+1,k=T+1;o.push(D,L,k),o.push(O,k,L)}this.setIndex(o),this.setAttribute("position",new fn(l,3)),this.setAttribute("uv",new fn(c,2)),this.setAttribute("normal",new fn(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Qn=class n extends gn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,l=e/2,c=Math.floor(i),u=Math.floor(s),f=c+1,p=u+1,m=t/c,g=e/u,v=[],M=[],b=[],y=[];for(let x=0;x<p;x++){let R=x*g-l;for(let I=0;I<f;I++){let T=I*m-o;M.push(T,-R,0),b.push(0,0,1),y.push(I/c),y.push(1-x/u)}}for(let x=0;x<u;x++)for(let R=0;R<c;R++){let I=R+f*x,T=R+f*(x+1),D=R+1+f*(x+1),L=R+1+f*x;v.push(I,T,L),v.push(T,D,L)}this.setIndex(v),this.setAttribute("position",new fn(M,3)),this.setAttribute("normal",new fn(b,3)),this.setAttribute("uv",new fn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ro=class n extends gn{constructor(t=.5,e=1,i=32,s=1,o=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:l},i=Math.max(3,i),s=Math.max(1,s);let c=[],u=[],f=[],p=[],m=t,g=(e-t)/s,v=new $,M=new fe;for(let b=0;b<=s;b++){for(let y=0;y<=i;y++){let x=o+y/i*l;v.x=m*Math.cos(x),v.y=m*Math.sin(x),u.push(v.x,v.y,v.z),f.push(0,0,1),M.x=(v.x/e+1)/2,M.y=(v.y/e+1)/2,p.push(M.x,M.y)}m+=g}for(let b=0;b<s;b++){let y=b*(i+1);for(let x=0;x<i;x++){let R=x+y,I=R,T=R+i+1,D=R+i+2,L=R+1;c.push(I,T,L),c.push(T,D,L)}}this.setIndex(c),this.setAttribute("position",new fn(u,3)),this.setAttribute("normal",new fn(f,3)),this.setAttribute("uv",new fn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vr=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pa=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _r=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=s,s=e[++i],t<s)break t}l=e.length;break e}if(!(t>=o)){let c=e[1];t<c&&(i=2,o=c);for(let u=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(s=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let c=i+l>>>1;t<e[c]?l=c:i=c+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let l=0;l!==s;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ra=class extends _r{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,l=t+1,c=s[o],u=s[l];if(c===void 0)switch(this.getSettings_().endingStart){case Vc:o=t,c=2*e-i;break;case Hc:o=s.length-2,c=e+s[o]-s[o+1];break;default:o=t,c=i}if(u===void 0)switch(this.getSettings_().endingEnd){case Vc:l=t,u=2*i-e;break;case Hc:l=1,u=i+s[1]-s[0];break;default:l=t-1,u=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-c),this._weightNext=f/(u-i),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,f=u-c,p=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,v=this._weightNext,M=(i-e)/(s-e),b=M*M,y=b*M,x=-g*y+2*g*b-g*M,R=(1+g)*y+(-1.5-2*g)*b+(-.5+g)*M+1,I=(-1-v)*y+(1.5+v)*b+.5*M,T=v*y-v*b;for(let D=0;D!==c;++D)o[D]=x*l[p+D]+R*l[f+D]+I*l[u+D]+T*l[m+D];return o}},La=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,f=u-c,p=(i-e)/(s-e),m=1-p;for(let g=0;g!==c;++g)o[g]=l[f+g]*m+l[u+g]*p;return o}},Da=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,o=0,l=s-1;for(;o!==s&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==s){o>=l&&(l=Math.max(l,1),o=l-1);let c=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*c,l*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let c=0;c!==o;c++){let u=i[c];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,u),t=!1;break}if(l!==null&&l>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,u,l),t=!1;break}l=u}if(s!==void 0&&cm(s))for(let c=0,u=s.length;c!==u;++c){let f=s[c];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===va,o=t.length-1,l=1;for(let c=1;c<o;++c){let u=!1,f=t[c],p=t[c+1];if(f!==p&&(c!==1||f!==t[0]))if(s)u=!0;else{let m=c*i,g=m-i,v=m+i;for(let M=0;M!==i;++M){let b=e[m+M];if(b!==e[g+M]||b!==e[v+M]){u=!0;break}}}if(u){if(c!==l){t[l]=t[c];let m=c*i,g=l*i;for(let v=0;v!==i;++v)e[g+v]=e[m+v]}++l}}if(o>0){t[l]=t[o];for(let c=o*i,u=l*i,f=0;f!==i;++f)e[u+f]=e[c+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Sa;var Ji=class extends Pn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Hs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Na.prototype.ValueTypeName="color";var Oa=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Oa.prototype.ValueTypeName="number";var Fa=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(i-e)/(s-e),f=t*c;for(let p=f+c;f!==p;f+=4)wi.slerpFlat(o,0,l,f-c,l,f,u);return o}},so=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Pn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Hs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Ua.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,i){let s=this,o=!1,l=0,c=0,u,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(p){c++,o===!1&&s.onStart!==void 0&&s.onStart(p,l,c),o=!0},this.itemEnd=function(p){l++,s.onProgress!==void 0&&s.onProgress(p,l,c),l===c&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,m){return f.push(p,m),this},this.removeHandler=function(p){let m=f.indexOf(p);return m!==-1&&f.splice(m,2),this},this.getHandler=function(p){for(let m=0,g=f.length;m<g;m+=2){let v=f[m],M=f[m+1];if(v.global&&(v.lastIndex=0),v.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wf=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var zc=new qe,Qu=new $,tf=new $,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yc=class extends ka{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Ws*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ao=class extends oo{constructor(t,e,i=0,s=Math.PI/3,o=0,l=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=i,this.angle=s,this.penumbra=o,this.decay=l,this.map=null,this.shadow=new Yc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lo=class extends js{constructor(t=-1,e=1,i=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,l=i+t,c=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,c-=p*this.view.offsetY,u=c-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qc=class extends ka{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Va=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var mh="\\[\\]\\.:\\/",hm=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",um="[^"+mh.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",gh),dm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),gm=new RegExp("^"+fm+dm+pm+mm+"$"),vm=["material","materials","bones","map"],Zc=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=gm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);vm.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let c=o[l];if(c.name===e||c.uuid===e)return c;let u=i(c.children);if(u)return u}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[s];if(l===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Zc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1);function vh(n,t,e,i){let s=_m(i);switch(e){case sh:return n*t;case ah:return n*t/s.components*s.byteLength;case il:return n*t/s.components*s.byteLength;case lh:return n*t*2/s.components*s.byteLength;case rl:return n*t*2/s.components*s.byteLength;case oh:return n*t*3/s.components*s.byteLength;case Bn:return n*t*4/s.components*s.byteLength;case sl:return n*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case al:case cl:return Math.max(n,16)*Math.max(t,8)/4;case ol:case ll:return Math.max(n,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Al:case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Il:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _m(n){switch(n){case ti:case eh:return{byteLength:1,components:1};case hs:case nh:case us:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case Ki:case tl:case ui:return{byteLength:4,components:1};case ih:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function md(){let n=null,t=!1,e=null,i=null;function s(o,l){e(o,l),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function ym(n){let t=new WeakMap;function e(c,u){let f=c.array,p=c.usage,m=f.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,f,p),c.onUploadCallback();let v;if(f instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=n.HALF_FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?v=n.HALF_FLOAT:v=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=n.SHORT;else if(f instanceof Uint32Array)v=n.UNSIGNED_INT;else if(f instanceof Int32Array)v=n.INT;else if(f instanceof Int8Array)v=n.BYTE;else if(f instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function i(c,u,f){let p=u.array,m=u.updateRanges;if(n.bindBuffer(f,c),m.length===0)n.bufferSubData(f,0,p);else{m.sort((v,M)=>v.start-M.start);let g=0;for(let v=1;v<m.length;v++){let M=m[g],b=m[v];b.start<=M.start+M.count+1?M.count=Math.max(M.count,b.start+b.count-M.start):(++g,m[g]=b)}m.length=g+1;for(let v=0,M=m.length;v<M;v++){let b=m[v];n.bufferSubData(f,b.start*p.BYTES_PER_ELEMENT,p,b.start,b.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(n.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,u),f.version=c.version}}return{get:s,remove:o,update:l}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ym=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,d0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,x0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,I0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ag=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ng=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$g=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,de={alphahash_fragment:Mm,alphahash_pars_fragment:Sm,alphamap_fragment:bm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:wm,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Im,begin_vertex:Rm,beginnormal_vertex:Lm,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:km,color_pars_fragment:Vm,color_pars_vertex:Hm,color_vertex:Gm,common:Xm,cube_uv_reflection_fragment:Wm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:qm,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:$m,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Qm,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:r0,fog_pars_vertex:s0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:v0,lights_physical_fragment:_0,lights_physical_pars_fragment:x0,lights_fragment_begin:y0,lights_fragment_maps:M0,lights_fragment_end:S0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:w0,map_fragment:A0,map_pars_fragment:C0,map_particle_fragment:P0,map_particle_pars_fragment:I0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:L0,morphinstance_vertex:D0,morphcolor_vertex:N0,morphnormal_vertex:O0,morphtarget_pars_vertex:F0,morphtarget_vertex:U0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:k0,normal_pars_vertex:V0,normal_vertex:H0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:q0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:$0,project_vertex:K0,dithering_fragment:j0,dithering_pars_fragment:Q0,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:rg,shadowmask_pars_fragment:sg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:vg,uv_vertex:_g,worldpos_vertex:xg,background_vert:yg,background_frag:Mg,backgroundCube_vert:Sg,backgroundCube_frag:bg,cube_vert:Tg,cube_frag:Eg,depth_vert:wg,depth_frag:Ag,distanceRGBA_vert:Cg,distanceRGBA_frag:Pg,equirect_vert:Ig,equirect_frag:Rg,linedashed_vert:Lg,linedashed_frag:Dg,meshbasic_vert:Ng,meshbasic_frag:Og,meshlambert_vert:Fg,meshlambert_frag:Ug,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:kg,meshnormal_frag:Vg,meshphong_vert:Hg,meshphong_frag:Gg,meshphysical_vert:Xg,meshphysical_frag:Wg,meshtoon_vert:Yg,meshtoon_frag:qg,points_vert:Zg,points_frag:Jg,shadow_vert:$g,shadow_frag:Kg,sprite_vert:jg,sprite_frag:Qg},Tt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},fi={basic:{uniforms:dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:dn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:dn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:dn([Tt.points,Tt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:dn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:dn([Tt.common,Tt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:dn([Tt.sprite,Tt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:dn([Tt.common,Tt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:dn([Tt.lights,Tt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};fi.physical={uniforms:dn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Nl={r:0,b:0,g:0},Sr=new jn,t1=new qe;function e1(n,t,e,i,s,o,l){let c=new ee(0),u=o===!0?0:1,f,p,m=null,g=0,v=null;function M(I){let T=I.isScene===!0?I.background:null;return T&&T.isTexture&&(T=(I.backgroundBlurriness>0?e:t).get(T)),T}function b(I){let T=!1,D=M(I);D===null?x(c,u):D&&D.isColor&&(x(D,1),T=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,l):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(I,T){let D=M(T);D&&(D.isCubeTexture||D.mapping===co)?(p===void 0&&(p=new Ve(new qi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Mr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,O,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),Sr.copy(T.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),p.material.uniforms.envMap.value=D,p.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(Sr)),p.material.toneMapped=Se.getTransfer(D.colorSpace)!==Pe,(m!==D||g!==D.version||v!==n.toneMapping)&&(p.material.needsUpdate=!0,m=D,g=D.version,v=n.toneMapping),p.layers.enableAll(),I.unshift(p,p.geometry,p.material,0,0,null)):D&&D.isTexture&&(f===void 0&&(f=new Ve(new Qn(2,2),new tn({name:"BackgroundMaterial",uniforms:Mr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=D,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.toneMapped=Se.getTransfer(D.colorSpace)!==Pe,D.matrixAutoUpdate===!0&&D.updateMatrix(),f.material.uniforms.uvTransform.value.copy(D.matrix),(m!==D||g!==D.version||v!==n.toneMapping)&&(f.material.needsUpdate=!0,m=D,g=D.version,v=n.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null))}function x(I,T){I.getRGB(Nl,ph(n)),i.buffers.color.setClear(Nl.r,Nl.g,Nl.b,T,l)}function R(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return c},setClearColor:function(I,T=1){c.set(I),u=T,x(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(I){u=I,x(c,u)},render:b,addToRenderList:y,dispose:R}}function n1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),o=s,l=!1;function c(C,z,Z,K,nt){let H=!1,Y=m(K,Z,z);o!==Y&&(o=Y,f(o.object)),H=v(C,K,Z,nt),H&&M(C,K,Z,nt),nt!==null&&t.update(nt,n.ELEMENT_ARRAY_BUFFER),(H||l)&&(l=!1,T(C,z,Z,K),nt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function u(){return n.createVertexArray()}function f(C){return n.bindVertexArray(C)}function p(C){return n.deleteVertexArray(C)}function m(C,z,Z){let K=Z.wireframe===!0,nt=i[C.id];nt===void 0&&(nt={},i[C.id]=nt);let H=nt[z.id];H===void 0&&(H={},nt[z.id]=H);let Y=H[K];return Y===void 0&&(Y=g(u()),H[K]=Y),Y}function g(C){let z=[],Z=[],K=[];for(let nt=0;nt<e;nt++)z[nt]=0,Z[nt]=0,K[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Z,attributeDivisors:K,object:C,attributes:{},index:null}}function v(C,z,Z,K){let nt=o.attributes,H=z.attributes,Y=0,tt=Z.getAttributes();for(let G in tt)if(tt[G].location>=0){let at=nt[G],Mt=H[G];if(Mt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),at===void 0||at.attribute!==Mt||Mt&&at.data!==Mt.data)return!0;Y++}return o.attributesNum!==Y||o.index!==K}function M(C,z,Z,K){let nt={},H=z.attributes,Y=0,tt=Z.getAttributes();for(let G in tt)if(tt[G].location>=0){let at=H[G];at===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(at=C.instanceColor));let Mt={};Mt.attribute=at,at&&at.data&&(Mt.data=at.data),nt[G]=Mt,Y++}o.attributes=nt,o.attributesNum=Y,o.index=K}function b(){let C=o.newAttributes;for(let z=0,Z=C.length;z<Z;z++)C[z]=0}function y(C){x(C,0)}function x(C,z){let Z=o.newAttributes,K=o.enabledAttributes,nt=o.attributeDivisors;Z[C]=1,K[C]===0&&(n.enableVertexAttribArray(C),K[C]=1),nt[C]!==z&&(n.vertexAttribDivisor(C,z),nt[C]=z)}function R(){let C=o.newAttributes,z=o.enabledAttributes;for(let Z=0,K=z.length;Z<K;Z++)z[Z]!==C[Z]&&(n.disableVertexAttribArray(Z),z[Z]=0)}function I(C,z,Z,K,nt,H,Y){Y===!0?n.vertexAttribIPointer(C,z,Z,nt,H):n.vertexAttribPointer(C,z,Z,K,nt,H)}function T(C,z,Z,K){b();let nt=K.attributes,H=Z.getAttributes(),Y=z.defaultAttributeValues;for(let tt in H){let G=H[tt];if(G.location>=0){let lt=nt[tt];if(lt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),lt!==void 0){let at=lt.normalized,Mt=lt.itemSize,Bt=t.get(lt);if(Bt===void 0)continue;let Zt=Bt.buffer,$t=Bt.type,re=Bt.bytesPerElement,rt=$t===n.INT||$t===n.UNSIGNED_INT||lt.gpuType===tl;if(lt.isInterleavedBufferAttribute){let ht=lt.data,Ct=ht.stride,ne=lt.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<G.locationSize;Vt++)x(G.location+Vt,ht.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)y(G.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let Vt=0;Vt<G.locationSize;Vt++)I(G.location+Vt,Mt/G.locationSize,$t,at,Ct*re,(ne+Mt/G.locationSize*Vt)*re,rt)}else{if(lt.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)x(G.location+ht,lt.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ht=0;ht<G.locationSize;ht++)y(G.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let ht=0;ht<G.locationSize;ht++)I(G.location+ht,Mt/G.locationSize,$t,at,Mt*re,Mt/G.locationSize*ht*re,rt)}}else if(Y!==void 0){let at=Y[tt];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(G.location,at);break;case 3:n.vertexAttrib3fv(G.location,at);break;case 4:n.vertexAttrib4fv(G.location,at);break;default:n.vertexAttrib1fv(G.location,at)}}}}R()}function D(){k();for(let C in i){let z=i[C];for(let Z in z){let K=z[Z];for(let nt in K)p(K[nt].object),delete K[nt];delete z[Z]}delete i[C]}}function L(C){if(i[C.id]===void 0)return;let z=i[C.id];for(let Z in z){let K=z[Z];for(let nt in K)p(K[nt].object),delete K[nt];delete z[Z]}delete i[C.id]}function O(C){for(let z in i){let Z=i[z];if(Z[C.id]===void 0)continue;let K=Z[C.id];for(let nt in K)p(K[nt].object),delete K[nt];delete Z[C.id]}}function k(){P(),l=!0,o!==s&&(o=s,f(o.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:k,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:b,enableAttribute:y,disableUnusedAttributes:R}}function i1(n,t,e){let i;function s(f){i=f}function o(f,p){n.drawArrays(i,f,p),e.update(p,i,1)}function l(f,p,m){m!==0&&(n.drawArraysInstanced(i,f,p,m),e.update(p,i,m))}function c(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,p,0,m);let v=0;for(let M=0;M<m;M++)v+=p[M];e.update(v,i,1)}function u(f,p,m,g){if(m===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let M=0;M<f.length;M++)l(f[M],p[M],g[M]);else{v.multiDrawArraysInstancedWEBGL(i,f,0,p,0,g,0,m);let M=0;for(let b=0;b<m;b++)M+=p[b]*g[b];e.update(M,i,1)}}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function r1(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(O){return!(O!==Bn&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(O){let k=O===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==ti&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ui&&!k)}function u(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=u(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let m=e.logarithmicDepthBuffer===!0,g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=M>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:R,maxVaryings:I,maxFragmentUniforms:T,vertexTextures:D,maxSamples:L}}function s1(n){let t=this,e=null,i=0,s=!1,o=!1,l=new oi,c=new ue,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let v=m.length!==0||g||i!==0||s;return s=g,i=m.length,v},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,g){e=p(m,g,0)},this.setState=function(m,g,v){let M=m.clippingPlanes,b=m.clipIntersection,y=m.clipShadows,x=n.get(m);if(!s||M===null||M.length===0||o&&!y)o?p(null):f();else{let R=o?0:i,I=R*4,T=x.clippingState||null;u.value=T,T=p(M,g,I,v);for(let D=0;D!==I;++D)T[D]=e[D];x.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function f(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,g,v,M){let b=m!==null?m.length:0,y=null;if(b!==0){if(y=u.value,M!==!0||y===null){let x=v+b*4,R=g.matrixWorldInverse;c.getNormalMatrix(R),(y===null||y.length<x)&&(y=new Float32Array(x));for(let I=0,T=v;I!==b;++I,T+=4)l.copy(m[I]).applyMatrix4(R,c),l.normal.toArray(y,T),y[T+3]=l.constant}u.value=y,u.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}function o1(n){let t=new WeakMap;function e(l,c){return c===Ka?l.mapping=xr:c===ja&&(l.mapping=yr),l}function i(l){if(l&&l.isTexture){let c=l.mapping;if(c===Ka||c===ja)if(t.has(l)){let u=t.get(l).texture;return e(u,l.mapping)}else{let u=l.image;if(u&&u.height>0){let f=new Aa(u.height);return f.fromEquirectangularTexture(n,l),t.set(l,f),l.addEventListener("dispose",s),e(f.texture,l.mapping)}else return null}}return l}function s(l){let c=l.target;c.removeEventListener("dispose",s);let u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var ms=4,Yf=[.125,.215,.35,.446,.526,.582],Er=20,_h=new lo,qf=new ee,xh=null,yh=0,Mh=0,Sh=!1,Tr=(1+Math.sqrt(5))/2,ps=1/Tr,Zf=[new $(-Tr,ps,0),new $(Tr,ps,0),new $(-ps,0,Tr),new $(ps,0,Tr),new $(0,Tr,-ps),new $(0,Tr,ps),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],a1=new $,vs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){let{size:l=256,position:c=a1}=o;xh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,i,s,u,c),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xh,yh,Mh),this._renderer.xr.enabled=Sh,t.scissorTest=!1,Ol(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:us,format:Bn,colorSpace:mr,depthBuffer:!1},s=Jf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jf(t,e,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(o)),this._blurMaterial=c1(o,t,e)}return s}_compileMaterial(t){let e=new Ve(this._lodPlanes[0],t);this._renderer.compile(e,_h)}_sceneToCubeUV(t,e,i,s,o){let u=new an(90,1,e,i),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(qf),m.toneMapping=Un,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));let b=new li({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),y=new Ve(new qi,b),x=!1,R=t.background;R?R.isColor&&(b.color.copy(R),t.background=null,x=!0):(b.color.copy(qf),x=!0);for(let I=0;I<6;I++){let T=I%3;T===0?(u.up.set(0,f[I],0),u.position.set(o.x,o.y,o.z),u.lookAt(o.x+p[I],o.y,o.z)):T===1?(u.up.set(0,0,f[I]),u.position.set(o.x,o.y,o.z),u.lookAt(o.x,o.y+p[I],o.z)):(u.up.set(0,f[I],0),u.position.set(o.x,o.y,o.z),u.lookAt(o.x,o.y,o.z+p[I]));let D=this._cubeSize;Ol(s,T*D,I>2?D:0,D,D),m.setRenderTarget(s),x&&m.render(y,u),m.render(t,u)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=v,m.autoClear=g,t.background=R}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===xr||t.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());let o=s?this._cubemapMaterial:this._equirectMaterial,l=new Ve(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let u=this._cubeSize;Ol(e,0,0,3*u,2*u),i.setRenderTarget(e),i.render(l,_h)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Zf[(s-o-1)%Zf.length];this._blur(t,o-1,o,l,c)}e.autoClear=i}_blur(t,e,i,s,o){let l=this._pingPongRenderTarget;this._halfBlur(t,l,e,i,s,"latitudinal",o),this._halfBlur(l,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,l,c){let u=this._renderer,f=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new Ve(this._lodPlanes[s],f),g=f.uniforms,v=this._sizeLods[i]-1,M=isFinite(o)?Math.PI/(2*v):2*Math.PI/(2*Er-1),b=o/M,y=isFinite(o)?1+Math.floor(p*b):Er;y>Er&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Er}`);let x=[],R=0;for(let O=0;O<Er;++O){let k=O/b,P=Math.exp(-k*k/2);x.push(P),O===0?R+=P:O<y&&(R+=2*P)}for(let O=0;O<x.length;O++)x[O]=x[O]/R;g.envMap.value=t.texture,g.samples.value=y,g.weights.value=x,g.latitudinal.value=l==="latitudinal",c&&(g.poleAxis.value=c);let{_lodMax:I}=this;g.dTheta.value=M,g.mipInt.value=I-i;let T=this._sizeLods[s],D=3*T*(s>I-ms?s-I+ms:0),L=4*(this._cubeSize-T);Ol(e,D,L,3*T,2*T),u.setRenderTarget(e),u.render(m,_h)}};function l1(n){let t=[],e=[],i=[],s=n,o=n-ms+1+Yf.length;for(let l=0;l<o;l++){let c=Math.pow(2,s);e.push(c);let u=1/c;l>n-ms?u=Yf[l-n+ms-1]:l===0&&(u=0),i.push(u);let f=1/(c-2),p=-f,m=1+f,g=[p,p,m,p,m,m,p,p,m,m,p,m],v=6,M=6,b=3,y=2,x=1,R=new Float32Array(b*M*v),I=new Float32Array(y*M*v),T=new Float32Array(x*M*v);for(let L=0;L<v;L++){let O=L%3*2/3-1,k=L>2?0:-1,P=[O,k,0,O+2/3,k,0,O+2/3,k+1,0,O,k,0,O+2/3,k+1,0,O,k+1,0];R.set(P,b*M*L),I.set(g,y*M*L);let C=[L,L,L,L,L,L];T.set(C,x*M*L)}let D=new gn;D.setAttribute("position",new Ze(R,b)),D.setAttribute("uv",new Ze(I,y)),D.setAttribute("faceIndex",new Ze(T,x)),t.push(D),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jf(n,t,e){let i=new Cn(n,t,e);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ol(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c1(n,t,e){let i=new Float32Array(Er),s=new $(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function $f(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Kf(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Lh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h1(n){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){let u=c.mapping,f=u===Ka||u===ja,p=u===xr||u===yr;if(f||p){let m=t.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return e===null&&(e=new vs(n)),m=f?e.fromEquirectangular(c,m):e.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{let v=c.image;return f&&v&&v.height>0||p&&v&&s(v)?(e===null&&(e=new vs(n)),m=f?e.fromEquirectangular(c):e.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",o),m.texture):null}}}return c}function s(c){let u=0,f=6;for(let p=0;p<f;p++)c[p]!==void 0&&u++;return u===f}function o(c){let u=c.target;u.removeEventListener("dispose",o);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:l}}function u1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&is("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function f1(n,t,e,i){let s={},o=new WeakMap;function l(m){let g=m.target;g.index!==null&&t.remove(g.index);for(let M in g.attributes)t.remove(g.attributes[M]);g.removeEventListener("dispose",l),delete s[g.id];let v=o.get(g);v&&(t.remove(v),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]===!0||(g.addEventListener("dispose",l),s[g.id]=!0,e.memory.geometries++),g}function u(m){let g=m.attributes;for(let v in g)t.update(g[v],n.ARRAY_BUFFER)}function f(m){let g=[],v=m.index,M=m.attributes.position,b=0;if(v!==null){let R=v.array;b=v.version;for(let I=0,T=R.length;I<T;I+=3){let D=R[I+0],L=R[I+1],O=R[I+2];g.push(D,L,L,O,O,D)}}else if(M!==void 0){let R=M.array;b=M.version;for(let I=0,T=R.length/3-1;I<T;I+=3){let D=I+0,L=I+1,O=I+2;g.push(D,L,L,O,O,D)}}else return;let y=new(dh(g)?Ks:$s)(g,1);y.version=b;let x=o.get(m);x&&t.remove(x),o.set(m,y)}function p(m){let g=o.get(m);if(g){let v=m.index;v!==null&&g.version<v.version&&f(m)}else f(m);return o.get(m)}return{get:c,update:u,getWireframeAttribute:p}}function d1(n,t,e){let i;function s(g){i=g}let o,l;function c(g){o=g.type,l=g.bytesPerElement}function u(g,v){n.drawElements(i,v,o,g*l),e.update(v,i,1)}function f(g,v,M){M!==0&&(n.drawElementsInstanced(i,v,o,g*l,M),e.update(v,i,M))}function p(g,v,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,o,g,0,M);let y=0;for(let x=0;x<M;x++)y+=v[x];e.update(y,i,1)}function m(g,v,M,b){if(M===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<g.length;x++)f(g[x]/l,v[x],b[x]);else{y.multiDrawElementsInstancedWEBGL(i,v,0,o,g,0,b,0,M);let x=0;for(let R=0;R<M;R++)x+=v[R]*b[R];e.update(x,i,1)}}this.setMode=s,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function p1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,c){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=c*(o/3);break;case n.LINES:e.lines+=c*(o/2);break;case n.LINE_STRIP:e.lines+=c*(o-1);break;case n.LINE_LOOP:e.lines+=c*o;break;case n.POINTS:e.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m1(n,t,e){let i=new WeakMap,s=new Ue;function o(l,c,u){let f=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=p!==void 0?p.length:0,g=i.get(c);if(g===void 0||g.count!==m){let P=function(){O.dispose(),i.delete(c),c.removeEventListener("dispose",P)};g!==void 0&&g.texture.dispose();let v=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],R=c.morphAttributes.color||[],I=0;v===!0&&(I=1),M===!0&&(I=2),b===!0&&(I=3);let T=c.attributes.position.count*I,D=1;T>t.maxTextureSize&&(D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let L=new Float32Array(T*D*4*m),O=new qs(L,T,D,m);O.type=ui,O.needsUpdate=!0;let k=I*4;for(let C=0;C<m;C++){let z=y[C],Z=x[C],K=R[C],nt=T*D*4*C;for(let H=0;H<z.count;H++){let Y=H*k;v===!0&&(s.fromBufferAttribute(z,H),L[nt+Y+0]=s.x,L[nt+Y+1]=s.y,L[nt+Y+2]=s.z,L[nt+Y+3]=0),M===!0&&(s.fromBufferAttribute(Z,H),L[nt+Y+4]=s.x,L[nt+Y+5]=s.y,L[nt+Y+6]=s.z,L[nt+Y+7]=0),b===!0&&(s.fromBufferAttribute(K,H),L[nt+Y+8]=s.x,L[nt+Y+9]=s.y,L[nt+Y+10]=s.z,L[nt+Y+11]=K.itemSize===4?s.w:1)}}g={count:m,texture:O,size:new fe(T,D)},i.set(c,g),c.addEventListener("dispose",P)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let v=0;for(let b=0;b<f.length;b++)v+=f[b];let M=c.morphTargetsRelative?1:1-v;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",f)}u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:o}}function g1(n,t,e,i){let s=new WeakMap;function o(u){let f=i.render.frame,p=u.geometry,m=t.get(u,p);if(s.get(m)!==f&&(t.update(m),s.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==f&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let g=u.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return m}function l(){s=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}var gd=new Sn,jf=new eo(1,1),vd=new qs,_d=new Ea,xd=new Qs,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function _s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=Qf[s];if(o===void 0&&(o=new Float32Array(s),Qf[s]=o),t!==0){i.toArray(o,0);for(let l=1,c=0;l!==t;++l)c+=e,n[l].toArray(o,c)}return o}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bl(n,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function v1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function M1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;id.set(i),n.uniformMatrix2fv(this.addr,!1,id),nn(e,i)}}function S1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;nd.set(i),n.uniformMatrix3fv(this.addr,!1,nd),nn(e,i)}}function b1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;ed.set(i),n.uniformMatrix4fv(this.addr,!1,ed),nn(e,i)}}function T1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function w1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function C1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function P1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function R1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function L1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(jf.compareFunction=hh,o=jf):o=gd,e.setTexture2D(t||o,s)}function D1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_d,s)}function N1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||xd,s)}function O1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vd,s)}function F1(n){switch(n){case 5126:return v1;case 35664:return _1;case 35665:return x1;case 35666:return y1;case 35674:return M1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return w1;case 35669:case 35673:return A1;case 5125:return C1;case 36294:return P1;case 36295:return I1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return O1}}function U1(n,t){n.uniform1fv(this.addr,t)}function B1(n,t){let e=_s(t,this.size,2);n.uniform2fv(this.addr,e)}function z1(n,t){let e=_s(t,this.size,3);n.uniform3fv(this.addr,e)}function k1(n,t){let e=_s(t,this.size,4);n.uniform4fv(this.addr,e)}function V1(n,t){let e=_s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function H1(n,t){let e=_s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function G1(n,t){let e=_s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X1(n,t){n.uniform1iv(this.addr,t)}function W1(n,t){n.uniform2iv(this.addr,t)}function Y1(n,t){n.uniform3iv(this.addr,t)}function q1(n,t){n.uniform4iv(this.addr,t)}function Z1(n,t){n.uniform1uiv(this.addr,t)}function J1(n,t){n.uniform2uiv(this.addr,t)}function $1(n,t){n.uniform3uiv(this.addr,t)}function K1(n,t){n.uniform4uiv(this.addr,t)}function j1(n,t,e){let i=this.cache,s=t.length,o=Bl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let l=0;l!==s;++l)e.setTexture2D(t[l]||gd,o[l])}function Q1(n,t,e){let i=this.cache,s=t.length,o=Bl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||_d,o[l])}function tv(n,t,e){let i=this.cache,s=t.length,o=Bl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let l=0;l!==s;++l)e.setTextureCube(t[l]||xd,o[l])}function ev(n,t,e){let i=this.cache,s=t.length,o=Bl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||vd,o[l])}function nv(n){switch(n){case 5126:return U1;case 35664:return B1;case 35665:return z1;case 35666:return k1;case 35674:return V1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return X1;case 35667:case 35671:return W1;case 35668:case 35672:return Y1;case 35669:case 35673:return q1;case 5125:return Z1;case 36294:return J1;case 36295:return $1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}var Th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F1(e.type)}},Eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nv(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,l=s.length;o!==l;++o){let c=s[o];c.setValue(t,e[c.id],i)}}},bh=/(\w+)(\])?(\[|\.)?/g;function rd(n,t){n.seq.push(t),n.map[t.id]=t}function iv(n,t,e){let i=n.name,s=i.length;for(bh.lastIndex=0;;){let o=bh.exec(i),l=bh.lastIndex,c=o[1],u=o[2]==="]",f=o[3];if(u&&(c=c|0),f===void 0||f==="["&&l+2===s){rd(e,f===void 0?new Th(c,n,t):new Eh(c,n,t));break}else{let m=e.map[c];m===void 0&&(m=new wh(c),rd(e,m)),e=m}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(e,s),l=t.getUniformLocation(e,o.name);iv(o,l,this)}}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,l=e.length;o!==l;++o){let c=e[o],u=i[c.id];u.needsUpdate!==!1&&c.setValue(t,u.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let l=t[s];l.id in e&&i.push(l)}return i}};function sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var rv=37297,sv=0;function ov(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=s;l<o;l++){let c=l+1;i.push(`${c===t?">":" "} ${c}: ${e[l]}`)}return i.join(`
`)}var od=new ue;function av(n){Se._getMatrix(od,Se.workingColorSpace,n);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case Gs:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ad(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let c=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+ov(n.getShaderSource(t),c)}else return o}function lv(n,t){let e=av(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cv(n,t){let e;switch(t){case Tf:e="Linear";break;case Ef:e="Reinhard";break;case wf:e="Cineon";break;case $a:e="ACESFilmic";break;case Cf:e="AgX";break;case Pf:e="Neutral";break;case Af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new $;function hv(){Se.getLuminanceCoefficients(Fl);let n=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function fv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),l=o.name,c=1;o.type===n.FLOAT_MAT2&&(c=2),o.type===n.FLOAT_MAT3&&(c=3),o.type===n.FLOAT_MAT4&&(c=4),e[l]={type:o.type,location:n.getAttribLocation(t,l),locationSize:c}}return e}function vo(n){return n!==""}function ld(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(pv,gv)}var mv=new Map;function gv(n,t){let e=de[t];if(e===void 0){let i=mv.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ah(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(n){return n.replace(vv,_v)}function _v(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ud(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ha?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function yv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xr:case yr:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yr:t="ENVMAP_MODE_REFRACTION";break}return t}function Sv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qc:t="ENVMAP_BLENDING_MULTIPLY";break;case Sf:t="ENVMAP_BLENDING_MIX";break;case bf:t="ENVMAP_BLENDING_ADD";break}return t}function bv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Tv(n,t,e,i){let s=n.getContext(),o=e.defines,l=e.vertexShader,c=e.fragmentShader,u=xv(e),f=yv(e),p=Mv(e),m=Sv(e),g=bv(e),v=uv(e),M=fv(o),b=s.createProgram(),y,x,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(vo).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(vo).join(`
`),x.length>0&&(x+=`
`)):(y=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),x=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?de.tonemapping_pars_fragment:"",e.toneMapping!==Un?cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),l=Ah(l),l=ld(l,e),l=cd(l,e),c=Ah(c),c=ld(c,e),c=cd(c,e),l=hd(l),c=hd(c),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let I=R+y+l,T=R+x+c,D=sd(s,s.VERTEX_SHADER,I),L=sd(s,s.FRAGMENT_SHADER,T);s.attachShader(b,D),s.attachShader(b,L),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function O(z){if(n.debug.checkShaderErrors){let Z=s.getProgramInfoLog(b)||"",K=s.getShaderInfoLog(D)||"",nt=s.getShaderInfoLog(L)||"",H=Z.trim(),Y=K.trim(),tt=nt.trim(),G=!0,lt=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,D,L);else{let at=ad(s,D,"vertex"),Mt=ad(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+H+`
`+at+`
`+Mt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(Y===""||tt==="")&&(lt=!1);lt&&(z.diagnostics={runnable:G,programLog:H,vertexShader:{log:Y,prefix:y},fragmentShader:{log:tt,prefix:x}})}s.deleteShader(D),s.deleteShader(L),k=new gs(s,b),P=dv(s,b)}let k;this.getUniforms=function(){return k===void 0&&O(this),k};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(b,rv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=L,this}var Ev=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),l=this._getShaderCacheForMaterial(t);return l.has(s)===!1&&(l.add(s),s.usedTimes++),l.has(o)===!1&&(l.add(o),o.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ph(t),e.set(t,i)),i}},Ph=class{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}};function wv(n,t,e,i,s,o,l){let c=new Js,u=new Ch,f=new Set,p=[],m=s.logarithmicDepthBuffer,g=s.vertexTextures,v=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(P){return f.add(P),P===0?"uv":`uv${P}`}function y(P,C,z,Z,K){let nt=Z.fog,H=K.geometry,Y=P.isMeshStandardMaterial?Z.environment:null,tt=(P.isMeshStandardMaterial?e:t).get(P.envMap||Y),G=tt&&tt.mapping===co?tt.image.height:null,lt=M[P.type];P.precision!==null&&(v=s.getMaxPrecision(P.precision),v!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",v,"instead."));let at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Mt=at!==void 0?at.length:0,Bt=0;H.morphAttributes.position!==void 0&&(Bt=1),H.morphAttributes.normal!==void 0&&(Bt=2),H.morphAttributes.color!==void 0&&(Bt=3);let Zt,$t,re,rt;if(lt){let be=fi[lt];Zt=be.vertexShader,$t=be.fragmentShader}else Zt=P.vertexShader,$t=P.fragmentShader,u.update(P),re=u.getVertexShaderID(P),rt=u.getFragmentShaderID(P);let ht=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),ne=K.isInstancedMesh===!0,Vt=K.isBatchedMesh===!0,ce=!!P.map,sn=!!P.matcap,B=!!tt,Oe=!!P.aoMap,se=!!P.lightMap,Qt=!!P.bumpMap,Nt=!!P.normalMap,Fe=!!P.displacementMap,Ot=!!P.emissiveMap,he=!!P.metalnessMap,Ke=!!P.roughnessMap,Xe=P.anisotropy>0,N=P.clearcoat>0,E=P.dispersion>0,q=P.iridescence>0,it=P.sheen>0,ut=P.transmission>0,et=Xe&&!!P.anisotropyMap,kt=N&&!!P.clearcoatMap,_t=N&&!!P.clearcoatNormalMap,Ut=N&&!!P.clearcoatRoughnessMap,zt=q&&!!P.iridescenceMap,vt=q&&!!P.iridescenceThicknessMap,wt=it&&!!P.sheenColorMap,Kt=it&&!!P.sheenRoughnessMap,Ft=!!P.specularMap,bt=!!P.specularColorMap,oe=!!P.specularIntensityMap,V=ut&&!!P.transmissionMap,gt=ut&&!!P.thicknessMap,yt=!!P.gradientMap,Pt=!!P.alphaMap,ft=P.alphaTest>0,ot=!!P.alphaHash,Lt=!!P.extensions,ie=Un;P.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Re={shaderID:lt,shaderType:P.type,shaderName:P.name,vertexShader:Zt,fragmentShader:$t,defines:P.defines,customVertexShaderID:re,customFragmentShaderID:rt,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:v,batching:Vt,batchingColor:Vt&&K._colorsTexture!==null,instancing:ne,instancingColor:ne&&K.instanceColor!==null,instancingMorph:ne&&K.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:mr,alphaToCoverage:!!P.alphaToCoverage,map:ce,matcap:sn,envMap:B,envMapMode:B&&tt.mapping,envMapCubeUVHeight:G,aoMap:Oe,lightMap:se,bumpMap:Qt,normalMap:Nt,displacementMap:g&&Fe,emissiveMap:Ot,normalMapObjectSpace:Nt&&P.normalMapType===Df,normalMapTangentSpace:Nt&&P.normalMapType===ch,metalnessMap:he,roughnessMap:Ke,anisotropy:Xe,anisotropyMap:et,clearcoat:N,clearcoatMap:kt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Ut,dispersion:E,iridescence:q,iridescenceMap:zt,iridescenceThicknessMap:vt,sheen:it,sheenColorMap:wt,sheenRoughnessMap:Kt,specularMap:Ft,specularColorMap:bt,specularIntensityMap:oe,transmission:ut,transmissionMap:V,thicknessMap:gt,gradientMap:yt,opaque:P.transparent===!1&&P.blending===dr&&P.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ft,alphaHash:ot,combine:P.combine,mapUv:ce&&b(P.map.channel),aoMapUv:Oe&&b(P.aoMap.channel),lightMapUv:se&&b(P.lightMap.channel),bumpMapUv:Qt&&b(P.bumpMap.channel),normalMapUv:Nt&&b(P.normalMap.channel),displacementMapUv:Fe&&b(P.displacementMap.channel),emissiveMapUv:Ot&&b(P.emissiveMap.channel),metalnessMapUv:he&&b(P.metalnessMap.channel),roughnessMapUv:Ke&&b(P.roughnessMap.channel),anisotropyMapUv:et&&b(P.anisotropyMap.channel),clearcoatMapUv:kt&&b(P.clearcoatMap.channel),clearcoatNormalMapUv:_t&&b(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&b(P.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&b(P.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&b(P.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&b(P.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&b(P.sheenRoughnessMap.channel),specularMapUv:Ft&&b(P.specularMap.channel),specularColorMapUv:bt&&b(P.specularColorMap.channel),specularIntensityMapUv:oe&&b(P.specularIntensityMap.channel),transmissionMapUv:V&&b(P.transmissionMap.channel),thicknessMapUv:gt&&b(P.thicknessMap.channel),alphaMapUv:Pt&&b(P.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Nt||Xe),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!H.attributes.uv&&(ce||Pt),fog:!!nt,useFog:P.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:P.flatShading===!0&&P.wireframe===!1,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ct,skinning:K.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Bt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:P.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:ce&&P.map.isVideoTexture===!0&&Se.getTransfer(P.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ot&&P.emissiveMap.isVideoTexture===!0&&Se.getTransfer(P.emissiveMap.colorSpace)===Pe,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===_n,flipSided:P.side===vn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:Lt&&P.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&P.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Re.vertexUv1s=f.has(1),Re.vertexUv2s=f.has(2),Re.vertexUv3s=f.has(3),f.clear(),Re}function x(P){let C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(let z in P.defines)C.push(z),C.push(P.defines[z]);return P.isRawShaderMaterial===!1&&(R(C,P),I(C,P),C.push(n.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function R(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function I(P,C){c.disableAll(),C.supportsVertexTextures&&c.enable(0),C.instancing&&c.enable(1),C.instancingColor&&c.enable(2),C.instancingMorph&&c.enable(3),C.matcap&&c.enable(4),C.envMap&&c.enable(5),C.normalMapObjectSpace&&c.enable(6),C.normalMapTangentSpace&&c.enable(7),C.clearcoat&&c.enable(8),C.iridescence&&c.enable(9),C.alphaTest&&c.enable(10),C.vertexColors&&c.enable(11),C.vertexAlphas&&c.enable(12),C.vertexUv1s&&c.enable(13),C.vertexUv2s&&c.enable(14),C.vertexUv3s&&c.enable(15),C.vertexTangents&&c.enable(16),C.anisotropy&&c.enable(17),C.alphaHash&&c.enable(18),C.batching&&c.enable(19),C.dispersion&&c.enable(20),C.batchingColor&&c.enable(21),C.gradientMap&&c.enable(22),P.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reversedDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.decodeVideoTextureEmissive&&c.enable(20),C.alphaToCoverage&&c.enable(21),P.push(c.mask)}function T(P){let C=M[P.type],z;if(C){let Z=fi[C];z=Xf.clone(Z.uniforms)}else z=P.uniforms;return z}function D(P,C){let z;for(let Z=0,K=p.length;Z<K;Z++){let nt=p[Z];if(nt.cacheKey===C){z=nt,++z.usedTimes;break}}return z===void 0&&(z=new Tv(n,C,P,o),p.push(z)),z}function L(P){if(--P.usedTimes===0){let C=p.indexOf(P);p[C]=p[p.length-1],p.pop(),P.destroy()}}function O(P){u.remove(P)}function k(){u.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:T,acquireProgram:D,releaseProgram:L,releaseShaderCache:O,programs:p,dispose:k}}function Av(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let c=n.get(l);return c===void 0&&(c={},n.set(l,c)),c}function i(l){n.delete(l)}function s(l,c,u){n.get(l)[c]=u}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Cv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dd(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function l(m,g,v,M,b,y){let x=n[t];return x===void 0?(x={id:m.id,object:m,geometry:g,material:v,groupOrder:M,renderOrder:m.renderOrder,z:b,group:y},n[t]=x):(x.id=m.id,x.object=m,x.geometry=g,x.material=v,x.groupOrder=M,x.renderOrder=m.renderOrder,x.z=b,x.group=y),t++,x}function c(m,g,v,M,b,y){let x=l(m,g,v,M,b,y);v.transmission>0?i.push(x):v.transparent===!0?s.push(x):e.push(x)}function u(m,g,v,M,b,y){let x=l(m,g,v,M,b,y);v.transmission>0?i.unshift(x):v.transparent===!0?s.unshift(x):e.unshift(x)}function f(m,g){e.length>1&&e.sort(m||Cv),i.length>1&&i.sort(g||fd),s.length>1&&s.sort(g||fd)}function p(){for(let m=t,g=n.length;m<g;m++){let v=n[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:c,unshift:u,finish:p,sort:f}}function Pv(){let n=new WeakMap;function t(i,s){let o=n.get(i),l;return o===void 0?(l=new dd,n.set(i,[l])):s>=o.length?(l=new dd,o.push(l)):l=o[s],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new ee};break;case"SpotLight":e={position:new $,direction:new $,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function Rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Lv=0;function Dv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nv(n){let t=new Iv,e=Rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new $);let s=new $,o=new qe,l=new qe;function c(f){let p=0,m=0,g=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let v=0,M=0,b=0,y=0,x=0,R=0,I=0,T=0,D=0,L=0,O=0;f.sort(Dv);for(let P=0,C=f.length;P<C;P++){let z=f[P],Z=z.color,K=z.intensity,nt=z.distance,H=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)p+=Z.r*K,m+=Z.g*K,g+=Z.b*K;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(z.sh.coefficients[Y],K);O++}else if(z.isDirectionalLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let tt=z.shadow,G=e.get(z);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,i.directionalShadow[v]=G,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=z.shadow.matrix,R++}i.directional[v]=Y,v++}else if(z.isSpotLight){let Y=t.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(Z).multiplyScalar(K),Y.distance=nt,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,i.spot[b]=Y;let tt=z.shadow;if(z.map&&(i.spotLightMap[D]=z.map,D++,tt.updateMatrices(z),z.castShadow&&L++),i.spotLightMatrix[b]=tt.matrix,z.castShadow){let G=e.get(z);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,i.spotShadow[b]=G,i.spotShadowMap[b]=H,T++}b++}else if(z.isRectAreaLight){let Y=t.get(z);Y.color.copy(Z).multiplyScalar(K),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),i.rectArea[y]=Y,y++}else if(z.isPointLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){let tt=z.shadow,G=e.get(z);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,i.pointShadow[M]=G,i.pointShadowMap[M]=H,i.pointShadowMatrix[M]=z.shadow.matrix,I++}i.point[M]=Y,M++}else if(z.isHemisphereLight){let Y=t.get(z);Y.skyColor.copy(z.color).multiplyScalar(K),Y.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[x]=Y,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=g;let k=i.hash;(k.directionalLength!==v||k.pointLength!==M||k.spotLength!==b||k.rectAreaLength!==y||k.hemiLength!==x||k.numDirectionalShadows!==R||k.numPointShadows!==I||k.numSpotShadows!==T||k.numSpotMaps!==D||k.numLightProbes!==O)&&(i.directional.length=v,i.spot.length=b,i.rectArea.length=y,i.point.length=M,i.hemi.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=T+D-L,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=O,k.directionalLength=v,k.pointLength=M,k.spotLength=b,k.rectAreaLength=y,k.hemiLength=x,k.numDirectionalShadows=R,k.numPointShadows=I,k.numSpotShadows=T,k.numSpotMaps=D,k.numLightProbes=O,i.version=Lv++)}function u(f,p){let m=0,g=0,v=0,M=0,b=0,y=p.matrixWorldInverse;for(let x=0,R=f.length;x<R;x++){let I=f[x];if(I.isDirectionalLight){let T=i.directional[m];T.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(y),m++}else if(I.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(y),v++}else if(I.isRectAreaLight){let T=i.rectArea[M];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(y),l.identity(),o.copy(I.matrixWorld),o.premultiply(y),l.extractRotation(o),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),T.halfWidth.applyMatrix4(l),T.halfHeight.applyMatrix4(l),M++}else if(I.isPointLight){let T=i.point[g];T.position.setFromMatrixPosition(I.matrixWorld),T.position.applyMatrix4(y),g++}else if(I.isHemisphereLight){let T=i.hemi[b];T.direction.setFromMatrixPosition(I.matrixWorld),T.direction.transformDirection(y),b++}}}return{setup:c,setupView:u,state:i}}function pd(n){let t=new Nv(n),e=[],i=[];function s(p){f.camera=p,e.length=0,i.length=0}function o(p){e.push(p)}function l(p){i.push(p)}function c(){t.setup(e)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function Ov(n){let t=new WeakMap;function e(s,o=0){let l=t.get(s),c;return l===void 0?(c=new pd(n),t.set(s,[c])):o>=l.length?(c=new pd(n),l.push(c)):c=l[o],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bv(n,t,e){let i=new os,s=new fe,o=new fe,l=new Ue,c=new Pa({depthPacking:Lf}),u=new Ia,f={},p=e.maxTextureSize,m={[Ti]:vn,[vn]:Ti,[_n]:_n},g=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Fv,fragmentShader:Uv}),v=g.clone();v.defines.HORIZONTAL_PASS=1;let M=new gn;M.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ve(M,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$c;let x=this.type;this.render=function(L,O,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;let P=n.getRenderTarget(),C=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Ci),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let K=x!==ci&&this.type===ci,nt=x===ci&&this.type!==ci;for(let H=0,Y=L.length;H<Y;H++){let tt=L[H],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let lt=G.getFrameExtents();if(s.multiply(lt),o.copy(G.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(o.x=Math.floor(p/lt.x),s.x=o.x*lt.x,G.mapSize.x=o.x),s.y>p&&(o.y=Math.floor(p/lt.y),s.y=o.y*lt.y,G.mapSize.y=o.y)),G.map===null||K===!0||nt===!0){let Mt=this.type!==ci?{minFilter:Fn,magFilter:Fn}:{};G.map!==null&&G.map.dispose(),G.map=new Cn(s.x,s.y,Mt),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let at=G.getViewportCount();for(let Mt=0;Mt<at;Mt++){let Bt=G.getViewport(Mt);l.set(o.x*Bt.x,o.y*Bt.y,o.x*Bt.z,o.y*Bt.w),Z.viewport(l),G.updateMatrices(tt,Mt),i=G.getFrustum(),T(O,k,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===ci&&R(G,k),G.needsUpdate=!1}x=this.type,y.needsUpdate=!1,n.setRenderTarget(P,C,z)};function R(L,O){let k=t.update(b);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,v.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Cn(s.x,s.y)),g.uniforms.shadow_pass.value=L.map.texture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(O,null,k,g,b,null),v.uniforms.shadow_pass.value=L.mapPass.texture,v.uniforms.resolution.value=L.mapSize,v.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(O,null,k,v,b,null)}function I(L,O,k,P){let C=null,z=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(z!==void 0)C=z;else if(C=k.isPointLight===!0?u:c,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let Z=C.uuid,K=O.uuid,nt=f[Z];nt===void 0&&(nt={},f[Z]=nt);let H=nt[K];H===void 0&&(H=C.clone(),nt[K]=H,O.addEventListener("dispose",D)),C=H}if(C.visible=O.visible,C.wireframe=O.wireframe,P===ci?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:m[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,k.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let Z=n.properties.get(C);Z.light=k}return C}function T(L,O,k,P,C){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&C===ci)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);let K=t.update(L),nt=L.material;if(Array.isArray(nt)){let H=K.groups;for(let Y=0,tt=H.length;Y<tt;Y++){let G=H[Y],lt=nt[G.materialIndex];if(lt&&lt.visible){let at=I(L,lt,P,C);L.onBeforeShadow(n,L,O,k,K,at,G),n.renderBufferDirect(k,null,K,at,L,G),L.onAfterShadow(n,L,O,k,K,at,G)}}}else if(nt.visible){let H=I(L,nt,P,C);L.onBeforeShadow(n,L,O,k,K,H,null),n.renderBufferDirect(k,null,K,H,L,null),L.onAfterShadow(n,L,O,k,K,H,null)}}let Z=L.children;for(let K=0,nt=Z.length;K<nt;K++)T(Z[K],O,k,P,C)}function D(L){L.target.removeEventListener("dispose",D);for(let k in f){let P=f[k],C=L.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}var zv={[Ga]:Xa,[Wa]:Za,[Ya]:Ja,[pr]:qa,[Xa]:Ga,[Za]:Wa,[Ja]:Ya,[qa]:pr};function kv(n,t){function e(){let V=!1,gt=new Ue,yt=null,Pt=new Ue(0,0,0,0);return{setMask:function(ft){yt!==ft&&!V&&(n.colorMask(ft,ft,ft,ft),yt=ft)},setLocked:function(ft){V=ft},setClear:function(ft,ot,Lt,ie,Re){Re===!0&&(ft*=ie,ot*=ie,Lt*=ie),gt.set(ft,ot,Lt,ie),Pt.equals(gt)===!1&&(n.clearColor(ft,ot,Lt,ie),Pt.copy(gt))},reset:function(){V=!1,yt=null,Pt.set(-1,0,0,0)}}}function i(){let V=!1,gt=!1,yt=null,Pt=null,ft=null;return{setReversed:function(ot){if(gt!==ot){let Lt=t.get("EXT_clip_control");ot?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),gt=ot;let ie=ft;ft=null,this.setClear(ie)}},getReversed:function(){return gt},setTest:function(ot){ot?ht(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(ot){yt!==ot&&!V&&(n.depthMask(ot),yt=ot)},setFunc:function(ot){if(gt&&(ot=zv[ot]),Pt!==ot){switch(ot){case Ga:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Ya:n.depthFunc(n.EQUAL);break;case qa:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case Ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=ot}},setLocked:function(ot){V=ot},setClear:function(ot){ft!==ot&&(gt&&(ot=1-ot),n.clearDepth(ot),ft=ot)},reset:function(){V=!1,yt=null,Pt=null,ft=null,gt=!1}}}function s(){let V=!1,gt=null,yt=null,Pt=null,ft=null,ot=null,Lt=null,ie=null,Re=null;return{setTest:function(be){V||(be?ht(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(be){gt!==be&&!V&&(n.stencilMask(be),gt=be)},setFunc:function(be,Yn,Nn){(yt!==be||Pt!==Yn||ft!==Nn)&&(n.stencilFunc(be,Yn,Nn),yt=be,Pt=Yn,ft=Nn)},setOp:function(be,Yn,Nn){(ot!==be||Lt!==Yn||ie!==Nn)&&(n.stencilOp(be,Yn,Nn),ot=be,Lt=Yn,ie=Nn)},setLocked:function(be){V=be},setClear:function(be){Re!==be&&(n.clearStencil(be),Re=be)},reset:function(){V=!1,gt=null,yt=null,Pt=null,ft=null,ot=null,Lt=null,ie=null,Re=null}}}let o=new e,l=new i,c=new s,u=new WeakMap,f=new WeakMap,p={},m={},g=new WeakMap,v=[],M=null,b=!1,y=null,x=null,R=null,I=null,T=null,D=null,L=null,O=new ee(0,0,0),k=0,P=!1,C=null,z=null,Z=null,K=null,nt=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,tt=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=tt>=2);let lt=null,at={},Mt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),Zt=new Ue().fromArray(Mt),$t=new Ue().fromArray(Bt);function re(V,gt,yt,Pt){let ft=new Uint8Array(4),ot=n.createTexture();n.bindTexture(V,ot),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<yt;Lt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(gt+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ot}let rt={};rt[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ht(n.DEPTH_TEST),l.setFunc(pr),Qt(!1),Nt(Jc),ht(n.CULL_FACE),Oe(Ci);function ht(V){p[V]!==!0&&(n.enable(V),p[V]=!0)}function Ct(V){p[V]!==!1&&(n.disable(V),p[V]=!1)}function ne(V,gt){return m[V]!==gt?(n.bindFramebuffer(V,gt),m[V]=gt,V===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=gt),V===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Vt(V,gt){let yt=v,Pt=!1;if(V){yt=g.get(gt),yt===void 0&&(yt=[],g.set(gt,yt));let ft=V.textures;if(yt.length!==ft.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Lt=ft.length;ot<Lt;ot++)yt[ot]=n.COLOR_ATTACHMENT0+ot;yt.length=ft.length,Pt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(yt)}function ce(V){return M!==V?(n.useProgram(V),M=V,!0):!1}let sn={[Wi]:n.FUNC_ADD,[sf]:n.FUNC_SUBTRACT,[of]:n.FUNC_REVERSE_SUBTRACT};sn[af]=n.MIN,sn[lf]=n.MAX;let B={[cf]:n.ZERO,[hf]:n.ONE,[uf]:n.SRC_COLOR,[_a]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[mf]:n.DST_COLOR,[df]:n.DST_ALPHA,[ff]:n.ONE_MINUS_SRC_COLOR,[xa]:n.ONE_MINUS_SRC_ALPHA,[gf]:n.ONE_MINUS_DST_COLOR,[pf]:n.ONE_MINUS_DST_ALPHA,[_f]:n.CONSTANT_COLOR,[xf]:n.ONE_MINUS_CONSTANT_COLOR,[yf]:n.CONSTANT_ALPHA,[Mf]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(V,gt,yt,Pt,ft,ot,Lt,ie,Re,be){if(V===Ci){b===!0&&(Ct(n.BLEND),b=!1);return}if(b===!1&&(ht(n.BLEND),b=!0),V!==rf){if(V!==y||be!==P){if((x!==Wi||T!==Wi)&&(n.blendEquation(n.FUNC_ADD),x=Wi,T=Wi),be)switch(V){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}R=null,I=null,D=null,L=null,O.set(0,0,0),k=0,y=V,P=be}return}ft=ft||gt,ot=ot||yt,Lt=Lt||Pt,(gt!==x||ft!==T)&&(n.blendEquationSeparate(sn[gt],sn[ft]),x=gt,T=ft),(yt!==R||Pt!==I||ot!==D||Lt!==L)&&(n.blendFuncSeparate(B[yt],B[Pt],B[ot],B[Lt]),R=yt,I=Pt,D=ot,L=Lt),(ie.equals(O)===!1||Re!==k)&&(n.blendColor(ie.r,ie.g,ie.b,Re),O.copy(ie),k=Re),y=V,P=!1}function se(V,gt){V.side===_n?Ct(n.CULL_FACE):ht(n.CULL_FACE);let yt=V.side===vn;gt&&(yt=!yt),Qt(yt),V.blending===dr&&V.transparent===!1?Oe(Ci):Oe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),o.setMask(V.colorWrite);let Pt=V.stencilWrite;c.setTest(Pt),Pt&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(V){C!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),C=V)}function Nt(V){V!==ef?(ht(n.CULL_FACE),V!==z&&(V===Jc?n.cullFace(n.BACK):V===nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),z=V}function Fe(V){V!==Z&&(Y&&n.lineWidth(V),Z=V)}function Ot(V,gt,yt){V?(ht(n.POLYGON_OFFSET_FILL),(K!==gt||nt!==yt)&&(n.polygonOffset(gt,yt),K=gt,nt=yt)):Ct(n.POLYGON_OFFSET_FILL)}function he(V){V?ht(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function Ke(V){V===void 0&&(V=n.TEXTURE0+H-1),lt!==V&&(n.activeTexture(V),lt=V)}function Xe(V,gt,yt){yt===void 0&&(lt===null?yt=n.TEXTURE0+H-1:yt=lt);let Pt=at[yt];Pt===void 0&&(Pt={type:void 0,texture:void 0},at[yt]=Pt),(Pt.type!==V||Pt.texture!==gt)&&(lt!==yt&&(n.activeTexture(yt),lt=yt),n.bindTexture(V,gt||rt[V]),Pt.type=V,Pt.texture=gt)}function N(){let V=at[lt];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(V){Zt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Zt.copy(V))}function Kt(V){$t.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),$t.copy(V))}function Ft(V,gt){let yt=f.get(gt);yt===void 0&&(yt=new WeakMap,f.set(gt,yt));let Pt=yt.get(V);Pt===void 0&&(Pt=n.getUniformBlockIndex(gt,V.name),yt.set(V,Pt))}function bt(V,gt){let Pt=f.get(gt).get(V);u.get(gt)!==Pt&&(n.uniformBlockBinding(gt,Pt,V.__bindingPointIndex),u.set(gt,Pt))}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},lt=null,at={},m={},g=new WeakMap,v=[],M=null,b=!1,y=null,x=null,R=null,I=null,T=null,D=null,L=null,O=new ee(0,0,0),k=0,P=!1,C=null,z=null,Z=null,K=null,nt=null,Zt.set(0,0,n.canvas.width,n.canvas.height),$t.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ht,disable:Ct,bindFramebuffer:ne,drawBuffers:Vt,useProgram:ce,setBlending:Oe,setMaterial:se,setFlipSided:Qt,setCullFace:Nt,setLineWidth:Fe,setPolygonOffset:Ot,setScissorTest:he,activeTexture:Ke,bindTexture:Xe,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:zt,texImage3D:vt,updateUBOMapping:Ft,uniformBlockBinding:bt,texStorage2D:_t,texStorage3D:Ut,texSubImage2D:it,texSubImage3D:ut,compressedTexSubImage2D:et,compressedTexSubImage3D:kt,scissor:wt,viewport:Kt,reset:oe}}function Vv(n,t,e,i,s,o,l){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new fe,p=new WeakMap,m,g=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,E){return v?new OffscreenCanvas(N,E):Ys("canvas")}function b(N,E,q){let it=1,ut=Xe(N);if((ut.width>q||ut.height>q)&&(it=q/Math.max(ut.width,ut.height)),it<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let et=Math.floor(it*ut.width),kt=Math.floor(it*ut.height);m===void 0&&(m=M(et,kt));let _t=E?M(et,kt):m;return _t.width=et,_t.height=kt,_t.getContext("2d").drawImage(N,0,0,et,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+et+"x"+kt+")."),_t}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function y(N){return N.generateMipmaps}function x(N){n.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(N,E,q,it,ut=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let et=E;if(E===n.RED&&(q===n.FLOAT&&(et=n.R32F),q===n.HALF_FLOAT&&(et=n.R16F),q===n.UNSIGNED_BYTE&&(et=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.R8UI),q===n.UNSIGNED_SHORT&&(et=n.R16UI),q===n.UNSIGNED_INT&&(et=n.R32UI),q===n.BYTE&&(et=n.R8I),q===n.SHORT&&(et=n.R16I),q===n.INT&&(et=n.R32I)),E===n.RG&&(q===n.FLOAT&&(et=n.RG32F),q===n.HALF_FLOAT&&(et=n.RG16F),q===n.UNSIGNED_BYTE&&(et=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RG8UI),q===n.UNSIGNED_SHORT&&(et=n.RG16UI),q===n.UNSIGNED_INT&&(et=n.RG32UI),q===n.BYTE&&(et=n.RG8I),q===n.SHORT&&(et=n.RG16I),q===n.INT&&(et=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGB8UI),q===n.UNSIGNED_SHORT&&(et=n.RGB16UI),q===n.UNSIGNED_INT&&(et=n.RGB32UI),q===n.BYTE&&(et=n.RGB8I),q===n.SHORT&&(et=n.RGB16I),q===n.INT&&(et=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),q===n.UNSIGNED_INT&&(et=n.RGBA32UI),q===n.BYTE&&(et=n.RGBA8I),q===n.SHORT&&(et=n.RGBA16I),q===n.INT&&(et=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),E===n.RGBA){let kt=ut?Gs:Se.getTransfer(it);q===n.FLOAT&&(et=n.RGBA32F),q===n.HALF_FLOAT&&(et=n.RGBA16F),q===n.UNSIGNED_BYTE&&(et=kt===Pe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function T(N,E){let q;return N?E===null||E===Ki||E===fs?q=n.DEPTH24_STENCIL8:E===ui?q=n.DEPTH32F_STENCIL8:E===hs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===fs?q=n.DEPTH_COMPONENT24:E===ui?q=n.DEPTH_COMPONENT32F:E===hs&&(q=n.DEPTH_COMPONENT16),q}function D(N,E){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Fn&&N.minFilter!==Kn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function L(N){let E=N.target;E.removeEventListener("dispose",L),k(E),E.isVideoTexture&&p.delete(E)}function O(N){let E=N.target;E.removeEventListener("dispose",O),C(E)}function k(N){let E=i.get(N);if(E.__webglInit===void 0)return;let q=N.source,it=g.get(q);if(it){let ut=it[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&P(N),Object.keys(it).length===0&&g.delete(q)}i.remove(N)}function P(N){let E=i.get(N);n.deleteTexture(E.__webglTexture);let q=N.source,it=g.get(q);delete it[E.__cacheKey],l.memory.textures--}function C(N){let E=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let ut=0;ut<E.__webglFramebuffer[it].length;ut++)n.deleteFramebuffer(E.__webglFramebuffer[it][ut]);else n.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)n.deleteFramebuffer(E.__webglFramebuffer[it]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=N.textures;for(let it=0,ut=q.length;it<ut;it++){let et=i.get(q[it]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),l.memory.textures--),i.remove(q[it])}i.remove(N)}let z=0;function Z(){z=0}function K(){let N=z;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),z+=1,N}function nt(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function H(N,E){let q=i.get(N);if(N.isVideoTexture&&he(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let it=N.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(q,N,E);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function Y(N,E){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){rt(q,N,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function tt(N,E){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){rt(q,N,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function G(N,E){let q=i.get(N);if(N.version>0&&q.__version!==N.version){ht(q,N,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let lt={[ya]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Ma]:n.MIRRORED_REPEAT},at={[Fn]:n.NEAREST,[If]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},Mt={[Nf]:n.NEVER,[kf]:n.ALWAYS,[Of]:n.LESS,[hh]:n.LEQUAL,[Ff]:n.EQUAL,[zf]:n.GEQUAL,[Uf]:n.GREATER,[Bf]:n.NOTEQUAL};function Bt(N,E){if(E.type===ui&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Kn||E.magFilter===Qa||E.magFilter===ho||E.magFilter===hi||E.minFilter===Kn||E.minFilter===Qa||E.minFilter===ho||E.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,lt[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,lt[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,lt[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,at[E.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,at[E.minFilter]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Mt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fn||E.minFilter!==ho&&E.minFilter!==hi||E.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Zt(N,E){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",L));let it=E.source,ut=g.get(it);ut===void 0&&(ut={},g.set(it,ut));let et=nt(E);if(et!==N.__cacheKey){ut[et]===void 0&&(ut[et]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,q=!0),ut[et].usedTimes++;let kt=ut[N.__cacheKey];kt!==void 0&&(ut[N.__cacheKey].usedTimes--,kt.usedTimes===0&&P(E)),N.__cacheKey=et,N.__webglTexture=ut[et].texture}return q}function $t(N,E,q){return Math.floor(Math.floor(N/q)/E)}function re(N,E,q,it){let et=N.updateRanges;if(et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,it,E.data);else{et.sort((vt,wt)=>vt.start-wt.start);let kt=0;for(let vt=1;vt<et.length;vt++){let wt=et[kt],Kt=et[vt],Ft=wt.start+wt.count,bt=$t(Kt.start,E.width,4),oe=$t(wt.start,E.width,4);Kt.start<=Ft+1&&bt===oe&&$t(Kt.start+Kt.count-1,E.width,4)===bt?wt.count=Math.max(wt.count,Kt.start+Kt.count-wt.start):(++kt,et[kt]=Kt)}et.length=kt+1;let _t=n.getParameter(n.UNPACK_ROW_LENGTH),Ut=n.getParameter(n.UNPACK_SKIP_PIXELS),zt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let vt=0,wt=et.length;vt<wt;vt++){let Kt=et[vt],Ft=Math.floor(Kt.start/4),bt=Math.ceil(Kt.count/4),oe=Ft%E.width,V=Math.floor(Ft/E.width),gt=bt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,oe,V,gt,yt,q,it,E.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,zt)}}function rt(N,E,q){let it=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=n.TEXTURE_3D);let ut=Zt(N,E),et=E.source;e.bindTexture(it,N.__webglTexture,n.TEXTURE0+q);let kt=i.get(et);if(et.version!==kt.__version||ut===!0){e.activeTexture(n.TEXTURE0+q);let _t=Se.getPrimaries(Se.workingColorSpace),Ut=E.colorSpace===zn?null:Se.getPrimaries(E.colorSpace),zt=E.colorSpace===zn||_t===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let vt=b(E.image,!1,s.maxTextureSize);vt=Ke(E,vt);let wt=o.convert(E.format,E.colorSpace),Kt=o.convert(E.type),Ft=I(E.internalFormat,wt,Kt,E.colorSpace,E.isVideoTexture);Bt(it,E);let bt,oe=E.mipmaps,V=E.isVideoTexture!==!0,gt=kt.__version===void 0||ut===!0,yt=et.dataReady,Pt=D(E,vt);if(E.isDepthTexture)Ft=T(E.format===ds,E.type),gt&&(V?e.texStorage2D(n.TEXTURE_2D,1,Ft,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,vt.width,vt.height,0,wt,Kt,null));else if(E.isDataTexture)if(oe.length>0){V&&gt&&e.texStorage2D(n.TEXTURE_2D,Pt,Ft,oe[0].width,oe[0].height);for(let ft=0,ot=oe.length;ft<ot;ft++)bt=oe[ft],V?yt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,bt.width,bt.height,wt,Kt,bt.data):e.texImage2D(n.TEXTURE_2D,ft,Ft,bt.width,bt.height,0,wt,Kt,bt.data);E.generateMipmaps=!1}else V?(gt&&e.texStorage2D(n.TEXTURE_2D,Pt,Ft,vt.width,vt.height),yt&&re(E,vt,wt,Kt)):e.texImage2D(n.TEXTURE_2D,0,Ft,vt.width,vt.height,0,wt,Kt,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Ft,oe[0].width,oe[0].height,vt.depth);for(let ft=0,ot=oe.length;ft<ot;ft++)if(bt=oe[ft],E.format!==Bn)if(wt!==null)if(V){if(yt)if(E.layerUpdates.size>0){let Lt=vh(bt.width,bt.height,E.format,E.type);for(let ie of E.layerUpdates){let Re=bt.data.subarray(ie*Lt/bt.data.BYTES_PER_ELEMENT,(ie+1)*Lt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,ie,bt.width,bt.height,1,wt,Re)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,vt.depth,wt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Ft,bt.width,bt.height,vt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,bt.width,bt.height,vt.depth,wt,Kt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Ft,bt.width,bt.height,vt.depth,0,wt,Kt,bt.data)}else{V&&gt&&e.texStorage2D(n.TEXTURE_2D,Pt,Ft,oe[0].width,oe[0].height);for(let ft=0,ot=oe.length;ft<ot;ft++)bt=oe[ft],E.format!==Bn?wt!==null?V?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,bt.width,bt.height,wt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?yt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,bt.width,bt.height,wt,Kt,bt.data):e.texImage2D(n.TEXTURE_2D,ft,Ft,bt.width,bt.height,0,wt,Kt,bt.data)}else if(E.isDataArrayTexture)if(V){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Ft,vt.width,vt.height,vt.depth),yt)if(E.layerUpdates.size>0){let ft=vh(vt.width,vt.height,E.format,E.type);for(let ot of E.layerUpdates){let Lt=vt.data.subarray(ot*ft/vt.data.BYTES_PER_ELEMENT,(ot+1)*ft/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,vt.width,vt.height,1,wt,Kt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,wt,Kt,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,vt.width,vt.height,vt.depth,0,wt,Kt,vt.data);else if(E.isData3DTexture)V?(gt&&e.texStorage3D(n.TEXTURE_3D,Pt,Ft,vt.width,vt.height,vt.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,wt,Kt,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,vt.width,vt.height,vt.depth,0,wt,Kt,vt.data);else if(E.isFramebufferTexture){if(gt)if(V)e.texStorage2D(n.TEXTURE_2D,Pt,Ft,vt.width,vt.height);else{let ft=vt.width,ot=vt.height;for(let Lt=0;Lt<Pt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Ft,ft,ot,0,wt,Kt,null),ft>>=1,ot>>=1}}else if(oe.length>0){if(V&&gt){let ft=Xe(oe[0]);e.texStorage2D(n.TEXTURE_2D,Pt,Ft,ft.width,ft.height)}for(let ft=0,ot=oe.length;ft<ot;ft++)bt=oe[ft],V?yt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt,Kt,bt):e.texImage2D(n.TEXTURE_2D,ft,Ft,wt,Kt,bt);E.generateMipmaps=!1}else if(V){if(gt){let ft=Xe(vt);e.texStorage2D(n.TEXTURE_2D,Pt,Ft,ft.width,ft.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Kt,vt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,wt,Kt,vt);y(E)&&x(it),kt.__version=et.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ht(N,E,q){if(E.image.length!==6)return;let it=Zt(N,E),ut=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+q);let et=i.get(ut);if(ut.version!==et.__version||it===!0){e.activeTexture(n.TEXTURE0+q);let kt=Se.getPrimaries(Se.workingColorSpace),_t=E.colorSpace===zn?null:Se.getPrimaries(E.colorSpace),Ut=E.colorSpace===zn||kt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let zt=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let ot=0;ot<6;ot++)!zt&&!vt?wt[ot]=b(E.image[ot],!0,s.maxCubemapSize):wt[ot]=vt?E.image[ot].image:E.image[ot],wt[ot]=Ke(E,wt[ot]);let Kt=wt[0],Ft=o.convert(E.format,E.colorSpace),bt=o.convert(E.type),oe=I(E.internalFormat,Ft,bt,E.colorSpace),V=E.isVideoTexture!==!0,gt=et.__version===void 0||it===!0,yt=ut.dataReady,Pt=D(E,Kt);Bt(n.TEXTURE_CUBE_MAP,E);let ft;if(zt){V&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,oe,Kt.width,Kt.height);for(let ot=0;ot<6;ot++){ft=wt[ot].mipmaps;for(let Lt=0;Lt<ft.length;Lt++){let ie=ft[Lt];E.format!==Bn?Ft!==null?V?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,ie.width,ie.height,Ft,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,oe,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,ie.width,ie.height,Ft,bt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,oe,ie.width,ie.height,0,Ft,bt,ie.data)}}}else{if(ft=E.mipmaps,V&&gt){ft.length>0&&Pt++;let ot=Xe(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,oe,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(vt){V?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,wt[ot].width,wt[ot].height,Ft,bt,wt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,oe,wt[ot].width,wt[ot].height,0,Ft,bt,wt[ot].data);for(let Lt=0;Lt<ft.length;Lt++){let Re=ft[Lt].image[ot].image;V?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,Re.width,Re.height,Ft,bt,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,oe,Re.width,Re.height,0,Ft,bt,Re.data)}}else{V?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ft,bt,wt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,oe,Ft,bt,wt[ot]);for(let Lt=0;Lt<ft.length;Lt++){let ie=ft[Lt];V?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,Ft,bt,ie.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,oe,Ft,bt,ie.image[ot])}}}y(E)&&x(n.TEXTURE_CUBE_MAP),et.__version=ut.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ct(N,E,q,it,ut,et){let kt=o.convert(q.format,q.colorSpace),_t=o.convert(q.type),Ut=I(q.internalFormat,kt,_t,q.colorSpace),zt=i.get(E),vt=i.get(q);if(vt.__renderTarget=E,!zt.__hasExternalTextures){let wt=Math.max(1,E.width>>et),Kt=Math.max(1,E.height>>et);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,et,Ut,wt,Kt,E.depth,0,kt,_t,null):e.texImage2D(ut,et,Ut,wt,Kt,0,kt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Ot(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ut,vt.__webglTexture,0,Fe(E)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ut,vt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(N,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let it=E.depthTexture,ut=it&&it.isDepthTexture?it.type:null,et=T(E.stencilBuffer,ut),kt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=Fe(E);Ot(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,et,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,et,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,et,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,N)}else{let it=E.textures;for(let ut=0;ut<it.length;ut++){let et=it[ut],kt=o.convert(et.format,et.colorSpace),_t=o.convert(et.type),Ut=I(et.internalFormat,kt,_t,et.colorSpace),zt=Fe(E);q&&Ot(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Ut,E.width,E.height):Ot(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,Ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let ut=it.__webglTexture,et=Fe(E);if(E.depthTexture.format===ns)Ot(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(E.depthTexture.format===ds)Ot(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function ce(N){let E=i.get(N),q=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let it=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",ut)};it.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=it}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let it=N.texture.mipmaps;it&&it.length>0?Vt(E.__webglFramebuffer[0],N):Vt(E.__webglFramebuffer,N)}else if(q){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=n.createRenderbuffer(),ne(E.__webglDepthbuffer[it],N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,et)}}else{let it=N.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ne(E.__webglDepthbuffer,N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,et)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(N,E,q){let it=i.get(N);E!==void 0&&Ct(it.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ce(N)}function B(N){let E=N.texture,q=i.get(N),it=i.get(E);N.addEventListener("dispose",O);let ut=N.textures,et=N.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=E.version,l.memory.textures++),et){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let Ut=0;Ut<E.mipmaps.length;Ut++)q.__webglFramebuffer[_t][Ut]=n.createFramebuffer()}else q.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)q.__webglFramebuffer[_t]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(kt)for(let _t=0,Ut=ut.length;_t<Ut;_t++){let zt=i.get(ut[_t]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),l.memory.textures++)}if(N.samples>0&&Ot(N)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<ut.length;_t++){let Ut=ut[_t];q.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let zt=o.convert(Ut.format,Ut.colorSpace),vt=o.convert(Ut.type),wt=I(Ut.internalFormat,zt,vt,Ut.colorSpace,N.isXRRenderTarget===!0),Kt=Fe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,wt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,E);for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ut=0;Ut<E.mipmaps.length;Ut++)Ct(q.__webglFramebuffer[_t][Ut],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ut);else Ct(q.__webglFramebuffer[_t],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);y(E)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let _t=0,Ut=ut.length;_t<Ut;_t++){let zt=ut[_t],vt=i.get(zt),wt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,vt.__webglTexture),Bt(wt,zt),Ct(q.__webglFramebuffer,N,zt,n.COLOR_ATTACHMENT0+_t,wt,0),y(zt)&&x(wt)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_t=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,it.__webglTexture),Bt(_t,E),E.mipmaps&&E.mipmaps.length>0)for(let Ut=0;Ut<E.mipmaps.length;Ut++)Ct(q.__webglFramebuffer[Ut],N,E,n.COLOR_ATTACHMENT0,_t,Ut);else Ct(q.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,_t,0);y(E)&&x(_t),e.unbindTexture()}N.depthBuffer&&ce(N)}function Oe(N){let E=N.textures;for(let q=0,it=E.length;q<it;q++){let ut=E[q];if(y(ut)){let et=R(N),kt=i.get(ut).__webglTexture;e.bindTexture(et,kt),x(et),e.unbindTexture()}}}let se=[],Qt=[];function Nt(N){if(N.samples>0){if(Ot(N)===!1){let E=N.textures,q=N.width,it=N.height,ut=n.COLOR_BUFFER_BIT,et=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(N),_t=E.length>1;if(_t)for(let zt=0;zt<E.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Ut=N.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let vt=i.get(E[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,q,it,0,0,q,it,ut,n.NEAREST),u===!0&&(se.length=0,Qt.length=0,se.push(n.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(se.push(et),Qt.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Qt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let zt=0;zt<E.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let vt=i.get(E[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&u){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Fe(N){return Math.min(s.maxSamples,N.samples)}function Ot(N){let E=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function he(N){let E=l.render.frame;p.get(N)!==E&&(p.set(N,E),N.update())}function Ke(N,E){let q=N.colorSpace,it=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==mr&&q!==zn&&(Se.getTransfer(q)===Pe?(it!==Bn||ut!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=K,this.resetTextureUnits=Z,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=sn,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Ot}function Hv(n,t){function e(i,s=zn){let o,l=Se.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===el)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eh)return n.BYTE;if(i===nh)return n.SHORT;if(i===hs)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===us)return n.HALF_FLOAT;if(i===sh)return n.ALPHA;if(i===oh)return n.RGB;if(i===Bn)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===ah)return n.RED;if(i===il)return n.RED_INTEGER;if(i===lh)return n.RG;if(i===rl)return n.RG_INTEGER;if(i===sl)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(l===Pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===uo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===uo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===al||i===ll||i===cl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ol)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===fl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===hl||i===ul)return l===Pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===fl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===yl||i===Ml||i===Sl||i===bl||i===Tl||i===El||i===wl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===dl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===Cl||i===Pl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Al)return l===Pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Rl||i===Ll||i===Dl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Il)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tn({vertexShader:Gv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Ei{constructor(t,e){super();let i=this,s=null,o=1,l=null,c="local-floor",u=1,f=null,p=null,m=null,g=null,v=null,M=null,b=typeof XRWebGLBinding<"u",y=new Ih,x={},R=e.getContextAttributes(),I=null,T=null,D=[],L=[],O=new fe,k=null,P=new an;P.viewport=new Ue;let C=new an;C.viewport=new Ue;let z=[P,C],Z=new Va,K=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let ht=D[rt];return ht===void 0&&(ht=new ss,D[rt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(rt){let ht=D[rt];return ht===void 0&&(ht=new ss,D[rt]=ht),ht.getGripSpace()},this.getHand=function(rt){let ht=D[rt];return ht===void 0&&(ht=new ss,D[rt]=ht),ht.getHandSpace()};function H(rt){let ht=L.indexOf(rt.inputSource);if(ht===-1)return;let Ct=D[ht];Ct!==void 0&&(Ct.update(rt.inputSource,rt.frame,f||l),Ct.dispatchEvent({type:rt.type,data:rt.inputSource}))}function Y(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",tt);for(let rt=0;rt<D.length;rt++){let ht=L[rt];ht!==null&&(L[rt]=null,D[rt].disconnect(ht))}K=null,nt=null,y.reset();for(let rt in x)delete x[rt];t.setRenderTarget(I),v=null,g=null,m=null,s=null,T=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(k),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){o=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){c=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(rt){f=rt},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",tt),R.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(O),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,ne=null,Vt=null;R.depth&&(Vt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=R.stencil?ds:ns,ne=R.stencil?fs:Ki);let ce={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:o};m=this.getBinding(),g=m.createProjectionLayer(ce),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),T=new Cn(g.textureWidth,g.textureHeight,{format:Bn,type:ti,depthTexture:new eo(g.textureWidth,g.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let Ct={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:o};v=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new Cn(v.framebufferWidth,v.framebufferHeight,{format:Bn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),f=null,l=await s.requestReferenceSpace(c),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function tt(rt){for(let ht=0;ht<rt.removed.length;ht++){let Ct=rt.removed[ht],ne=L.indexOf(Ct);ne>=0&&(L[ne]=null,D[ne].disconnect(Ct))}for(let ht=0;ht<rt.added.length;ht++){let Ct=rt.added[ht],ne=L.indexOf(Ct);if(ne===-1){for(let ce=0;ce<D.length;ce++)if(ce>=L.length){L.push(Ct),ne=ce;break}else if(L[ce]===null){L[ce]=Ct,ne=ce;break}if(ne===-1)break}let Vt=D[ne];Vt&&Vt.connect(Ct)}}let G=new $,lt=new $;function at(rt,ht,Ct){G.setFromMatrixPosition(ht.matrixWorld),lt.setFromMatrixPosition(Ct.matrixWorld);let ne=G.distanceTo(lt),Vt=ht.projectionMatrix.elements,ce=Ct.projectionMatrix.elements,sn=Vt[14]/(Vt[10]-1),B=Vt[14]/(Vt[10]+1),Oe=(Vt[9]+1)/Vt[5],se=(Vt[9]-1)/Vt[5],Qt=(Vt[8]-1)/Vt[0],Nt=(ce[8]+1)/ce[0],Fe=sn*Qt,Ot=sn*Nt,he=ne/(-Qt+Nt),Ke=he*-Qt;if(ht.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Ke),rt.translateZ(he),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Vt[10]===-1)rt.projectionMatrix.copy(ht.projectionMatrix),rt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Xe=sn+he,N=B+he,E=Fe-Ke,q=Ot+(ne-Ke),it=Oe*B/N*Xe,ut=se*B/N*Xe;rt.projectionMatrix.makePerspective(E,q,it,ut,Xe,N),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function Mt(rt,ht){ht===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(ht.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let ht=rt.near,Ct=rt.far;y.texture!==null&&(y.depthNear>0&&(ht=y.depthNear),y.depthFar>0&&(Ct=y.depthFar)),Z.near=C.near=P.near=ht,Z.far=C.far=P.far=Ct,(K!==Z.near||nt!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),K=Z.near,nt=Z.far),Z.layers.mask=rt.layers.mask|6,P.layers.mask=Z.layers.mask&3,C.layers.mask=Z.layers.mask&5;let ne=rt.parent,Vt=Z.cameras;Mt(Z,ne);for(let ce=0;ce<Vt.length;ce++)Mt(Vt[ce],ne);Vt.length===2?at(Z,P,C):Z.projectionMatrix.copy(P.projectionMatrix),Bt(rt,Z,ne)};function Bt(rt,ht,Ct){Ct===null?rt.matrix.copy(ht.matrixWorld):(rt.matrix.copy(Ct.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(ht.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(ht.projectionMatrix),rt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Ws*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(g===null&&v===null))return u},this.setFoveation=function(rt){u=rt,g!==null&&(g.fixedFoveation=rt),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=rt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function(rt){return x[rt]};let Zt=null;function $t(rt,ht){if(p=ht.getViewerPose(f||l),M=ht,p!==null){let Ct=p.views;v!==null&&(t.setRenderTargetFramebuffer(T,v.framebuffer),t.setRenderTarget(T));let ne=!1;Ct.length!==Z.cameras.length&&(Z.cameras.length=0,ne=!0);for(let B=0;B<Ct.length;B++){let Oe=Ct[B],se=null;if(v!==null)se=v.getViewport(Oe);else{let Nt=m.getViewSubImage(g,Oe);se=Nt.viewport,B===0&&(t.setRenderTargetTextures(T,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(T))}let Qt=z[B];Qt===void 0&&(Qt=new an,Qt.layers.enable(B),Qt.viewport=new Ue,z[B]=Qt),Qt.matrix.fromArray(Oe.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Oe.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(se.x,se.y,se.width,se.height),B===0&&(Z.matrix.copy(Qt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ne===!0&&Z.cameras.push(Qt)}let Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){m=i.getBinding();let B=m.getDepthInformation(Ct[0]);B&&B.isValid&&B.texture&&y.init(B,s.renderState)}if(Vt&&Vt.includes("camera-access")&&b){t.state.unbindTexture(),m=i.getBinding();for(let B=0;B<Ct.length;B++){let Oe=Ct[B].camera;if(Oe){let se=x[Oe];se||(se=new no,x[Oe]=se);let Qt=m.getCameraImage(Oe);se.sourceTexture=Qt}}}}for(let Ct=0;Ct<D.length;Ct++){let ne=L[Ct],Vt=D[Ct];ne!==null&&Vt!==void 0&&Vt.update(ne,ht,f||l)}Zt&&Zt(rt,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),M=null}let re=new md;re.setAnimationLoop($t),this.setAnimationLoop=function(rt){Zt=rt},this.dispose=function(){}}},br=new jn,Wv=new qe;function Yv(n,t){function e(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function i(y,x){x.color.getRGB(y.fogColor.value,ph(n)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function s(y,x,R,I,T){x.isMeshBasicMaterial||x.isMeshLambertMaterial?o(y,x):x.isMeshToonMaterial?(o(y,x),m(y,x)):x.isMeshPhongMaterial?(o(y,x),p(y,x)):x.isMeshStandardMaterial?(o(y,x),g(y,x),x.isMeshPhysicalMaterial&&v(y,x,T)):x.isMeshMatcapMaterial?(o(y,x),M(y,x)):x.isMeshDepthMaterial?o(y,x):x.isMeshDistanceMaterial?(o(y,x),b(y,x)):x.isMeshNormalMaterial?o(y,x):x.isLineBasicMaterial?(l(y,x),x.isLineDashedMaterial&&c(y,x)):x.isPointsMaterial?u(y,x,R,I):x.isSpriteMaterial?f(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function o(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,e(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,e(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,e(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===vn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,e(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===vn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,e(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,e(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);let R=t.get(x),I=R.envMap,T=R.envMapRotation;I&&(y.envMap.value=I,br.copy(T),br.x*=-1,br.y*=-1,br.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),y.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(br)),y.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,y.aoMapTransform))}function l(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,e(x.map,y.mapTransform))}function c(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function u(y,x,R,I){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*R,y.scale.value=I*.5,x.map&&(y.map.value=x.map,e(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,e(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function f(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,e(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,e(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function m(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function g(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function v(y,x,R){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===vn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,x){x.matcap&&(y.matcap.value=x.matcap)}function b(y,x){let R=t.get(x).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qv(n,t,e,i){let s={},o={},l=[],c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(R,I){let T=I.program;i.uniformBlockBinding(R,T)}function f(R,I){let T=s[R.id];T===void 0&&(M(R),T=p(R),s[R.id]=T,R.addEventListener("dispose",y));let D=I.program;i.updateUBOMapping(R,D);let L=t.render.frame;o[R.id]!==L&&(g(R),o[R.id]=L)}function p(R){let I=m();R.__bindingPointIndex=I;let T=n.createBuffer(),D=R.__size,L=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,D,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,T),T}function m(){for(let R=0;R<c;R++)if(l.indexOf(R)===-1)return l.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(R){let I=s[R.id],T=R.uniforms,D=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let L=0,O=T.length;L<O;L++){let k=Array.isArray(T[L])?T[L]:[T[L]];for(let P=0,C=k.length;P<C;P++){let z=k[P];if(v(z,L,P,D)===!0){let Z=z.__offset,K=Array.isArray(z.value)?z.value:[z.value],nt=0;for(let H=0;H<K.length;H++){let Y=K[H],tt=b(Y);typeof Y=="number"||typeof Y=="boolean"?(z.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,Z+nt,z.__data)):Y.isMatrix3?(z.__data[0]=Y.elements[0],z.__data[1]=Y.elements[1],z.__data[2]=Y.elements[2],z.__data[3]=0,z.__data[4]=Y.elements[3],z.__data[5]=Y.elements[4],z.__data[6]=Y.elements[5],z.__data[7]=0,z.__data[8]=Y.elements[6],z.__data[9]=Y.elements[7],z.__data[10]=Y.elements[8],z.__data[11]=0):(Y.toArray(z.__data,nt),nt+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function v(R,I,T,D){let L=R.value,O=I+"_"+T;if(D[O]===void 0)return typeof L=="number"||typeof L=="boolean"?D[O]=L:D[O]=L.clone(),!0;{let k=D[O];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return D[O]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function M(R){let I=R.uniforms,T=0,D=16;for(let O=0,k=I.length;O<k;O++){let P=Array.isArray(I[O])?I[O]:[I[O]];for(let C=0,z=P.length;C<z;C++){let Z=P[C],K=Array.isArray(Z.value)?Z.value:[Z.value];for(let nt=0,H=K.length;nt<H;nt++){let Y=K[nt],tt=b(Y),G=T%D,lt=G%tt.boundary,at=G+lt;T+=lt,at!==0&&D-at<tt.storage&&(T+=D-at),Z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=T,T+=tt.storage}}}let L=T%D;return L>0&&(T+=D-L),R.__size=T,R.__cache={},this}function b(R){let I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=48,I.storage=48):R.isMatrix4?(I.boundary=64,I.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),I}function y(R){let I=R.target;I.removeEventListener("dispose",y);let T=l.indexOf(I.__bindingPointIndex);l.splice(T,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete o[I.id]}function x(){for(let R in s)n.deleteBuffer(s[R]);l=[],s={},o={}}return{bind:u,update:f,dispose:x}}var Ul=class{constructor(t={}){let{canvas:e=Vf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=l;let M=new Uint32Array(4),b=new Int32Array(4),y=null,x=null,R=[],I=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1;this._outputColorSpace=An;let L=0,O=0,k=null,P=-1,C=null,z=new Ue,Z=new Ue,K=null,nt=new ee(0),H=0,Y=e.width,tt=e.height,G=1,lt=null,at=null,Mt=new Ue(0,0,Y,tt),Bt=new Ue(0,0,Y,tt),Zt=!1,$t=new os,re=!1,rt=!1,ht=new qe,Ct=new $,ne=new Ue,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function sn(){return k===null?G:1}let B=i;function Oe(A,W){return e.getContext(A,W)}try{let A={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),B===null){let W="webgl2";if(B=Oe(W,A),B===null)throw Oe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let se,Qt,Nt,Fe,Ot,he,Ke,Xe,N,E,q,it,ut,et,kt,_t,Ut,zt,vt,wt,Kt,Ft,bt,oe;function V(){se=new u1(B),se.init(),Ft=new Hv(B,se),Qt=new r1(B,se,t,Ft),Nt=new kv(B,se),Qt.reversedDepthBuffer&&g&&Nt.buffers.depth.setReversed(!0),Fe=new p1(B),Ot=new Av,he=new Vv(B,se,Nt,Ot,Qt,Ft,Fe),Ke=new o1(T),Xe=new h1(T),N=new ym(B),bt=new n1(B,N),E=new f1(B,N,Fe,bt),q=new g1(B,E,N,Fe),vt=new m1(B,Qt,he),_t=new s1(Ot),it=new wv(T,Ke,Xe,se,Qt,bt,_t),ut=new Yv(T,Ot),et=new Pv,kt=new Ov(se),zt=new e1(T,Ke,Xe,Nt,q,v,u),Ut=new Bv(T,q,Qt),oe=new qv(B,Fe,Qt,Nt),wt=new i1(B,se,Fe),Kt=new d1(B,se,Fe),Fe.programs=it.programs,T.capabilities=Qt,T.extensions=se,T.properties=Ot,T.renderLists=et,T.shadowMap=Ut,T.state=Nt,T.info=Fe}V();let gt=new Rh(T,B);this.xr=gt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(Y,tt,!1))},this.getSize=function(A){return A.set(Y,tt)},this.setSize=function(A,W,j=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,tt=W,e.width=Math.floor(A*G),e.height=Math.floor(W*G),j===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Y*G,tt*G).floor()},this.setDrawingBufferSize=function(A,W,j){Y=A,tt=W,G=j,e.width=Math.floor(A*j),e.height=Math.floor(W*j),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(Mt)},this.setViewport=function(A,W,j,Q){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,W,j,Q),Nt.viewport(z.copy(Mt).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Bt)},this.setScissor=function(A,W,j,Q){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,W,j,Q),Nt.scissor(Z.copy(Bt).multiplyScalar(G).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){Nt.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){lt=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,j=!0){let Q=0;if(A){let X=!1;if(k!==null){let pt=k.texture.format;X=pt===sl||pt===rl||pt===il}if(X){let pt=k.texture.type,Et=pt===ti||pt===Ki||pt===hs||pt===fs||pt===el||pt===nl,Rt=zt.getClearColor(),At=zt.getClearAlpha(),Jt=Rt.r,te=Rt.g,Ht=Rt.b;Et?(M[0]=Jt,M[1]=te,M[2]=Ht,M[3]=At,B.clearBufferuiv(B.COLOR,0,M)):(b[0]=Jt,b[1]=te,b[2]=Ht,b[3]=At,B.clearBufferiv(B.COLOR,0,b))}else Q|=B.COLOR_BUFFER_BIT}W&&(Q|=B.DEPTH_BUFFER_BIT),j&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),zt.dispose(),et.dispose(),kt.dispose(),Ot.dispose(),Ke.dispose(),Xe.dispose(),q.dispose(),bt.dispose(),oe.dispose(),it.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Nn),gt.removeEventListener("sessionend",Xo),vi.stop()};function yt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let A=Fe.autoReset,W=Ut.enabled,j=Ut.autoUpdate,Q=Ut.needsUpdate,X=Ut.type;V(),Fe.autoReset=A,Ut.enabled=W,Ut.autoUpdate=j,Ut.needsUpdate=Q,Ut.type=X}function ft(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){let W=A.target;W.removeEventListener("dispose",ot),Lt(W)}function Lt(A){ie(A),Ot.remove(A)}function ie(A){let W=Ot.get(A).programs;W!==void 0&&(W.forEach(function(j){it.releaseProgram(j)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,j,Q,X,pt){W===null&&(W=Vt);let Et=X.isMesh&&X.matrixWorld.determinant()<0,Rt=fc(A,W,j,Q,X);Nt.setMaterial(Q,Et);let At=j.index,Jt=1;if(Q.wireframe===!0){if(At=E.getWireframeAttribute(j),At===void 0)return;Jt=2}let te=j.drawRange,Ht=j.attributes.position,pe=te.start*Jt,Ee=(te.start+te.count)*Jt;pt!==null&&(pe=Math.max(pe,pt.start*Jt),Ee=Math.min(Ee,(pt.start+pt.count)*Jt)),At!==null?(pe=Math.max(pe,0),Ee=Math.min(Ee,At.count)):Ht!=null&&(pe=Math.max(pe,0),Ee=Math.min(Ee,Ht.count));let me=Ee-pe;if(me<0||me===1/0)return;bt.setup(X,Q,Rt,j,At);let De,Ce=wt;if(At!==null&&(De=N.get(At),Ce=Kt,Ce.setIndex(De)),X.isMesh)Q.wireframe===!0?(Nt.setLineWidth(Q.wireframeLinewidth*sn()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(X.isLine){let Xt=Q.linewidth;Xt===void 0&&(Xt=1),Nt.setLineWidth(Xt*sn()),X.isLineSegments?Ce.setMode(B.LINES):X.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else X.isPoints?Ce.setMode(B.POINTS):X.isSprite&&Ce.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xt=X._multiDrawStarts,Dt=X._multiDrawCounts,ye=X._multiDrawCount,pn=At?N.get(At).bytesPerElement:1,Fi=Ot.get(Q).currentProgram.getUniforms();for(let mn=0;mn<ye;mn++)Fi.setValue(B,"_gl_DrawID",mn),Ce.render(Xt[mn]/pn,Dt[mn])}else if(X.isInstancedMesh)Ce.renderInstances(pe,me,X.count);else if(j.isInstancedBufferGeometry){let Xt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,Xt);Ce.renderInstances(pe,me,Dt)}else Ce.render(pe,me)};function Re(A,W,j){A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,kr(A,W,j),A.side=Ti,A.needsUpdate=!0,kr(A,W,j),A.side=_n):kr(A,W,j)}this.compile=function(A,W,j=null){j===null&&(j=A),x=kt.get(j),x.init(W),I.push(x),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),A!==j&&A.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights();let Q=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){let Rt=pt[Et];Re(Rt,j,X),Q.add(Rt)}else Re(pt,j,X),Q.add(pt)}),x=I.pop(),Q},this.compileAsync=function(A,W,j=null){let Q=this.compile(A,W,j);return new Promise(X=>{function pt(){if(Q.forEach(function(Et){Ot.get(Et).currentProgram.isReady()&&Q.delete(Et)}),Q.size===0){X(A);return}setTimeout(pt,10)}se.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let be=null;function Yn(A){be&&be(A)}function Nn(){vi.stop()}function Xo(){vi.start()}let vi=new md;vi.setAnimationLoop(Yn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(A){be=A,gt.setAnimationLoop(A),A===null?vi.stop():vi.start()},gt.addEventListener("sessionstart",Nn),gt.addEventListener("sessionend",Xo),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(W),W=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,W,k),x=kt.get(A,I.length),x.init(W),I.push(x),ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$t.setFromProjectionMatrix(ht,$n,W.reversedDepth),rt=this.localClippingEnabled,re=_t.init(this.clippingPlanes,rt),y=et.get(A,R.length),y.init(),R.push(y),gt.enabled===!0&&gt.isPresenting===!0){let pt=T.xr.getDepthSensingMesh();pt!==null&&Fs(pt,W,-1/0,T.sortObjects)}Fs(A,W,0,T.sortObjects),y.finish(),T.sortObjects===!0&&y.sort(lt,at),ce=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ce&&zt.addToRenderList(y,A),this.info.render.frame++,re===!0&&_t.beginShadows();let j=x.state.shadowsArray;Ut.render(j,A,W),re===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=y.opaque,X=y.transmissive;if(x.setupLights(),W.isArrayCamera){let pt=W.cameras;if(X.length>0)for(let Et=0,Rt=pt.length;Et<Rt;Et++){let At=pt[Et];Yo(Q,X,A,At)}ce&&zt.render(A);for(let Et=0,Rt=pt.length;Et<Rt;Et++){let At=pt[Et];Wo(y,A,At,At.viewport)}}else X.length>0&&Yo(Q,X,A,W),ce&&zt.render(A),Wo(y,A,W);k!==null&&O===0&&(he.updateMultisampleRenderTarget(k),he.updateRenderTargetMipmap(k)),A.isScene===!0&&A.onAfterRender(T,A,W),bt.resetDefaultState(),P=-1,C=null,I.pop(),I.length>0?(x=I[I.length-1],re===!0&&_t.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,R.pop(),R.length>0?y=R[R.length-1]:y=null};function Fs(A,W,j,Q){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$t.intersectsSprite(A)){Q&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ht);let Et=q.update(A),Rt=A.material;Rt.visible&&y.push(A,Et,Rt,j,ne.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$t.intersectsObject(A))){let Et=q.update(A),Rt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ne.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ne.copy(Et.boundingSphere.center)),ne.applyMatrix4(A.matrixWorld).applyMatrix4(ht)),Array.isArray(Rt)){let At=Et.groups;for(let Jt=0,te=At.length;Jt<te;Jt++){let Ht=At[Jt],pe=Rt[Ht.materialIndex];pe&&pe.visible&&y.push(A,Et,pe,j,ne.z,Ht)}}else Rt.visible&&y.push(A,Et,Rt,j,ne.z,null)}}let pt=A.children;for(let Et=0,Rt=pt.length;Et<Rt;Et++)Fs(pt[Et],W,j,Q)}function Wo(A,W,j,Q){let X=A.opaque,pt=A.transmissive,Et=A.transparent;x.setupLightsView(j),re===!0&&_t.setGlobalState(T.clippingPlanes,j),Q&&Nt.viewport(z.copy(Q)),X.length>0&&zr(X,W,j),pt.length>0&&zr(pt,W,j),Et.length>0&&zr(Et,W,j),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Yo(A,W,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[Q.id]===void 0&&(x.state.transmissionRenderTarget[Q.id]=new Cn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?us:ti,minFilter:hi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let pt=x.state.transmissionRenderTarget[Q.id],Et=Q.viewport||z;pt.setSize(Et.z*T.transmissionResolutionScale,Et.w*T.transmissionResolutionScale);let Rt=T.getRenderTarget(),At=T.getActiveCubeFace(),Jt=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(nt),H=T.getClearAlpha(),H<1&&T.setClearColor(16777215,.5),T.clear(),ce&&zt.render(j);let te=T.toneMapping;T.toneMapping=Un;let Ht=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),x.setupLightsView(Q),re===!0&&_t.setGlobalState(T.clippingPlanes,Q),zr(A,j,Q),he.updateMultisampleRenderTarget(pt),he.updateRenderTargetMipmap(pt),se.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Ee=0,me=W.length;Ee<me;Ee++){let De=W[Ee],Ce=De.object,Xt=De.geometry,Dt=De.material,ye=De.group;if(Dt.side===_n&&Ce.layers.test(Q.layers)){let pn=Dt.side;Dt.side=vn,Dt.needsUpdate=!0,qo(Ce,j,Q,Xt,Dt,ye),Dt.side=pn,Dt.needsUpdate=!0,pe=!0}}pe===!0&&(he.updateMultisampleRenderTarget(pt),he.updateRenderTargetMipmap(pt))}T.setRenderTarget(Rt,At,Jt),T.setClearColor(nt,H),Ht!==void 0&&(Q.viewport=Ht),T.toneMapping=te}function zr(A,W,j){let Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pt=A.length;X<pt;X++){let Et=A[X],Rt=Et.object,At=Et.geometry,Jt=Et.group,te=Et.material;te.allowOverride===!0&&Q!==null&&(te=Q),Rt.layers.test(j.layers)&&qo(Rt,W,j,At,te,Jt)}}function qo(A,W,j,Q,X,pt){A.onBeforeRender(T,W,j,Q,X,pt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(T,W,j,Q,A,pt),X.transparent===!0&&X.side===_n&&X.forceSinglePass===!1?(X.side=vn,X.needsUpdate=!0,T.renderBufferDirect(j,W,Q,X,A,pt),X.side=Ti,X.needsUpdate=!0,T.renderBufferDirect(j,W,Q,X,A,pt),X.side=_n):T.renderBufferDirect(j,W,Q,X,A,pt),A.onAfterRender(T,W,j,Q,X,pt)}function kr(A,W,j){W.isScene!==!0&&(W=Vt);let Q=Ot.get(A),X=x.state.lights,pt=x.state.shadowsArray,Et=X.state.version,Rt=it.getParameters(A,X.state,pt,W,j),At=it.getProgramCacheKey(Rt),Jt=Q.programs;Q.environment=A.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(A.isMeshStandardMaterial?Xe:Ke).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",ot),Jt=new Map,Q.programs=Jt);let te=Jt.get(At);if(te!==void 0){if(Q.currentProgram===te&&Q.lightsStateVersion===Et)return Jo(A,Rt),te}else Rt.uniforms=it.getUniforms(A),A.onBeforeCompile(Rt,T),te=it.acquireProgram(Rt,At),Jt.set(At,te),Q.uniforms=Rt.uniforms;let Ht=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=_t.uniform),Jo(A,Rt),Q.needsLights=pc(A),Q.lightsStateVersion=Et,Q.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=te,Q.uniformsList=null,te}function Zo(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=gs.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Jo(A,W){let j=Ot.get(A);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function fc(A,W,j,Q,X){W.isScene!==!0&&(W=Vt),he.resetTextureUnits();let pt=W.fog,Et=Q.isMeshStandardMaterial?W.environment:null,Rt=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:mr,At=(Q.isMeshStandardMaterial?Xe:Ke).get(Q.envMap||Et),Jt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,te=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ht=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,Ee=!!j.morphAttributes.color,me=Un;Q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(me=T.toneMapping);let De=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ce=De!==void 0?De.length:0,Xt=Ot.get(Q),Dt=x.state.lights;if(re===!0&&(rt===!0||A!==C)){let d=A===C&&Q.id===P;_t.setState(Q,A,d)}let ye=!1;Q.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Dt.state.version||Xt.outputColorSpace!==Rt||X.isBatchedMesh&&Xt.batching===!1||!X.isBatchedMesh&&Xt.batching===!0||X.isBatchedMesh&&Xt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Xt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Xt.instancing===!1||!X.isInstancedMesh&&Xt.instancing===!0||X.isSkinnedMesh&&Xt.skinning===!1||!X.isSkinnedMesh&&Xt.skinning===!0||X.isInstancedMesh&&Xt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xt.instancingMorph===!1&&X.morphTexture!==null||Xt.envMap!==At||Q.fog===!0&&Xt.fog!==pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==_t.numPlanes||Xt.numIntersection!==_t.numIntersection)||Xt.vertexAlphas!==Jt||Xt.vertexTangents!==te||Xt.morphTargets!==Ht||Xt.morphNormals!==pe||Xt.morphColors!==Ee||Xt.toneMapping!==me||Xt.morphTargetsCount!==Ce)&&(ye=!0):(ye=!0,Xt.__version=Q.version);let pn=Xt.currentProgram;ye===!0&&(pn=kr(Q,W,X));let Fi=!1,mn=!1,ar=!1,r=pn.getUniforms(),a=Xt.uniforms;if(Nt.useProgram(pn.program)&&(Fi=!0,mn=!0,ar=!0),Q.id!==P&&(P=Q.id,mn=!0),Fi||C!==A){Nt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),r.setValue(B,"projectionMatrix",A.projectionMatrix),r.setValue(B,"viewMatrix",A.matrixWorldInverse);let _=r.map.cameraPosition;_!==void 0&&_.setValue(B,Ct.setFromMatrixPosition(A.matrixWorld)),Qt.logarithmicDepthBuffer&&r.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&r.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,mn=!0,ar=!0)}if(X.isSkinnedMesh){r.setOptional(B,X,"bindMatrix"),r.setOptional(B,X,"bindMatrixInverse");let d=X.skeleton;d&&(d.boneTexture===null&&d.computeBoneTexture(),r.setValue(B,"boneTexture",d.boneTexture,he))}X.isBatchedMesh&&(r.setOptional(B,X,"batchingTexture"),r.setValue(B,"batchingTexture",X._matricesTexture,he),r.setOptional(B,X,"batchingIdTexture"),r.setValue(B,"batchingIdTexture",X._indirectTexture,he),r.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&r.setValue(B,"batchingColorTexture",X._colorsTexture,he));let h=j.morphAttributes;if((h.position!==void 0||h.normal!==void 0||h.color!==void 0)&&vt.update(X,j,pn),(mn||Xt.receiveShadow!==X.receiveShadow)&&(Xt.receiveShadow=X.receiveShadow,r.setValue(B,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(a.envMap.value=At,a.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(a.envMapIntensity.value=W.environmentIntensity),mn&&(r.setValue(B,"toneMappingExposure",T.toneMappingExposure),Xt.needsLights&&dc(a,ar),pt&&Q.fog===!0&&ut.refreshFogUniforms(a,pt),ut.refreshMaterialUniforms(a,Q,G,tt,x.state.transmissionRenderTarget[A.id]),gs.upload(B,Zo(Xt),a,he)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(gs.upload(B,Zo(Xt),a,he),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&r.setValue(B,"center",X.center),r.setValue(B,"modelViewMatrix",X.modelViewMatrix),r.setValue(B,"normalMatrix",X.normalMatrix),r.setValue(B,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let d=Q.uniformsGroups;for(let _=0,S=d.length;_<S;_++){let w=d[_];oe.update(w,pn),oe.bind(w,pn)}}return pn}function dc(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function pc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,W,j){let Q=Ot.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ot.get(A.texture).__webglTexture=W,Ot.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let j=Ot.get(A);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};let or=B.createFramebuffer();this.setRenderTarget=function(A,W=0,j=0){k=A,L=W,O=j;let Q=!0,X=null,pt=!1,Et=!1;if(A){let At=Ot.get(A);if(At.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1;else if(At.__webglFramebuffer===void 0)he.setupRenderTarget(A);else if(At.__hasExternalTextures)he.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(At.__boundDepthTexture!==Ht){if(Ht!==null&&Ot.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(A)}}let Jt=A.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Et=!0);let te=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[W])?X=te[W][j]:X=te[W],pt=!0):A.samples>0&&he.useMultisampledRTT(A)===!1?X=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?X=te[j]:X=te,z.copy(A.viewport),Z.copy(A.scissor),K=A.scissorTest}else z.copy(Mt).multiplyScalar(G).floor(),Z.copy(Bt).multiplyScalar(G).floor(),K=Zt;if(j!==0&&(X=or),Nt.bindFramebuffer(B.FRAMEBUFFER,X)&&Q&&Nt.drawBuffers(A,X),Nt.viewport(z),Nt.scissor(Z),Nt.setScissorTest(K),pt){let At=Ot.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,At.__webglTexture,j)}else if(Et){let At=W;for(let Jt=0;Jt<A.textures.length;Jt++){let te=Ot.get(A.textures[Jt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Jt,te.__webglTexture,j,At)}}else if(A!==null&&j!==0){let At=Ot.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,j)}P=-1},this.readRenderTargetPixels=function(A,W,j,Q,X,pt,Et,Rt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At){Nt.bindFramebuffer(B.FRAMEBUFFER,At);try{let Jt=A.textures[Rt],te=Jt.format,Ht=Jt.type;if(!Qt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Q&&j>=0&&j<=A.height-X&&(A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Rt),B.readPixels(W,j,Q,X,Ft.convert(te),Ft.convert(Ht),pt))}finally{let Jt=k!==null?Ot.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(B.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,W,j,Q,X,pt,Et,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At)if(W>=0&&W<=A.width-Q&&j>=0&&j<=A.height-X){Nt.bindFramebuffer(B.FRAMEBUFFER,At);let Jt=A.textures[Rt],te=Jt.format,Ht=Jt.type;if(!Qt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.bufferData(B.PIXEL_PACK_BUFFER,pt.byteLength,B.STREAM_READ),A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Rt),B.readPixels(W,j,Q,X,Ft.convert(te),Ft.convert(Ht),0);let Ee=k!==null?Ot.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(B.FRAMEBUFFER,Ee);let me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Hf(B,me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pt),B.deleteBuffer(pe),B.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,j=0){let Q=Math.pow(2,-j),X=Math.floor(A.image.width*Q),pt=Math.floor(A.image.height*Q),Et=W!==null?W.x:0,Rt=W!==null?W.y:0;he.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Et,Rt,X,pt),Nt.unbindTexture()};let $o=B.createFramebuffer(),mc=B.createFramebuffer();this.copyTextureToTexture=function(A,W,j=null,Q=null,X=0,pt=null){pt===null&&(X!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let Et,Rt,At,Jt,te,Ht,pe,Ee,me,De=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(j!==null)Et=j.max.x-j.min.x,Rt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,Jt=j.min.x,te=j.min.y,Ht=j.isBox3?j.min.z:0;else{let h=Math.pow(2,-X);Et=Math.floor(De.width*h),Rt=Math.floor(De.height*h),A.isDataArrayTexture?At=De.depth:A.isData3DTexture?At=Math.floor(De.depth*h):At=1,Jt=0,te=0,Ht=0}Q!==null?(pe=Q.x,Ee=Q.y,me=Q.z):(pe=0,Ee=0,me=0);let Ce=Ft.convert(W.format),Xt=Ft.convert(W.type),Dt;W.isData3DTexture?(he.setTexture3D(W,0),Dt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(he.setTexture2DArray(W,0),Dt=B.TEXTURE_2D_ARRAY):(he.setTexture2D(W,0),Dt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let ye=B.getParameter(B.UNPACK_ROW_LENGTH),pn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Fi=B.getParameter(B.UNPACK_SKIP_PIXELS),mn=B.getParameter(B.UNPACK_SKIP_ROWS),ar=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,De.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,te),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ht);let r=A.isDataArrayTexture||A.isData3DTexture,a=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let h=Ot.get(A),d=Ot.get(W),_=Ot.get(h.__renderTarget),S=Ot.get(d.__renderTarget);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,_.__webglFramebuffer),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let w=0;w<At;w++)r&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(A).__webglTexture,X,Ht+w),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(W).__webglTexture,pt,me+w)),B.blitFramebuffer(Jt,te,Et,Rt,pe,Ee,Et,Rt,B.DEPTH_BUFFER_BIT,B.NEAREST);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Ot.has(A)){let h=Ot.get(A),d=Ot.get(W);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,$o),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,mc);for(let _=0;_<At;_++)r?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,h.__webglTexture,X,Ht+_):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,h.__webglTexture,X),a?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,d.__webglTexture,pt,me+_):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,d.__webglTexture,pt),X!==0?B.blitFramebuffer(Jt,te,Et,Rt,pe,Ee,Et,Rt,B.COLOR_BUFFER_BIT,B.NEAREST):a?B.copyTexSubImage3D(Dt,pt,pe,Ee,me+_,Jt,te,Et,Rt):B.copyTexSubImage2D(Dt,pt,pe,Ee,Jt,te,Et,Rt);Nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else a?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Dt,pt,pe,Ee,me,Et,Rt,At,Ce,Xt,De.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Dt,pt,pe,Ee,me,Et,Rt,At,Ce,De.data):B.texSubImage3D(Dt,pt,pe,Ee,me,Et,Rt,At,Ce,Xt,De):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pt,pe,Ee,Et,Rt,Ce,Xt,De.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pt,pe,Ee,De.width,De.height,Ce,De.data):B.texSubImage2D(B.TEXTURE_2D,pt,pe,Ee,Et,Rt,Ce,Xt,De);B.pixelStorei(B.UNPACK_ROW_LENGTH,ye),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Fi),B.pixelStorei(B.UNPACK_SKIP_ROWS,mn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ar),pt===0&&W.generateMipmaps&&B.generateMipmap(Dt),Nt.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&he.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?he.setTextureCube(A,0):A.isData3DTexture?he.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?he.setTexture2DArray(A,0):he.setTexture2D(A,0),Nt.unbindTexture()},this.resetState=function(){L=0,O=0,k=null,Nt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var zl=`
float h3(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float b3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*b3(p);p=p*2.03+7.1;a*=.5;}return s;}`,_o={noyer:{fr:"Noyer",en:"Walnut",t:0,a:"#8a4d26",b:"#3d1c0c",me:0,ru:.5,re:.5,son:"bois"},erable:{fr:"\xC9rable",en:"Maple",t:0,a:"#d99a58",b:"#9c5a28",me:0,ru:.52,re:.4,son:"bois"},laiton:{fr:"Laiton",en:"Brass",t:1,a:"#e0a94a",b:"#8f5a1c",me:1,ru:.34,re:.5,son:"metal"},bronze:{fr:"Bronze",en:"Bronze",t:1,a:"#a8693a",b:"#4a2a18",me:1,ru:.42,re:.9,son:"metal"},cuivre:{fr:"Cuivre",en:"Copper",t:1,a:"#e28257",b:"#8c3a20",me:1,ru:.32,re:.8,son:"metal"},patine:{fr:"Cuivre patin\xE9",en:"Verdigris",t:2,a:"#5fae98",b:"#a4552e",me:.55,ru:.6,re:1,son:"metal"},marbre:{fr:"Marbre",en:"Marble",t:3,a:"#efe6d8",b:"#7a6a62",me:0,ru:.32,re:.1,son:"pierre"},granit:{fr:"Granit rose",en:"Pink granite",t:4,a:"#c98f7c",b:"#4a3b3b",me:0,ru:.62,re:.5,son:"pierre"},ardoise:{fr:"Ardoise",en:"Slate",t:5,a:"#5d6f80",b:"#26303b",me:.05,ru:.55,re:.9,son:"pierre"},acier:{fr:"Acier noir",en:"Black steel",t:1,a:"#59616b",b:"#1c2026",me:1,ru:.38,re:.4,son:"metal"},argent:{fr:"Argent",en:"Silver",t:1,a:"#dfe3e6",b:"#7c838c",me:1,ru:.3,re:.7,son:"cristal"},or:{fr:"Or",en:"Gold",t:1,a:"#ffc457",b:"#c07a1c",me:1,ru:.26,re:.4,son:"cristal"},ceramique:{fr:"C\xE9ramique",en:"Ceramic",t:6,a:"#f1eadb",b:"#2f62a8",me:0,ru:.2,re:.15,son:"cristal"},papier:{fr:"Papier d\xE9coup\xE9",en:"Cut paper",t:7,a:"#f3e4cb",b:"#d9b98e",me:0,ru:.95,re:.3,son:"papier"}};function Md(n,t="laiton"){let e=_o[n],i=_o[t],s=c=>new ee(c),o=new vr({color:"#fff",metalness:1,roughness:1,side:_n}),l=o.userData.u={uA:{value:s(e.a)},uB:{value:s(e.b)},uT:{value:e.t},uP:{value:new $(e.me,e.ru,e.re)},uA2:{value:s(i.a)},uB2:{value:s(i.b)},uP2:{value:new $(i.me,i.ru,i.re)},uOr:{value:0},uSel:{value:0}};return o.onBeforeCompile=c=>{Object.assign(c.uniforms,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float mat;varying float vMat;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat=mat;vO=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vMat;varying vec3 vO;uniform vec3 uA,uB,uA2,uB2,uP,uP2;uniform float uOr,uSel;uniform int uT;${zl}
vec4 gMat;float gRu,gMe;
float motif(int t,vec3 p,float id,out float ru){ru=0.;p+=id*vec3(3.1,7.7,5.3);
 if(t==0){vec3 q=p*vec3(1.,1.,.28);float w=fbm(q*1.3)*1.1;float r=length(q.xy*vec2(1.2,.55)+w*.6+id)*7.;float a=.5+.5*sin(r*2.2+fbm(p*vec3(3.,3.,.8))*3.);float f=b3(p*vec3(70.,70.,5.));ru=f*.14;return clamp(a*.7+f*.3,0.,1.);}
 if(t==1){float f=fbm(p*1.1),g=b3(p*7.);ru=(g-.5)*.1+(f-.5)*.16;return smoothstep(.35,.9,f)*.55;}
 if(t==2){float f=fbm(p*2.1+fbm(p*3.)*1.2);float k=smoothstep(.5,.62,f);ru=-k*.12;return k;}
 if(t==3){float f=fbm(p*1.5);float v=pow(1.-abs(sin((p.x*.9+p.y*1.3+p.z*.5)*2.+f*7.)),7.);return clamp(v*.8+fbm(p*4.)*.16,0.,1.);}
 if(t==4){float a=b3(p*26.),b=b3(p*41.+9.);ru=a*.1;return clamp(step(.68,a)+smoothstep(.62,.75,b)*.6+(fbm(p*5.)-.4)*.3,0.,1.);}
 if(t==5){float a=b3(p*vec3(3.,22.,3.)),b=fbm(p*3.);ru=a*.12;return a*.45+b*.45;}
 if(t==6){float v=fbm(p*1.7);return smoothstep(.055,.03,abs(v-.47))*.9;}
 float g=b3(p*60.)*.5+b3(p*22.)*.5;return g*.5;}`).replace("#include <color_fragment>","float ruV;bool at=vMat>.95;int ty=at?1:uT;vec3 pr=at?uP2:uP;float mo=motif(ty,vO*1.15,at?0.:vMat,ruV);vec3 cA=at?uA2:uA,cB=at?uB2:uB;vec3 co=mix(cA,cB,mo)*(at?1.:.86+.28*vMat);diffuseColor.rgb=mix(co,vec3(1.,.72,.3),uOr*.12);").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(pr.y+ruV,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=(ty==2?mix(pr.x*.4,1.,mo):pr.x);").replace("#include <normal_fragment_maps>","{vec3 dp=vO*(ty==1?7.:ty==0?16.:ty==5?14.:18.);float e=.02;vec3 pp=-vViewPosition;float hh=ty==1?b3(dp*.6)+.15*b3(dp*2.):b3(dp)+.4*b3(dp*2.7);vec3 sx=dFdx(pp),sy=dFdy(pp);float hx=dFdx(hh),hy=dFdy(hh);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float d=dot(sx,r1);vec3 g=sign(d)*(hx*r1+hy*r2);normal=normalize(abs(d)*normal-g*.035*pr.z*(ty==1?1.4:.7));}").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.55,.16)*uOr*.16*(1.+2.*pow(1.-abs(dot(normalize(vViewPosition),normal)),2.))+vec3(1.,.7,.35)*uSel*.35*pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);")},o.customProgramCacheKey=()=>"shadow",o}var Fd=kp(Sd(),1);var Mo=new Set,Dh=[],Nh=!1,Ad=0,kh=0;function Vh(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length;Mo.size&&Mo.clear(),Ad=kh=0;let o=Cd(n,0,s,e,!0),l=[];if(!o||o.next===o.prev)return l;let c=0,u=0,f=0;if(i&&(o=Qv(n,t,o,e)),n.length>80*e){c=n[0],u=n[1];let p=c,m=u;for(let g=e;g<s;g+=e){let v=n[g],M=n[g+1];v<c&&(c=v),M<u&&(u=M),v>p&&(p=v),M>m&&(m=M)}f=Math.max(p-c,m-u),f=f!==0?32767/f:0}for(bd(o,l,c,u,f);Dh.length;)bd(Dh.pop(),l,c,u,f);return l}function Cd(n,t,e,i,s){let o=null,l=f_(n,t,e,i);if(Ad+=s?Math.abs(l):-Math.abs(l),s===l>0)for(let c=t;c<e;c+=i)o=wd(c/i|0,n[c],n[c+1],o);else for(let c=e-i;c>=t;c-=i)o=wd(c/i|0,n[c],n[c+1],o);return o&&So(o,o.next)&&(To(o),o=o.next),o}function Ar(n,t=n){let e=t===n,i=n,s;do s=!1,i!==i.next&&(Mo.size===0||!Mo.has(i))&&(So(i,i.next)||We(i.prev,i,i.next)===0)?((e||i===t)&&(t=i.prev),Nh=!0,To(i),i=i.prev,s=!0):(e||i!==t)&&(i=i.next,s=!e);while(s||i!==t);return t}function bd(n,t,e,i,s){s&&o_(n,e,i,s);let o=n,l=!1,c=s?Zv(n):!1,u=0;for(;n.prev!==n.next;){let f=n.prev,p=n.next,m=We(f,n,p);if(m<0&&(c||(s?$v(n,e,i,s):Jv(n)))){t.push(f.i,n.i,p.i),u-=m,To(n),n=p,o=p;continue}if(c=!1,n=p,n===o){if(Nh=!1,n=Ar(n),Nh){o=n;continue}if(!l){n=Kv(n,t),o=n,l=!0;continue}jv(n);break}}kh+=u}function Zv(n){let t=n;do{if(We(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==n);return!0}function Jv(n){let t=n.prev,e=n,i=n.next,s=t.x,o=e.x,l=i.x,c=t.y,u=e.y,f=i.y,p=Math.min(s,o,l),m=Math.min(c,u,f),g=Math.max(s,o,l),v=Math.max(c,u,f),M=i.next;for(;M!==t;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=v&&!(s===M.x&&c===M.y)&&Xl(s,c,o,u,l,f,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function $v(n,t,e,i){let s=n.prev,o=n,l=n.next,c=s.x,u=o.x,f=l.x,p=s.y,m=o.y,g=l.y,v=Math.min(c,u,f),M=Math.min(p,m,g),b=Math.max(c,u,f),y=Math.max(p,m,g),x=Bh(v,M,t,e,i),R=Bh(b,y,t,e,i),I=n.prevZ;for(;I&&I.z>=x;){if(I.x>=v&&I.x<=b&&I.y>=M&&I.y<=y&&I!==l&&!(c===I.x&&p===I.y)&&Xl(c,p,u,m,f,g,I.x,I.y)&&We(I.prev,I,I.next)>=0)return!1;I=I.prevZ}let T=n.nextZ;for(;T&&T.z<=R;){if(T.x>=v&&T.x<=b&&T.y>=M&&T.y<=y&&T!==l&&!(c===T.x&&p===T.y)&&Xl(c,p,u,m,f,g,T.x,T.y)&&We(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Kv(n,t){let e=n,i=!1;do{let s=e.prev,o=e.next.next;Rd(s,e,e.next,o,!1)&&bo(s,o)&&bo(o,s)&&(t.push(s.i,e.i,o.i),kh+=Math.abs(We(s,e,o)),To(e),To(e.next),e=n=o,i=!0),e=e.next}while(e!==n);return i?Ar(e):e}function jv(n){let t=n;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&c_(t,e)){let i=Ld(t,e);t=Ar(t,t.next),i=Ar(i,i.next),Dh.push(i,t);return}e=e.next}t=t.next}while(t!==n)}var Oh=!1;function Qv(n,t,e,i){let s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o]*i,u=o<l-1?t[o+1]*i:n.length,f=Cd(n,c,u,i,!1);f===f.next&&Mo.add(f),s.push(l_(f))}s.sort(t_),n_(n.length/i,t.length),Id(e,e),Oh=!0;for(let o=0;o<s.length;o++)e=e_(s[o],e);return Oh=!1,Ar(e)}function t_(n,t){return n.x-t.x||n.y-t.y||(n.next.y-n.y)/(n.next.x-n.x)-(t.next.y-t.y)/(t.next.x-t.x)}function e_(n,t){let e=r_(n,t);if(!e)return t;let i=Ld(e,n),s=i.next;Id(e,s.next),Ar(i.prev,i);let o=e.prev;return We(o,e,n)===0&&(o.x-e.x)*(n.x-e.x)+(o.y-e.y)*(n.y-e.y)<0?e:Ar(e,e.next)}var Pd=16,Je=new Float64Array(0),Gl=0,Fh=[],Uh=[];function n_(n,t){let e=Math.ceil((n+2*t)/Pd)+t+2;Je.length<e*4&&(Je=new Float64Array(e*4)),Gl=0}function Id(n,t){let e=n;do{let i=Gl++;Fh[i]=e;let s=e.x,o=e.y,l=e.x,c=e.y,u=0;do{let p=e.next;e.z=i,p.x<s&&(s=p.x),p.x>l&&(l=p.x),p.y<o&&(o=p.y),p.y>c&&(c=p.y),e=p}while(++u<Pd&&e!==t);Uh[i]=e;let f=i*4;Je[f]=s,Je[f+1]=o,Je[f+2]=l,Je[f+3]=c}while(e!==t)}function i_(n,t){let e=n.z*4;t.x<Je[e]&&(Je[e]=t.x),t.y<Je[e+1]&&(Je[e+1]=t.y),t.x>Je[e+2]&&(Je[e+2]=t.x),t.y>Je[e+3]&&(Je[e+3]=t.y)}function Td(n){let t=Uh[n];for(;t.prev.next!==t;)t=t.next;return Uh[n]=t,t}function Ed(n){let t=Fh[n];for(;t.prev.next!==t;)t=t.next;return Fh[n]=t,t}function r_(n,t){let e=t,i=n.x,s=n.y,o=-1/0,l;if(So(n,e))return e;for(let g=0,v=0;g<Gl;g++,v+=4){if(s<Je[v+1]||s>Je[v+3]||Je[v]>i||Je[v+2]<=o)continue;let M=Td(g);e=Ed(g);do{if(So(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let b=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(b<=i&&b>o&&(o=b,l=e.x<e.next.x?e:e.next,b===i))return l}e=e.next}while(e!==M)}if(!l)return null;let c=l.x,u=l.y,f=Math.min(s,u),p=Math.max(s,u),m=1/0;for(let g=0,v=0;g<Gl;g++,v+=4){if(Je[v+2]<c||Je[v]>i||Je[v+3]<f||Je[v+1]>p)continue;let M=Td(g);e=Ed(g);do{if(i>=e.x&&e.x>=c&&i!==e.x&&Xl(s<u?i:o,s,c,u,s<u?o:i,s,e.x,e.y)){let b=Math.abs(s-e.y)/(i-e.x);(bo(e,n)||e.y===s&&e.next.y===s&&e.next.x>i)&&(b<m||b===m&&(e.x>l.x||e.x===l.x&&s_(l,e)))&&(l=e,m=b)}e=e.next}while(e!==M)}return l}function s_(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}var In=[],xs=[],wr=new Uint32Array(0),xo=new Uint32Array(0),yo=new Uint32Array(256);function o_(n,t,e,i){let s=n,o=0;do s.z=Bh(s.x,s.y,t,e,i),In[o++]=s,s=s.next;while(s!==n);a_(o);let l=null;for(let c=0;c<o;c++){let u=In[c];u.prevZ=l,l&&(l.nextZ=u),l=u}l.nextZ=null,In.fill(null,0,o),xs.fill(null,0,o)}function a_(n){if(n<=32){for(let t=1;t<n;t++){let e=In[t],i=e.z,s=t-1;for(;s>=0&&In[s].z>i;)In[s+1]=In[s],s--;In[s+1]=e}return}wr.length<n&&(wr=new Uint32Array(n),xo=new Uint32Array(n),xs=new Array(n));for(let t=0;t<n;t++)wr[t]=In[t].z;Vl(n,In,wr,xs,xo,0),Vl(n,xs,xo,In,wr,8),Vl(n,In,wr,xs,xo,16),Vl(n,xs,xo,In,wr,24)}function Vl(n,t,e,i,s,o){yo.fill(0);for(let c=0;c<n;c++)yo[e[c]>>>o&255]++;let l=0;for(let c=0;c<256;c++){let u=yo[c];yo[c]=l,l+=u}for(let c=0;c<n;c++){let u=e[c],f=yo[u>>>o&255]++;i[f]=t[c],s[f]=u}}function Bh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function l_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xl(n,t,e,i,s,o,l,c){return(s-l)*(t-c)>=(n-l)*(o-c)&&(n-l)*(i-c)>=(e-l)*(t-c)&&(e-l)*(o-c)>=(s-l)*(i-c)}function c_(n,t){let e=So(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0;return n.next.i!==t.i&&(e||bo(n,t)&&bo(t,n)&&(We(n.prev,n,t.prev)!==0||We(n,t.prev,t)!==0))&&!h_(n,t)&&(e||u_(n,t))}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function So(n,t){return n.x===t.x&&n.y===t.y}function Rd(n,t,e,i,s=!0){let o=We(n,t,e),l=We(n,t,i),c=We(e,i,n),u=We(e,i,t);return(o>0&&l<0||o<0&&l>0)&&(c>0&&u<0||c<0&&u>0)?!0:s?!!(o===0&&Hl(n,e,t)||l===0&&Hl(n,i,t)||c===0&&Hl(e,n,i)||u===0&&Hl(e,t,i)):!1}function Hl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function h_(n,t){let e=Math.min(n.x,t.x),i=Math.max(n.x,t.x),s=Math.min(n.y,t.y),o=Math.max(n.y,t.y),l=n;do{let c=l.next;if(l.x>i&&c.x>i||l.x<e&&c.x<e||l.y>o&&c.y>o||l.y<s&&c.y<s){l=c;continue}if(l.i!==n.i&&c.i!==n.i&&l.i!==t.i&&c.i!==t.i&&Rd(l,c,n,t))return!0;l=c}while(l!==n);return!1}function bo(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function u_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do{let l=e.next;e.y>o!=l.y>o&&s<(l.x-e.x)*(o-e.y)/(l.y-e.y)+e.x&&(i=!i),e=l}while(e!==n);return i}function Ld(n,t){let e=zh(n.i,n.x,n.y),i=zh(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function wd(n,t,e,i){let s=zh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Oh&&i_(n.prev,n.next)}function zh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function f_(n,t,e,i){let s=n[t+1],o=0;for(let l=t,c=e-i;l<e;l+=i)o+=(n[c]-n[l])*(n[l+1]-s+(n[c+1]-s)),c=l;return o}var ys=1e5,kn=Fd.default,Dd=kn.PolyFillType.pftNonZero,Hh=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*ys),Y:Math.round(i*ys)}))),Nd=n=>n.map(t=>t.map(e=>[e.X/ys,e.Y/ys]));function Rn(n,t,e,i){let s=new kn.Clipper;t.length&&s.AddPaths(Hh(t),kn.PolyType.ptSubject,!0),e?.length&&s.AddPaths(Hh(e),kn.PolyType.ptClip,!0);let o=new kn.PolyTree;s.Execute({union:kn.ClipType.ctUnion,inter:kn.ClipType.ctIntersection,moins:kn.ClipType.ctDifference}[n],o,Dd,Dd);let l=Ud(o);return i?l.flat():l}function Ud(n){let t=[],e=i=>{let s=Nd([i.Contour()])[0];if(!i.IsHole()){let o=[s];for(let l of i.Childs()){o.push(Nd([l.Contour()])[0]);for(let c of l.Childs())e(c)}t.push(o)}};for(let i of n.Childs())e(i);return t}function Bd(n,t){if(!n.length)return[];let e=new kn.ClipperOffset(3,.004*ys);e.AddPaths(Hh(n),kn.JoinType.jtMiter,kn.EndType.etClosedPolygon);let i=new kn.PolyTree;return e.Execute(i,t*ys),Ud(i)}var ji=n=>{let t=0;for(let e=0,i=n.length;e<i;e++){let[s,o]=n[e],[l,c]=n[(e+1)%i];t+=s*c-l*o}return t/2};function zd(n,t){let e=n.length,i=[],s=9;for(let o=0;o<(t?e:e-1);o++){let l=b=>t?n[(b+e)%e]:n[Math.max(0,Math.min(e-1,b))],c=l(o),u=l(o+1),f=c[2]?c:l(o-1),p=u[2]?u:l(o+2),m=Math.hypot(u[0]-c[0],u[1]-c[1]),g=(b,y,x,R)=>{if(R)return[0,0];let I=Math.hypot(y[0]-b[0],y[1]-b[1])||1,T=Math.hypot(x[0]-b[0],x[1]-b[1]),D=m/(I*.5)*.5*Math.min(1,1);return[(y[0]-b[0])*D,(y[1]-b[1])*D]},v=g(f,u,c,0),M=g(c,p,u,0);for(let b=0;b<s;b++){let y=b/s,x=y*y,R=x*y,I=2*R-3*x+1,T=R-2*x+y,D=3*x-2*R,L=R-x;i.push([I*c[0]+T*v[0]+D*u[0]+L*M[0],I*c[1]+T*v[1]+D*u[1]+L*M[1]])}}return t||i.push(n[e-1].slice(0,2)),i}var Gh=(n,t,e,i,s=0)=>Array.from({length:40},(o,l)=>{let c=l/40*2*Math.PI,u=Math.cos(s*Math.PI/180),f=Math.sin(s*Math.PI/180),p=e*Math.cos(c),m=i*Math.sin(c);return[n+p*u-m*f,t+p*f+m*u]});function d_(n,t,e){let i=zd(e,!1),s=i.length,o=[],l=[],c=[];for(let u=0;u<s;u++){let f=i[Math.max(0,u-1)],p=i[Math.min(s-1,u+1)],m=Math.hypot(p[0]-f[0],p[1]-f[1])||1,g=(n+(t-n)*u/(s-1))/2,v=-(p[1]-f[1])/m*g,M=(p[0]-f[0])/m*g;o.push([i[u][0]+v,i[u][1]+M]),l.unshift([i[u][0]-v,i[u][1]-M])}return c.push([...o,...l],Gh(...i[0],n/2,n/2),Gh(...i[s-1],t/2,t/2)),c}var p_=n=>ji(n)<0?n.slice().reverse():n;function Qi(n){let t=[],e=0;for(let i of n.trim().split(/\s*[;\n]\s*/)){if(!i)continue;let s=/^tourne (-?[\d.]+)$/.exec(i);if(s){e=+s[1];continue}let o=/^(m?)(?:\*(\d+)@([-\d.]+),([-\d.]+),([-\d.]+)\s*)?([+-])([spel])\s+(.*)$/.exec(i);if(!o)throw Error("dessin : "+i);let l=o[8].split(/\s+/),c=l.filter(p=>p.includes(",")).map(p=>{let m=p.endsWith("!"),[g,v]=p.replace("!","").split(",").map(Number);return[g,v,m]}),u=l.filter(p=>!p.includes(",")).map(Number),f=o[7]==="s"?[zd(c,!0)]:o[7]==="p"?[c.map(p=>p.slice(0,2))]:o[7]==="e"?[Gh(...u)]:d_(u[0],u[1],c);if(o[1]&&(f=[...f,...f.map(p=>p.map(([m,g])=>[200-m,g]))]),o[2]){let p=+o[2],[m,g,v]=[+o[3],+o[4],+o[5]];f=Array.from({length:p},(M,b)=>f.map(y=>Od(y,m,g,v+360/p*b))).flat()}f=Rn("union",f.map(p_),null,!0),t=Rn(o[6]==="+"?"union":"moins",t,f,!0)}return e&&(t=t.map(i=>Od(i,100,100,e))),t}var Od=(n,t,e,i)=>{let s=Math.cos(i*Math.PI/180),o=Math.sin(i*Math.PI/180);return n.map(([l,c])=>[t+(l-t)*s-(c-e)*o,e+(l-t)*o+(c-e)*s])};function Wl(n,t){let e=1e9,i=1e9,s=-1e9,o=-1e9;for(let g of n.flat())e=Math.min(e,g[0]),s=Math.max(s,g[0]),i=Math.min(i,g[1]),o=Math.max(o,g[1]);let l=s-e,c=o-i,u=t*2/Math.max(Math.hypot(l,c)*.8,l,c),f=(e+s)/2,p=(i+o)/2,m=([g,v])=>[(g-f)*u,-(v-p)*u];return{S:Rn("union",n.map(g=>g.map(m)),null),f:m,k:u}}var Ms=(n,t)=>{let e=[];for(let i=0;i<n.length;i++){let s=n[i],o=n[(i+1)%n.length],l=Math.max(1,Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/t));for(let c=0;c<l;c++)e.push([s[0]+(o[0]-s[0])*c/l,s[1]+(o[1]-s[1])*c/l])}return e};function Yl(n,t=.004){let e=[];for(let i of n){let s=e[e.length-1];(!s||Math.hypot(i[0]-s[0],i[1]-s[1])>t)&&e.push(i)}for(;e.length>3&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<=t;)e.pop();return e}function tr(n){let t=[],e=[];return n.forEach((i,s)=>{s&&e.push(t.length),t.push(...i)}),{v:t,f:Vh(t.flat(),e,2)}}function Eo({v:n,f:t},e,i=0){n=n.slice();for(let s=0;s<7;s++){let o=new Map,l=[],c=0,u=(f,p)=>{let m=n[f],g=n[p];if(Math.hypot(m[0]-g[0],m[1]-g[1])<=e)return-1;let v=f<p?f*1e6+p:p*1e6+f,M=o.get(v);return M===void 0&&(M=n.length,n.push([(m[0]+g[0])/2,(m[1]+g[1])/2]),o.set(v,M),c++),M};for(let f=0;f<t.length;f+=3){let[p,m,g]=[t[f],t[f+1],t[f+2]],v=u(p,m),M=u(m,g),b=u(g,p),y=(v>=0)+(M>=0)+(b>=0);y?y===3?l.push(p,v,b,v,m,M,b,M,g,v,M,b):y===1?v>=0?l.push(p,v,g,v,m,g):M>=0?l.push(p,m,M,p,M,g):l.push(p,m,b,b,m,g):v<0?l.push(p,m,M,p,M,b,b,M,g):M<0?l.push(p,v,b,v,m,g,v,g,b):l.push(p,v,M,p,M,g,v,m,M):l.push(p,m,g)}if(t=l,!c)break}return{v:n,f:t}}function ei(n,t,e){let i=1e9,s=!1;for(let o of n)for(let l=0,c=o.length-1;l<o.length;c=l++){let[u,f]=o[c],[p,m]=o[l],g=p-u,v=m-f,M=Math.max(0,Math.min(1,((t-u)*g+(e-f)*v)/(g*g+v*v||1)));i=Math.min(i,Math.hypot(u+g*M-t,f+v*M-e)),f>e!=m>e&&t<(p-u)*(e-f)/(m-f)+u&&(s=!s)}return s?i:-i}function Xh(n,t=1.75,e=150){let i=new Float32Array(e*e),s=2*t/(e-1),o=[];for(let u of n)for(let f=0,p=u.length-1;f<u.length;p=f++)o.push(u[p][0],u[p][1],u[f][0]-u[p][0],u[f][1]-u[p][1]);let l=new Float64Array(o),c=l.length;for(let u=0;u<e;u++)for(let f=0;f<e;f++){let p=f*s-t,m=u*s-t,g=1e9,v=!1;for(let M=0;M<c;M+=4){let b=l[M],y=l[M+1],x=l[M+2],R=l[M+3],I=p-b,T=m-y,D=(I*x+T*R)/(x*x+R*R+1e-12);D=D<0?0:D>1?1:D;let L=I-x*D,O=T-R*D,k=L*L+O*O;k<g&&(g=k),y>m!=y+R>m&&p<x*T/R+b&&(v=!v)}i[u*e+f]=(v?1:-1)*Math.sqrt(g)}return(u,f)=>{let p=(u+t)/s,m=(f+t)/s;p=Math.max(0,Math.min(e-1.001,p)),m=Math.max(0,Math.min(e-1.001,m));let g=p|0,v=m|0,M=p-g,b=m-v,y=v*e+g;return(i[y]*(1-M)+i[y+1]*M)*(1-b)+(i[y+e]*(1-M)+i[y+e+1]*M)*b}}function ql(n){let t=2166136261;for(let i of String(n))t=Math.imul(t^i.charCodeAt(0),16777619);let e=()=>{t+=1831565813;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.entre=(i,s)=>i+(s-i)*e(),e.dans=i=>i[Math.floor(e()*i.length)],e}var Pi={papillon:`m+s 102,94! 110,62 132,34 162,20 188,24! 190,46 180,72 164,92 138,102 110,104!
m+s 104,102! 132,103 156,108 170,124 169,144 158,157 153,178! 142,163 126,155 111,136
+l 11 4 100,76 100,100 100,146; +e 100 72 7 7.5
m+l 2.6 2.4 102,68 107,50 121,34; m+e 122 33 4 4
m-s 120,82 126,62 142,46 146,58 138,76; m-s 149,44 162,36 172,38 164,52 152,62; m-s 147,72 160,64 168,64 160,80 148,86
m-s 126,114 140,112 146,122 138,134 128,130; m-e 156 126 5 6`,voilier:`+p 98,16 103,16 103,146 98,146; +s 32,142! 170,142! 152,166 100,170 54,166
+s 107,26! 138,66 154,130! 107,130!; +s 94,38! 76,84 42,130! 94,128!
+s 103,16! 122,20! 103,26!; -l 2 2 112,78 146,84; -l 2 2 112,104 150,108; +l 3.4 2.4 98,131 152,129; +l 2.4 2.4 46,129 100,131; +l 2.4 2.4 95,46 100,40; +l 2.4 2.4 100,34 110,40; -e 72 155 4 4; -e 92 155 4 4; -e 112 155 4 4
+s 14,176 40,168 66,174 100,167 134,174 160,168 188,176 160,178 134,184 100,178 66,184 40,178`,arbre:`+s 86,186! 92,160 90,128 110,128 109,160 116,186! 132,192! 70,192!
+l 10 4 98,140 80,118 62,104; +l 10 4 102,136 122,112 142,98; +l 10 5 100,130 100,90
+e 58 92 30 24; +e 144 88 30 25; +e 74 58 32 27; +e 126 54 33 29; +e 100 34 28 22; +e 100 78 34 26; +e 40 108 14 10; +e 164 106 14 10
-s 88,104 96,98 95,118 90,116; -s 106,100 118,98 110,112; -e 76 82 6 4 20; -e 128 78 7 4 -20; -e 104 56 6 5; -e 60 104 5 3 10`,chat:`+e 118 60 25 21; +s 95,58! 95,28! 116,41!; +s 120,41! 139,27! 142,58!
+s 100,72 136,72 140,98 142,132 146,166 156,176! 58,178! 46,160 48,134 64,108 88,90
+l 13 8 62,170 32,172 18,154 22,130 38,120; -s 118,176! 122,150 126,136 128,152 128,177!
+l 1.8 1 134,64 162,58; +l 1.8 1 134,67 163,68; +l 1.8 1 104,66 78,62; +l 1.8 1 104,69 78,72; -s 107,57 113,54 117,58 112,60; -s 124,58 129,54 134,57 129,60`,theiere:`+e 98 120 50 41; +s 66,84! 98,70 130,84! 128,90! 68,90!; +e 98 66 8 7; +l 20 9 138,134 160,118 166,90 182,76; +p 172,72 190,70 188,80 176,86
+l 9 9 56,98 30,88 14,108 26,136 56,144; +p 70,156 126,156 132,166 64,166; -l 2.4 2.4 68,90 98,93 128,90; -s 98,104 108,116 98,140 88,116; -e 78 122 4 8 20; -e 118 122 4 8 -20`,guitare:`+e 100 148 40 34; +e 100 102 29 26; +p 78,112 122,112 126,134 74,134; +p 94.5,100 105.5,100 104,24 96,24; +s 93,28! 107,28! 111,2! 100,-3 89,2!
m+l 5 6 109,8 120,8; m+l 5 6 109,17 120,17; -e 100 124 12 12; -p 84,158 116,158 116,163 84,163; -p 99,30 101,30 101,96 99,96
tourne 24`,montgolfiere:`+s 100,8 142,20 164,58 150,100 120,134! 80,134! 50,100 36,58 58,20; m+l 2.6 2.6 116,132 111,160; +p 86,156 114,156 111,180 89,180; +l 2.6 2.6 100,132 100,158
m-s 104,20! 118,52 112,122! 105,122! 108,60; m-s 124,24! 148,60 134,106! 126,114! 134,60; +s 100,8 142,20 160,44 100,52 40,44 58,20`,cygne:`+l 15 11 82,134 62,108 70,82 86,62 80,40 60,34; +e 60 36 13 10; +s 50,30! 26,44! 51,46!
+s 66,130 86,108 112,108 142,92 184,70! 178,108 156,142 120,158 84,154; -l 2.6 1.2 108,126 138,118 168,96; -l 2.6 1.2 112,138 140,132 166,114
+s 24,160 60,154 100,157 140,153 184,160 140,166 100,163 60,167; -e 55 34 2.6 2.6`,moulin:`*4@100,84,30 +l 3.6 3 100,84 100,6; *4@100,84,30 +p 101,8 124,10 121,62 101,64
*4@100,84,30 -p 105,12 112,12.6 112,23 105,23; *4@100,84,30 -p 115,13 121,13.6 120.4,23 115,23; *4@100,84,30 -p 105,26 112,26 112,41 105,41; *4@100,84,30 -p 115,26 120.4,26 119.6,41 115,41; *4@100,84,30 -p 105,44 112,44 112,60 105,60; *4@100,84,30 -p 115,44 119.4,44 118.6,59 115,59
+s 80,186! 88,100 100,92 112,100 120,186!; +s 86,102! 100,68 114,102!; +e 100 84 6 6; -s 93,186! 93,166 100,158 107,166 107,186!; -e 100 134 5 6; -e 100 112 4 4; +p 56,184 144,184 150,192 50,192`,chateau:`+p 22,186 22,96 178,96 178,186; +p 22,96 22,88 32,88 32,96; +p 66,96 66,86 76,86 76,96; +p 84,96 84,86 94,86 94,96; +p 106,96 106,86 116,86 116,96; +p 124,96 124,86 134,86 134,96
+p 24,186 24,70 58,70 58,186; +s 18,72! 41,24! 64,72!; +p 142,186 142,70 176,70 176,186; +s 136,72! 159,24! 182,72!; +p 80,110 80,52 120,52 120,110; +s 73,54! 100,4! 127,54!
+l 2 2 41,28 41,10; +p 41,10 58,15 41,20; +l 2 2 159,28 159,10; +p 159,10 176,15 159,20
-s 84,187! 84,150 100,134 116,150 116,187!; -s 95,82! 95,68 100,62 105,68 105,82!; -s 37,104! 37,90 41,85 45,90 45,104!; -s 155,104! 155,90 159,85 163,90 163,104!; -s 66,126! 66,114 70,110 74,114 74,126!; -s 126,126! 126,114 130,110 134,114 134,126!; +p 12,184 188,184 194,192 6,192`,poisson:`+s 22,102 48,74 92,60 134,80 156,98 134,120 92,142 48,130; +s 146,98! 190,52! 176,98 190,148!; +s 70,70! 96,32 130,34! 122,80!; +s 84,134! 98,160 122,162! 112,126!
-e 48 94 5.5 5.5; -l 2.6 2.6 68,76 76,102 66,128; -s 96,78 104,100 94,124 90,100; -s 118,84 124,100 116,116 112,100; -l 2 1 154,96 180,76; -l 2 1 156,102 180,126; -l 2 1.4 94,60 108,42; -l 2 1.4 108,64 120,46`,lapin:`+e 66 84 25 21 -15; +l 15 9 74,70 78,40 92,10; +l 14 9 62,70 56,40 58,8; +s 70,96 102,86 144,100 164,136 156,170 120,180 70,178 62,150 60,118; +e 168 148 14 13
+s 52,176 78,166 100,180! 50,182!; +s 104,170 136,156 164,174 150,182! 98,182!; -e 58 80 4.4 4.4; -l 3 1.6 77,60 81,40 90,20; -s 116,132 140,128 148,150 136,142; +l 1.6 1 48,90 24,84; +l 1.6 1 48,93 24,96`,elephant:`+s 74,54 118,44 160,60 178,92 176,132! 176,182! 150,182! 148,142 112,144! 110,182! 84,182! 82,140 66,116; +e 60 76 36 34; +s 66,46 92,52 100,86 82,110 64,96
+l 25 11 38,86 26,120 26,150 40,164 52,154; +s 42,110! 34,132 52,140 66,132! 54,126 56,110!; +l 5 3 174,80 188,104 184,126; +e 184 130 4 7
-l 2.8 2.8 70,50 96,60 98,88 80,106 68,98; -e 46 72 3.6 3.6; -l 2.4 1 130,142 128,120`,girafe:`+s 92,122 124,112 156,124 162,144 150,152 104,152 88,142; +l 26 12 100,134 82,92 74,42; +s 70,48 58,48 34,58 30,50 50,34 72,26 84,34 82,48; +l 4 3.4 72,30 70,12; +l 4 3.4 80,32 82,14; +e 70 11 4 4; +e 82 13 4 4; +s 82,34 100,30! 90,44
+l 11 6 98,146 96,170 96,194; +l 11 6 112,148 114,172 112,194; +l 12 6 144,146 146,170 142,194; +l 12 6 154,142 162,168 160,194; +l 4 2 160,130 174,148 172,168; +e 172 170 4 7; -e 52 44 3 3
-s 84,64 92,62 94,72 87,76; -s 80,52 85,50 87,57 82,59; -s 90,84 98,82 101,92 94,96; -s 100,104 108,106 108,118 100,116; -s 114,122 126,120 126,132 114,134; -s 134,122 146,126 144,136 134,134; -s 104,128 109,128 108,140 102,138; -s 118,140 130,138 132,146 120,147`,baleine:`+s 14,112 30,82 74,68 118,78 148,96 168,84 176,98 158,122 128,144 84,154 36,144; +s 160,96! 154,66 136,50! 162,48 178,66 196,48 198,70 176,98!; +s 74,140! 96,176 112,172! 100,138!
-e 44 110 4 4; -s 18,120! 40,128 66,124 40,133; -l 2 2 30,138 60,146 92,146; -l 2 2 40,132 70,140 106,136
+l 6 4 70,72 70,48 56,30 42,34; +l 6 4 70,72 71,48 86,28 100,34; +l 4 3 70,60 70,26; +e 40 38 4 6; +e 102 38 4 6; +e 70 22 4 6`,cheval:`+s 82,96 112,92 146,86 164,96 166,116 154,128 122,124 92,128 78,116; +s 94,120 74,104 60,72 62,50 72,44 96,72 108,96; +s 72,40 62,46 36,64 26,74 32,82 46,78 66,72 80,62; +p 64,48 66,28 76,44
+l 12 6 90,118 66,132 50,122; +l 6 6 50,122 44,136; +l 12 6 96,120 82,146 60,154; +l 6 7 60,154 52,166; +l 16 7 154,112 170,136 160,156; +l 7 7 160,156 178,174; +l 15 7 150,116 144,142 124,156; +l 7 7 124,156 132,178
+s 160,92 176,82 194,92 196,112! 186,104 174,106 164,104; +s 74,38 92,42 106,62 114,86! 102,80 104,72! 92,68 94,58! 82,52; -e 56 58 2.6 2.6; -e 31 74 1.8 1.8`,escargot:`+s 20,176! 34,164 70,164 130,160 166,150 164,176! ; +e 92 113 51 51; +s 60,158! 92,150 130,158! 130,168! 60,168!; +l 20 15 146,166 164,142 164,112; +e 164 106 13 11; +l 4 3 160,98 152,72; +l 4 3 168,98 176,72; +e 151 69 5 5; +e 177 69 5 5
-l 5 4 130,130 131,108 118,80 86,74 60,96 60,126 82,144 108,136 118,112 104,94 84,98 80,114 92,122; -e 170 104 2.4 2.4`,hibou:`+s 64,52! 52,22! 76,34 100,30 124,34 148,22! 136,52! 146,88 142,130 118,160 100,166 82,160 58,130 54,88; m+s 138,70! 156,96 154,134 140,158! 134,120
m-e 118 62 13 13; m+e 118 62 6 6; m+l 3 3 104,58 133,64; -s 94,76! 106,76! 100,90!; -s 88,102 94,98 94,108 88,110; -s 106,98 112,102 112,110 106,108; -s 97,114 103,114 102,124 98,124; -s 82,120 88,118 89,128 83,128; -s 112,118 118,120 117,128 111,128; -s 92,134 98,133 98,142 93,142; -s 102,133 108,134 107,142 102,142
+l 9 5 16,174 70,166 130,168 186,158; +l 5 3 150,166 170,146 176,132; +s 172,134 178,114 190,122 182,136; +s 30,172 22,156 36,152 40,168; m+l 6 5 110,156 110,170`,renard:`+s 56,92 44,70 60,60 78,62 92,78 100,100 116,114 124,148 122,180! 46,180! 50,150 52,120; +s 62,64! 18,86! 26,92 58,100; +s 58,66! 58,34! 76,60!; +s 74,64! 84,34! 92,74!
+s 104,176 134,178 164,166 178,136 172,104 160,86! 154,112 142,130 120,140 108,158; -e 52 78 3.2 3.2; -s 156,96! 164,120 152,140 146,134; -s 72,180! 74,152 78,142 82,154 82,180!; -s 64,104 78,112 74,134 66,124; -l 2 1.2 100,136 108,156 104,172`,cerf:`+s 78,92 110,96 146,92 160,104 156,124 128,130 94,132 76,120; +l 24 15 88,112 72,86 66,64; +s 72,54 60,52 36,68 32,76 42,80 62,76 76,70; +s 72,58! 92,52! 84,66!
+l 8 5 86,126 86,158 82,190; +l 8 5 98,128 102,160 100,190; +l 11 5 146,120 152,152 146,190; +l 11 5 154,114 166,150 162,190; +s 154,98 168,92 166,110 158,110
+l 4.4 2.6 68,56 58,34 34,22 28,4; +l 3.4 2 50,28 46,8; +l 3.4 2 60,40 38,42; +l 3.4 2 37,24 20,24; +l 4.4 2.6 74,56 82,34 106,24 112,4; +l 3.4 2 88,30 90,8; +l 3.4 2 80,42 102,42; +l 3.4 2 103,26 122,26; -e 56 62 2.6 2.6
-e 100 106 3 3; -e 114 104 3 3; -e 128 103 3 3; -e 107 114 3 3; -e 122 113 3 3; -e 137 111 3 3; +p 66,188 178,188 184,193 60,193`,phare:`+p 84,164 91,70 109,70 116,164; +p 84,70 84,64 116,64 116,70; +p 90,64 90,44 110,44 110,64; +s 87,45! 100,28 113,45!; +l 2.4 2 100,32 100,18; +e 100 18 2.8 2.8; -p 93.4,47 98.4,47 98.4,61 93.4,61; -p 101.6,47 106.6,47 106.6,61 101.6,61
-p 90.4,84 109.6,84 110.6,97 89.4,97; +p 97,82 103,82 103,99 97,99; -p 87.6,112 112.4,112 113.6,126 86.4,126; +p 97,110 103,110 103,128 97,128; -s 96,164! 96,152 100,147 104,152 104,164!
+s 40,178 60,162 84,160 120,160 150,166 166,178 180,190! 20,190!; +p 116,170 116,142 152,142 152,170; +p 111,143 122,126 146,126 157,143; +p 142,128 142,116 149,116 149,128; -p 122,150 130,150 130,158 122,158; -p 138,150 146,150 146,158 138,158; +l 3 2 84,67 78,56; +l 3 2 116,67 122,56`,ancre:`+e 100 30 16 16; -e 100 30 8.6 8.6; +l 11 12 100,42 100,168; +p 66,56 134,56 134,66 66,66; m+e 136 61 7.6 7.6; +l 12 12 34,128 52,160 100,178 148,160 166,128; m+s 178,140! 168,106! 144,134! 160,138
+l 6 6 108,28 134,34 146,58 128,84 104,92 76,104 72,128 92,140 112,144 124,150`,triskell:`*3@100,100,0 +l 17 9 100,100 92,76 104,52 128,46 146,62 142,84 124,88 116,74 124,66; +e 100 100 13 13; +e 100 100 92 92; -e 100 100 81 81
*3@100,100,0 +l 17 9 100,100 92,76 104,52 128,46 146,62 142,84 124,88 116,74 124,66; *3@100,100,38 +l 5 5 124,22 113,34; *3@100,100,0 +e 119 78 5 5`,hermine:`+s 100,60 112,84 118,120 128,154 142,186! 118,172 106,194! 100,176 94,194! 82,172 58,186! 72,154 82,120 88,84
+s 100,4 114,20 100,38 86,20; m+s 108,40 124,26 138,40 124,54; +e 100 40 6 24; +l 6 6 90,40 110,40; -s 100,84 105,112 100,150 95,112; m-s 110,124 118,150 112,156 108,140`,mouette:`+s 72,108 86,96 108,96 132,108 160,124! 128,128 96,126 78,118; +e 70 104 13 10; +s 60,101! 42,110! 61,110!; +s 84,102! 70,70 40,42 6,40! 30,50 40,60! 54,72 70,96 92,118; +s 96,102! 106,62 142,30 188,18! 164,34 158,46! 142,52 138,62! 124,72 116,100 112,118
-l 2.2 1.2 92,104 80,76 58,58; -l 2.2 1.2 106,102 118,72 142,50; -e 67 101 2.2 2.2; +s 140,116! 172,118! 164,126 172,136! 136,126!; +l 3 2 100,124 116,140; +l 3 2 108,124 124,138; +s 6,40! 30,50 40,60 28,54`,macareux:`+s 78,60 80,42 96,32 114,36 124,52 124,70 138,92 146,122 138,150 122,168 104,172 88,164 78,142 76,112 82,86; +s 84,42! 66,42 48,58 44,72! 58,74 72,78 84,76!; +s 132,140! 150,164 156,180! 136,172 118,164!
+l 6 5 100,166 98,182; +l 6 5 114,166 114,182; +s 84,186! 98,176 106,186!; +s 102,187! 114,176 124,187!; +s 40,196! 52,184 90,182 130,183 160,186 172,196!
-s 84,56 96,46 110,50 114,62 104,72 90,70; +e 98 57 4.6 4.6; +l 2.6 1.6 98,57 114,60; -l 2.2 1.8 74,44 64,58 68,76; -l 2.2 1.6 64,46 55,60 57,73
-s 84,98! 94,92 104,104 106,130 100,152 88,150 84,130; -l 2.6 1.4 122,94 130,122 122,150; -l 2.6 1.4 114,100 120,124 114,146`,dolmen:`+s 42,186! 48,120 56,98 72,100 74,140 78,186!; +s 86,186! 90,136 94,104 106,104 110,140 112,186!; +s 126,186! 128,130 132,100 146,100 154,130 160,186!; +s 24,94 40,74 90,64 140,62 176,74 184,90 160,102 110,106 60,104
+s 4,188 40,182 100,184 160,182 198,188 196,194! 6,194!; +s 168,188! 168,150 174,128 184,134 190,160 192,188!; +l 2 1 16,186 10,166; +l 2 1 20,186 22,162; +l 2 1 24,186 32,170; +l 2 1 118,186 116,170; +l 2 1 120,186 124,172; -l 2.4 1.4 60,84 90,78 118,80; -s 134,82 150,80 160,86 146,90`,chalutier:`+s 12,112! 44,130 100,134 160,132 180,118! 172,160 160,168 44,168 28,146; +p 98,134 98,92 146,92 146,134; +p 92,94 92,86 152,86 152,94; -p 104,98 116,98 116,112 104,112; -p 121,98 133,98 133,112 121,112; +l 4 3 122,88 122,40; +l 3 2 122,58 160,74; +l 3 2 122,58 98,72
+l 5 4 60,134 60,46; +l 3.4 3 60,120 28,64; +l 1.8 1.8 60,48 122,42; +l 1.8 1.8 60,48 14,114; +l 1.8 1.8 122,42 176,120; +p 122,40 142,46 122,52; -e 40 140 4 4; +s 160,132 174,96 186,98 184,122; -l 2 2 176,102 172,122; -l 2.4 2.4 34,152 100,158 166,152
+s 4,176 40,164 70,172 100,164 130,172 160,164 196,176 160,176 130,184 100,176 70,184 40,176`,chapelle:`+p 50,186 50,120 140,120 140,186; +p 42,122 64,88 128,88 148,122; +p 118,186 118,84 158,84 158,186; +p 114,86 114,80 162,80 162,86; +p 124,80 124,58 152,58 152,80; +s 120,60! 138,6! 156,60!; +l 2.6 2.6 138,12 138,-8; +l 2.6 2.6 132,-2 144,-2
-s 131,80! 131,68 138,62 145,68 145,80!; +e 138 71 4 5; +l 2 2 138,62 138,70; -s 130,187! 130,162 138,150 146,162 146,187!; -e 138 112 9 9; *6@138,112,0 +l 1.8 1.8 138,112 138,102; -s 60,164! 60,142 67,132 74,142 74,164!; -s 88,164! 88,142 95,132 102,142 102,164!; +l 2 2 67,130 67,166; +l 2 2 95,130 95,166
+s 6,188 60,182 140,182 194,188 192,194! 8,194!; +l 5 3 28,186 28,160; +l 4 4 18,168 38,168; +e 28 168 7 7; -e 28 168 0.1 0.1`,port:`+p 6,184 6,168 194,168 194,184; +s 6,176 50,182 100,177 150,182 194,176 194,186 150,190 100,185 50,190 6,186; +p 148,170 153,74 169,74 174,170; +p 146,76 146,70 176,70 176,76; +p 152,70 152,54 170,54 170,70; +s 148,55! 161,38 174,55!; -p 154.6,57 159.4,57 159.4,68 154.6,68; -p 162.6,57 167.4,57 167.4,68 162.6,68; -p 154,90 168,90 168.6,104 153.4,104; -p 152,122 170,122 170.8,136 151.2,136; +p 159.4,88 162.6,88 162.6,138 159.4,138
+p 8,170 8,122 42,122 42,170; +p 3,124 16,100 34,100 47,124; +p 30,102 30,90 37,90 37,102; +p 42,170 42,136 72,136 72,170; +p 38,138 48,118 66,118 77,138; +p 48,120 48,108 55,108 55,120; -p 14,130 22,130 22,140 14,140; -p 28,130 36,130 36,140 28,140; -s 20,169! 20,152 25,148 30,152 30,169!; -p 50,144 57,144 57,153 50,153; -p 61,144 68,144 68,153 61,153
+s 76,152! 100,158 144,150! 138,170 84,170; +l 3 2.4 108,158 108,72; +s 108.6,78! 127,108 134,146! 108.6,146!; +s 107.4,84! 96,116 82,146! 107.4,146!; -l 1.4 1.4 111.4,86 111.4,144; +l 2 2 108,146 130,146; -l 1.6 1.6 111,120 130,124`};Pi.hirondelle=`+s 100,52! 108,66 111,92 106,122 100,138 94,122 89,92 92,66; m+s 105,74! 128,58 158,58 198,88! 164,82 138,92 108,112!; m+s 100,116! 113,146 134,190! 108,160 100,140!
m-l 2.2 1 116,84 146,72 176,78; m-l 2.2 1 114,94 138,82 156,80; m-s 103,72 106,82 104,92 101,84; tourne -38`.replace("; tourne",`
tourne`);var cn=[0,0,14],ni=-9,Ss=(n,t,e,i,s)=>{let l=-s,c=i;return Rn("inter",n,[[[t+l*9,e+c*9],[t-l*9,e-c*9],[t-l*9+i*9,e-c*9+s*9],[t+l*9+i*9,e+c*9+s*9]].map(u=>u)].map(u=>ji(u)<0?u.reverse():u),!0)};function m_(n,t,e){return t.map(([s,o],l)=>{let c=[[[-9,-9],[9,-9],[9,9],[-9,9]]];return t.forEach(([u,f],p)=>{if(l===p||!c.length)return;let m=u-s,g=f-o,v=Math.hypot(m,g)||1e-6;c=g_(c,(s+u)/2+m/v*e,(o+f)/2+g/v*e,m/v,g/v)}),c})}function g_(n,t,e,i,s){let o=n[0],l=[],c=u=>(u[0]-t)*i+(u[1]-e)*s;for(let u=0;u<o.length;u++){let f=o[u],p=o[(u+1)%o.length],m=c(f),g=c(p);if(m<=0&&l.push(f),m*g<0){let v=m/(m-g);l.push([f[0]+(p[0]-f[0])*v,f[1]+(p[1]-f[1])*v])}}return l.length>2?[l]:[]}function kd(n,t,e,i,s){let o=[],l=[];for(let c=0;c<6e3&&l.length<900;c++){let u=[i.entre(-e,e),i.entre(-e,e)];s(...u)>0&&l.push(u)}o=l.slice(0,t);for(let c=0;c<6;c++){let u=o.map(()=>[0,0,0]);for(let f of l){let p=1e9,m=0;o.forEach((g,v)=>{let M=(g[0]-f[0])**2+(g[1]-f[1])**2;M<p&&(p=M,m=v)}),u[m][0]+=f[0],u[m][1]+=f[1],u[m][2]++}o=o.map((f,p)=>u[p][2]?[u[p][0]/u[p][2],u[p][1]/u[p][2]]:f)}return o}function v_(n,t,e){let i=Array.from({length:4},(s,o)=>{let l=n()*6.283,c=e*n.entre(.7,1.4)*(1+o*.35);return[Math.cos(l)*c,Math.sin(l)*c,n()*6.283,t/(1+o*.8)*.55]});return(s,o)=>{let l=0,c=0,u=0;for(let[f,p,m,g]of i){let v=f*s+p*o+m;l+=g*Math.sin(v);let M=g*Math.cos(v);c+=M*f,u+=M*p}return[l,c,u]}}var Zh=class{constructor(){this.p=[],this.n=[],this.i=[],this.m=[]}get nb(){return this.p.length/3}point(t,e,i){this.p.push(...t);let s=Math.hypot(...e)||1;return this.n.push(e[0]/s,e[1]/s,e[2]/s),this.m.push(i),this.nb-1}},__={eclats:{nb:13,prof:1.15,ep:.11,bombe:.5,pente:.55},bloc:{nb:8,prof:1.15,ep:.33,bombe:.5,pente:.7,rond:1},lames:{nb:9,prof:1.1,ep:.13,bombe:.15,pente:.3},colonnes:{nb:34,prof:.75,ep:.42,bombe:0,pente:.35},spirale:{nb:12,prof:1.15,ep:.1,bombe:.25,pente:.5},voiles:{nb:6,prof:.95,ep:.07,bombe:.9,pente:.8},galets:{nb:16,prof:1.05,ep:.26,bombe:0,pente:.2,rond:1}};function x_(n,t,e,i,s,o){if(n==="lames"){let f=s.dans([.35,-.4,.2,1.2,1.9])+s.entre(-.15,.15),p=Math.cos(f),m=Math.sin(f),g=e.nb,v=2.3*i/g,M=[];for(let b=0;b<g;b++){let y=-1.15*i+b*v,x=b?Ss(t,p*(y-.02),m*(y-.02),p,m):t;b<g-1&&x.length&&(x=Ss(x,p*(y+v+.02),m*(y+v+.02),-p,-m)),M.push({P:x,c:[p*(y+v/2),m*(y+v/2)],k:b/g})}return M}if(n==="spirale"){let f=kd(t,1,i,s,o)[0],p=e.nb,m=i*.34,g=[],v=s()*6.283;for(let M=0;M<p;M++){let b=v+M/p*6.2832,y=v+(M+1)/p*6.2832,x=Ss(t,f[0]- -Math.sin(b)*.02,f[1]-Math.cos(b)*.02,-Math.sin(b),Math.cos(b));x.length&&(x=Ss(x,f[0]+-Math.sin(y)*.02,f[1]+Math.cos(y)*.02,Math.sin(y),-Math.cos(y))),g.push({P:x,c:[f[0]+Math.cos((b+y)/2)*i*.6,f[1]+Math.sin((b+y)/2)*i*.6],k:M/p})}return g}let c=kd(t,e.nb,i,s,o);return m_(t,c,n==="voiles"?.07:.02).map((f,p)=>({P:f.length?Rn("inter",t,f,!0):[],c:c[p],k:s()}))}function y_(n,{style:t="eclats",graine:e=1,lumiere:i=cn,fin:s=.12,R:o=1.5,nb:l,prof:c,ajours:u=!0,z0:f=0,billes:p=2}={}){let m={...__[t]};l&&(m.nb=l),c&&(m.prof=c);let g=ql(e+t),v=n.flat(),M=new Zh,b=i,y=o/1.5,x=Xh(v,o*1.25),R=(H,Y,tt)=>{let G=(b[2]-tt)/b[2];return[b[0]+(H-b[0])*G,b[1]+(Y-b[1])*G,tt]},I=x_(t,v,m,o,g,x).flatMap(H=>H.P.length?Rn("union",H.P,null).filter(Y=>Math.abs(ji(Y[0]))>.0012).map(Y=>({...H,r:Y})):[]),T=I.length;if(I.forEach((H,Y)=>{let tt=0,G=0;for(let lt of H.r[0])tt+=lt[0],G+=lt[1];H.o=[tt/H.r[0].length,G/H.r[0].length],H.a=Math.abs(ji(H.r[0])),H.z=t==="spirale"?(H.k*2-1)*m.prof:t==="lames"?Math.sin(H.k*g.entre(9.5,10)+1)*m.prof:g.entre(-m.prof,m.prof)}),!["spirale","lames"].includes(t))for(let H=0;H<40;H++)for(let Y of I){let tt=0;for(let G of I)if(Y!==G){let lt=Math.hypot(Y.o[0]-G.o[0],Y.o[1]-G.o[1]);if(lt<1.1){let at=Y.z-G.z;tt+=(at>=0?1:-1)*.05*(1.1-lt)*Math.exp(-Math.abs(at)*1.6)}}Y.z=Math.max(-m.prof,Math.min(m.prof,Y.z+tt))}let D=m.vague?v_(g,m.vague,m.freq/y):null;for(let H of I){let Y=g()*6.283,tt=m.pente*g.entre(.4,1),G=Math.cos(Y)*tt,lt=Math.sin(Y)*tt,at=m.bombe*g.entre(-1,1)/y,Mt=g.entre(-.6,1);H.f=D||((Bt,Zt)=>{let $t=Bt-H.o[0],re=Zt-H.o[1];return[G*$t+lt*re+at*($t*$t+Mt*re*re),G+2*at*$t,lt+2*at*Mt*re]}),H.e=m.ep*y*(t==="colonnes"?g.entre(.5,1.7):g.entre(.75,1.3)),H.teinte=g()}let L=(H,Y,tt)=>H.f(Y,tt)[0]*1+H.z*y+f,O=m.rond;for(let H of I)M_(M,H,H.r,L,R,s*y,O?.11*y:.022*y,O,m.nb===1?x:O?Xh(H.r,o*1.25,90):null);let k=v,P=I.map((H,Y)=>Y),C=H=>P[H]===H?H:P[H]=C(P[H]),z=[];for(let H=0;H<T;H++)for(let Y=H+1;Y<T;Y++){let tt=I[H].r[0],G=I[Y];if(Math.hypot(I[H].o[0]-G.o[0],I[H].o[1]-G.o[1])>2.4*y)continue;let lt=null,at=0;for(let Mt of E_(tt))if(ei(G.r,...Mt)>-.03){let Zt=x(...Mt);Zt>at&&(at=Zt,lt=Mt)}lt&&at>.004&&z.push([H,Y,lt,at])}z.sort((H,Y)=>Y[3]-H[3]);let Z=0;for(let[H,Y,tt,G]of z){let lt=C(H),at=C(Y),Mt=lt!==at;if(!Mt&&(G<.1||g()>.22))continue;Mt&&(P[lt]=at);let Bt=L(I[H],...tt),Zt=L(I[Y],...tt);if(Math.abs(Bt-Zt)<.04)continue;let $t=Math.min(.03*y,G*.55);Wh(M,R,tt,Math.min(Bt,Zt)-.03,Math.max(Bt,Zt)+.03,$t),G>.07&&Bt!==Zt&&(Yh(M,R,tt,Bt+Math.sign(Bt-Zt)*(I[H].e+.02),Math.min(G*.7,.06*y)),Yh(M,R,tt,Zt+Math.sign(Zt-Bt)*(I[Y].e+.02),Math.min(G*.7,.06*y))),Z++}for(let H=0;H<12;H++){let Y=null;for(let Zt=0;Zt<T;Zt++)for(let $t=0;$t<T;$t++)if(Zt!==$t&&C(Zt)!==C($t)){for(let re of I[Zt].r)for(let rt of w_(re))if(ei(I[$t].r,...rt)>-.002){let Ct=Math.max(0,ei(k,...rt));(!Y||Ct>Y[3])&&(Y=[Zt,$t,rt,Ct])}}if(!Y)break;let[tt,G,lt,at]=Y;P[C(tt)]=C(G);let Mt=L(I[tt],...lt),Bt=L(I[G],...lt);Math.abs(Mt-Bt)>.03&&(Wh(M,R,lt,Math.min(Mt,Bt)-.03,Math.max(Mt,Bt)+.03,Math.max(.007,Math.min(.03*y,at*.6))),Z++)}if(p){let H=[];for(let tt=0;tt<500;tt++){let G=[g.entre(-o,o),g.entre(-o,o)],lt=x(...G);lt>.13*y&&H.push([...G,lt])}H.sort((tt,G)=>G[2]-tt[2]);let Y=[];for(let[tt,G,lt]of H){if(Y.length>=p)break;if(Y.some(re=>Math.hypot(re[0]-tt,re[1]-G)<.7*y))continue;Y.push([tt,G]);let at=I.find(re=>ei(re.r,tt,G)>0);if(!at)continue;let Mt=L(at,tt,G),Bt=at.z>0?-1:1,Zt=Math.min(lt*.82,.3*y),$t=Mt+Bt*(g.entre(.45,.8)*y+Zt);Wh(M,R,[tt,G],Math.min(Mt,$t),Math.max(Mt,$t),.03*y),Yh(M,R,[tt,G],$t,Zt)}}let K=new Set(P.map((H,Y)=>C(Y))).size,nt=0;for(let H=0;H<M.p.length;H+=3)nt=Math.max(nt,Math.hypot(M.p[H],M.p[H+1],M.p[H+2]-f));return{p:new Float32Array(M.p),n:new Float32Array(M.n),i:new Uint32Array(M.i),m:new Float32Array(M.m),morceaux:T,ilots:K,tiges:Z,rayon:nt}}function M_(n,t,e,i,s,o,l,c,u){if(e=e.map(T=>Ms(Yl(T),o)).filter(T=>T.length>2),!e.length)return;let f=l,p=[],m=c?4:1;for(let T=0;T<4&&!p.length;T++,f*=.5)p=Bd(e,-f);f*=2,p.length||(f=0);let g=t.teinte<1?t.teinte*.9:.5,v=e,M=(T,D)=>Math.min(1,(u?u(T,D):ei(v,T,D))/(c?.34:.06)),b=(T,D,L)=>c?t.e*(.16+.84*Math.sqrt(Math.max(0,1-(1-L)**2))):t.e*(L<.001?.55:1),y=(T,D)=>{},x=(T,D,L,O,k)=>{let[,P,C]=t.f(T,D),z=i(t,T,D)+L*b(T,D,O),Z=-P*L,K=-C*L;return k&&(Z+=k[0],K+=k[1]),n.point(s(T,D,z),[Z,K,L],g)},R=(T,D)=>{let O=M(T+.012,D)-M(T-.012,D),k=M(T,D+.012)-M(T,D-.012),P=Math.max(.02,M(T,D)),C=t.e*.84*(1-P)/Math.sqrt(Math.max(.02,1-(1-P)**2))/(2*.012);return[-O*C,-k*C]};if(c){let T=Eo(tr(e),o*.8);for(let D of[1,-1]){let L=n.nb;for(let[O,k]of T.v){let P=Math.max(0,M(O,k));x(O,k,D,P,P<1?R(O,k):null)}for(let O=0;O<T.f.length;O+=3)Zl(n,L+T.f[O],L+T.f[O+1],L+T.f[O+2],D)}I(e,.16*t.e,.16*t.e);return}if(f){for(let L of p){let O=Eo(tr(L.map(k=>Ms(Yl(k),o))),o*1.02);for(let k of[1,-1]){let P=n.nb;for(let[C,z]of O.v)x(C,z,k,1);for(let C=0;C<O.f.length;C+=3)Zl(n,P+O.f[C],P+O.f[C+1],P+O.f[C+2],k)}}let T=p.flat().map(L=>Ms(Yl(L),o)),D=Rn("moins",e,T);for(let L of D){let O=tr(L);for(let k of[1,-1]){let P=n.nb;for(let[C,z]of O.v){let Z=ei(v,C,z)<f*.5,K=S_(v,C,z);x(C,z,k,Z?0:1,[K[0]*.9,K[1]*.9])}for(let C=0;C<O.f.length;C+=3)Zl(n,P+O.f[C],P+O.f[C+1],P+O.f[C+2],k)}}}else{let T=tr(e);for(let D of[1,-1]){let L=n.nb;for(let[O,k]of T.v)x(O,k,D,0);for(let O=0;O<T.f.length;O+=3)Zl(n,L+T.f[O],L+T.f[O+1],L+T.f[O+2],D)}}I(e,t.e*.55,t.e*.55);function I(T,D,L){T.forEach((O,k)=>{let P=O.length,C=(k?-1:1)*Math.sign(ji(O))*(k?-1:1),z=O.map((Z,K)=>{let nt=O[(K+P-1)%P],H=O[(K+1)%P],Y=(at,Mt)=>{let Bt=Math.hypot(Mt[0]-at[0],Mt[1]-at[1])||1;return[(Mt[1]-at[1])/Bt*C,-(Mt[0]-at[0])/Bt*C]},tt=Y(nt,Z),G=Y(Z,H);return tt[0]*G[0]+tt[1]*G[1]>.6?[[tt[0]+G[0],tt[1]+G[1]],[tt[0]+G[0],tt[1]+G[1]]]:[tt,G]});for(let Z=0;Z<P;Z++){let K=(Z+1)%P,nt=O[Z],H=O[K],Y=i(t,...nt),tt=i(t,...H),G=[...z[Z][1],0],lt=[...z[K][0],0],at=n.nb;n.point(s(...nt,Y+D),G,g),n.point(s(...nt,Y-L),G,g),n.point(s(...H,tt+D),lt,g),n.point(s(...H,tt-L),lt,g),C>0?n.i.push(at,at+1,at+2,at+2,at+1,at+3):n.i.push(at,at+2,at+1,at+2,at+3,at+1)}})}}var Zl=(n,t,e,i,s)=>{let o=n.p,l=(u,f)=>o[u*3+f];((l(e,0)-l(t,0))*(l(i,1)-l(t,1))-(l(e,1)-l(t,1))*(l(i,0)-l(t,0)))*s>=0?n.i.push(t,e,i):n.i.push(t,i,e)};function S_(n,t,e){let s=ei(n,t+.006,e)-ei(n,t-.006,e),o=ei(n,t,e+.006)-ei(n,t,e-.006),l=Math.hypot(s,o)||1;return[-s/l,-o/l]}function Wh(n,t,e,i,s,o){let c=n.nb;for(let u=0;u<=8;u++){let f=u/8*6.28318,p=Math.cos(f),m=Math.sin(f);for(let g of[i,s])n.point(t(e[0]+p*o,e[1]+m*o,g),[p,m,0],1)}for(let u=0;u<8;u++){let f=c+u*2;n.i.push(f,f+2,f+1,f+1,f+2,f+3)}}function Yh(n,t,e,i,s){let o=t(e[0],e[1],i),l=s>.12?20:10,c=l/2,u=n.nb;s*=.96*(14-i)/14;for(let f=0;f<=c;f++)for(let p=0;p<=l;p++){let m=p/l*6.28318,g=f/c*Math.PI,v=[Math.sin(g)*Math.cos(m),Math.sin(g)*Math.sin(m),Math.cos(g)];n.point([o[0]+v[0]*s,o[1]+v[1]*s,o[2]+v[2]*s],v,1)}for(let f=0;f<c;f++)for(let p=0;p<l;p++){let m=u+f*(l+1)+p;n.i.push(m,m+l+1,m+1,m+1,m+l+1,m+l+2)}}var qh=new Map;function b_(n,t=1.5){let e=n+t;return qh.has(e)||qh.set(e,Wl(Qi(Pi[n]),t)),qh.get(e)}function wo(n){let{S:t}=b_(n.id),e=n.lumiere||cn,i=t.flat(),s=[],o=n.coupes?T_(i,n.coupes):[t];return o.forEach((l,c)=>{let u=1e9,f=-1e9,p=1e9,m=-1e9;for(let[D,L]of l.flatMap(O=>O[0]))u=Math.min(u,D),f=Math.max(f,D),p=Math.min(p,L),m=Math.max(m,L);let g=o.length>1?(u+f)/2:0,v=o.length>1?(p+m)/2:0,M=o.length>1?Math.max(f-u,m-p)/2:1.5,b=o.length>1?(n.z||[1.9,-1.9,0])[c]:0,y=(e[2]-b)/e[2],x=[e[0]+(g-e[0])*y,e[1]+(v-e[1])*y,b],R=l.map(D=>D.map(L=>L.map(([O,k])=>[(O-e[0])*y+e[0]-x[0],(k-e[1])*y+e[1]-x[1]]))),I=[e[0]-x[0],e[1]-x[1],e[2]-b],T=y_(R,{style:Array.isArray(n.style)?n.style[c]:n.style,graine:n.id+(n.graine||0)+c,lumiere:I,R:M*y,nb:n.nb,prof:n.prof,billes:n.billes});s.push({...T,pos:x})}),{objets:s,S:t,lumiere:e,parts:o}}function T_(n,t){let e=[n];for(let[s,o,l]of t){let c=Math.cos(l*Math.PI/180),u=Math.sin(l*Math.PI/180),f=e.length-1,p=e[f];e.splice(f,1,Ss(p,s-c*.015,o-u*.015,c,u),Ss(p,s+c*.015,o+u*.015,-c,-u))}let i=e.map(s=>Rn("union",s,null).sort((o,l)=>Math.abs(ji(l[0]))-Math.abs(ji(o[0]))));return i.forEach((s,o)=>{for(let l=s.length-1;l>0;l--)for(let c=0;c<i.length;c++)if(c!==o){let u=Rn("union",i[c].flat(),s[l]);if(u.length<=i[c].length){i[c]=u,s.splice(l,1);break}}}),i}function E_(n){let t=Ms(n,.06),e=[];for(let i=0;i<t.length;i++){let s=t[i],o=t[(i+1)%t.length];e.push(s,[(s[0]+o[0])/2,(s[1]+o[1])/2])}return e}var w_=n=>{let t=Ms(n,.02),e=[];for(let i=0;i<t.length;i++){let s=t[i],o=t[(i+1)%t.length];e.push([(s[0]+o[0])/2,(s[1]+o[1])/2])}return e};var Cr=3.6,Pr=-4.4,A_=$,Jl={eco:{pr:1,m:512,ech:0,omb:0,pous:40},standard:{pr:1.5,m:1024,ech:4,omb:1024,pous:90},haute:{pr:2,m:1024,ech:4,omb:2048,pous:160},ultra:{pr:3,m:2048,ech:4,omb:2048,pous:240}},Vd={atelier:{mur:0,a:"#c58a52",b:"#8a5530",sol:"#4a2814",lum:"#ffd79a",amb:"#3a2114",ombre:"#1d0d08",socle:"#4a2614",rim:"#ff9a52"},animal:{mur:1,a:"#456577",b:"#1a3644",sol:"#2b2018",lum:"#ffdca0",amb:"#10252b",ombre:"#040e12",socle:"#1d3540",rim:"#7fd0b0"},bretagne:{mur:2,a:"#7f7f80",b:"#30363f",sol:"#262c33",lum:"#ffd9a6",amb:"#15273c",ombre:"#070f1a",socle:"#39424c",rim:"#7fb0e8"}},$l=class{constructor(t,e="standard"){this.toile=t;let i=this.r=new Ul({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});i.toneMapping=$a,i.toneMappingExposure=1.08,i.shadowMap.enabled=!0,i.shadowMap.type=Ha,i.shadowMap.autoUpdate=!1,this.s=new Zi,this.s.background=new ee("#050302"),this.cam=new an(46,1,.5,60),this.camL=new an(30,1,1,40),this.L=new A_(...cn),this.sculptures=[],this.socles=[],this.vue={zoom:1,dx:0,dy:0},this.eclat=1,this.chaleur=0;let s=this.cle=new ao("#ffd79a",900,0,.34,.5,2);s.castShadow=!0,s.shadow.bias=-6e-4,s.shadow.normalBias=.02,s.shadow.camera.near=6,s.shadow.camera.far=24,this.s.add(s,s.target),this.rim=new ls("#ff9a52",1.6),this.rim.position.set(-6,3,-7),this.s.add(this.rim),this.haut=new ls("#fff",.55),this.haut.position.set(3,9,5),this.s.add(this.haut),this.sm=new Zi,this.sm.background=new ee(0),this.blanc=new li({color:"#fff",side:_n,toneMapped:!1}),this.reglerProfil(e),this.batirPiece(),this.batirPoussiere(),this.refaire=!0}reglerProfil(t){let e=this.p=Jl[t]||Jl.standard,i=this.r;this.profil=t,i.setPixelRatio(Math.min(devicePixelRatio||1,e.pr)),this.cle.castShadow=e.omb>0,e.omb&&(this.cle.shadow.mapSize.set(e.omb,e.omb),this.cle.shadow.map?.dispose(),this.cle.shadow.map=null);for(let o of["tM","tA","tA2","tB","tB2"])this[o]?.dispose();let s=(o,l=0)=>new Cn(o,o,{samples:l,depthBuffer:l>0,generateMipmaps:!1});this.tM=s(e.m,e.ech),this.tM.depthBuffer=!0,this.tA=s(e.m),this.tA2=s(e.m),this.tB=s(128),this.tB2=s(128),this.flou||(this.flou=new tn({uniforms:{t:{value:null},d:{value:new fe}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec4 s=texture2D(t,u)*.1964;s+=(texture2D(t,u+d)+texture2D(t,u-d))*.1747;s+=(texture2D(t,u+2.*d)+texture2D(t,u-2.*d))*.1210;s+=(texture2D(t,u+3.*d)+texture2D(t,u-3.*d))*.0668;s+=(texture2D(t,u+4.*d)+texture2D(t,u-4.*d))*.0293;s+=(texture2D(t,u+5.*d)+texture2D(t,u-5.*d))*.0100;gl_FragColor=s;}",depthTest:!1,depthWrite:!1}),this.quad=new Ve(new Qn(2,2),this.flou),this.quad.frustumCulled=!1,this.sq=new Zi,this.sq.add(this.quad)),this.uP&&(this.uP.tA.value=this.tA.texture,this.uP.tB.value=this.tB.texture),this.refaire=!0,this.w&&this.taille(this.w,this.h)}batirPiece(){let t=this.uP={tA:{value:this.tA.texture},tB:{value:this.tB.texture},tMur:{value:null},uL:{value:this.L},uLum:{value:new ee},uAmb:{value:new ee},uOmb:{value:new ee},uSol:{value:new ee},uEclat:{value:1},uOr:{value:0},uContour:{value:0},uFond:{value:0},uFlou:{value:0},uFaisceau:{value:new Ue(0,0,0,0)},uTemps:{value:0},uCentre:{value:new fe(0,0)},tC:{value:null},uInd:{value:new Ue(0,0,9,0)}},e="varying vec3 vW;varying vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",i=`varying vec3 vW;varying vec2 vU;uniform sampler2D tA,tB,tMur;uniform vec3 uL,uLum,uAmb,uOmb,uSol;uniform float uEclat,uOr,uContour,uFond,uTemps;uniform vec4 uFaisceau;uniform vec2 uCentre;uniform sampler2D tC;uniform vec4 uInd;${zl}
vec2 proj(vec3 p){float k=uL.z/(uL.z-p.z);return (uL.xy+(p.xy-uL.xy)*k)/${Cr.toFixed(2)}*.5+.5;}
float bord(vec2 q){vec2 e=smoothstep(vec2(0.),vec2(.02),q)*smoothstep(vec2(1.),vec2(.98),q);return e.x*e.y;}`,s=`#include <tonemapping_fragment>
#include <colorspace_fragment>
`;this.mMur=new tn({uniforms:t,vertexShader:e,fragmentShader:i+`void main(){vec2 q=proj(vW);float in1=bord(q);float s=texture2D(tA,q).r*in1,w=texture2D(tB,q).r*in1;vec4 m=texture2D(tMur,vW.xy/30.+.5);vec3 n=normalize(vec3((m.xy-.5)*2.2,1.));vec3 l=normalize(uL+vec3(0.,5.,0.)-vW);vec2 c=vW.xy-uCentre-vec2(uL.x*-.3,uL.y*-.3);float r=length(c*vec2(1.,.94));float pool=smoothstep(8.6,1.2,r);pool=pool*pool*.94+.05*smoothstep(13.,4.,r);float dif=.35+.75*max(0.,dot(n,l));
vec3 alb=m.z*mix(vec3(1.),vec3(1.),0.)*texture2D(tMur,vW.xy/30.+.5).a*vec3(1.);vec3 base=mix(uSol,uSol,0.);vec3 col=uMurA*m.z+uMurB*(1.-m.z);col*=.55+.6*m.a;
float o=smoothstep(0.02,.98,s);vec3 lum=uLum*pool*dif*uEclat*3.1;vec3 rebond=uAmb*(1.+1.6*pool);vec3 ecl=col*(lum*(1.-o)+rebond*(1.-.35*w)+uOmb*o*pool*.5);
float liser=smoothstep(.0,.5,s)*smoothstep(1.,.5,s);ecl+=vec3(1.,.62,.2)*(liser*uContour*1.3+w*(1.-o)*uContour*.55);ecl+=vec3(1.,.8,.45)*uFaisceau.w*(1.-o)*step(0.,1.)*faisc(vW.xy);
if(uInd.w>0.){float t=texture2D(tC,q).r*in1;vec2 z=(q-.5)*7.2;ecl+=vec3(1.,.66,.22)*t*uInd.w*smoothstep(uInd.z,uInd.z*.6,length(z-uInd.xy))*2.2;}ecl*=1.-uFond;gl_FragColor=vec4(ecl,1.);
${s}}`.replace("void main","uniform vec3 uMurA,uMurB;float faisc(vec2 p){vec2 d=p-uFaisceau.xy;float a=atan(d.y,d.x)-uFaisceau.z;a=abs(mod(a+1.5708,3.14159)-1.5708);return smoothstep(.17,.0,a)*exp(-length(d)*.13)*smoothstep(.1,.5,length(d));}void main")}),this.uP.uMurA={value:new ee},this.uP.uMurB={value:new ee},this.mMur.uniforms=t,this.mSol=new tn({uniforms:t,vertexShader:e,fragmentShader:i+`void main(){vec2 q=proj(vW);float w=texture2D(tA,q).r*bord(q);float bois=fbm(vec3(vW.x*.9,vW.z*9.,2.))*.5+b3(vec3(vW.x*3.,vW.z*40.,1.))*.25;float lame=abs(fract(vW.z*.55)-.5)*2.;float joint=smoothstep(.985,.96,lame);vec3 c=uSol*(.55+.75*bois)*mix(.45,1.,joint);float r=length((vW.xz-vec2(0.,-3.5))*vec2(.95,.8));float pool=smoothstep(11.,1.,r);vec3 v=normalize(cameraPosition-vW);float mir=pow(max(0.,1.-v.y),3.);vec3 col=c*(uLum*pool*pool*1.05*uEclat*(1.-w*.9)+uAmb*1.5);
float dz=(-9.-vW.z);vec2 hit=vW.xy+(vW-cameraPosition).xy*(dz/(vW-cameraPosition).z);vec2 q2=proj(vec3(hit.x,2.*(${Pr.toFixed(2)})-hit.y,-9.));float refl=smoothstep(9.,1.,length(vec2(hit.x,2.*(${Pr.toFixed(2)})-hit.y)));col+=uLum*refl*mir*.32*uEclat*(1.-texture2D(tB,q2).r*bord(q2)*.9)*(.7+.6*bois);col*=smoothstep(-9.05,-7.6,vW.z)*.55+.45;col*=1.-uFond;gl_FragColor=vec4(col,1.);
${s}}`});let o=this.mur=new Ve(new Qn(60,40),this.mMur);o.position.set(0,40/2+Pr,ni);let l=this.sol=new Ve(new Qn(60,22),this.mSol);l.rotation.x=-Math.PI/2,l.position.set(0,Pr,ni+11),this.s.add(o,l),this.plinthe=new Ve(new qi(60,.55,.25),new tn({uniforms:t,vertexShader:e,fragmentShader:i+`void main(){float r=abs(vW.x);float p=smoothstep(9.,0.,r);float y=(vW.y-(${Pr.toFixed(2)}))/.55;vec3 c=uSol*(1.1+.5*smoothstep(.75,.95,y));c*=uLum*p*.8*uEclat+uAmb*1.6;c*=.5+.5*smoothstep(0.,.4,y);c*=1.-uFond;gl_FragColor=vec4(c,1.);
${s}}`})),this.plinthe.position.set(0,Pr+.27,ni+.12),this.s.add(this.plinthe),this.cuisson=new tn({uniforms:{k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform int k;${zl}
vec2 relief(vec2 p){float t=0.,h=0.;if(k==0){h=fbm(vec3(p*.55,1.))*1.4+fbm(vec3(p.x*2.6+p.y*.9,p.y*.9,4.))*.55+b3(vec3(p*14.,2.))*.05;t=fbm(vec3(p*.33,9.))*.9+fbm(vec3(p*1.7,3.))*.35;}
else if(k==1){vec2 c=vec2(abs(p.x),p.y);vec2 b=abs(vec2(mod(p.x+3.35,6.7)-3.35,p.y+9.7))-vec2(3.05,4.9);float d=max(b.x,b.y);float m=smoothstep(.0,.05,d)-smoothstep(.16,.2,d)*.7+smoothstep(.26,.3,d)*.5-smoothstep(.42,.5,d)*.8;h=m*1.15+b3(vec3(p*vec2(1.2,30.),2.))*.03+fbm(vec3(p*2.,1.))*.12;t=.35+fbm(vec3(p*.6,2.))*.6+m*.25;h+=fbm(vec3(p*vec2(.8,3.),5.))*.1;}
else{vec2 g=p*vec2(.62,.95)+vec2(fbm(vec3(p*.7,3.)),fbm(vec3(p*.7,8.)))*.9;g.x+=floor(g.y)*.37;vec2 ig=floor(g),fg=fract(g);float d1=9.,d2=9.;vec2 mi=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j)),c=o+.5+.36*(vec2(h3(vec3(ig+o,1.)),h3(vec3(ig+o,2.)))-.5)*2.;vec2 r=abs(c-fg)*vec2(.86,1.);float d=max(r.x,r.y)*.75+length(r)*.25;if(d<d1){d2=d1;d1=d;mi=ig+o;}else if(d<d2)d2=d;}float id=h3(vec3(mi,5.));float j=smoothstep(.0,.085,d2-d1+(b3(vec3(p*7.,2.))-.5)*.05);h=j*.95+fbm(vec3(p*2.6,id*9.))*.75*j+b3(vec3(p*17.,1.))*.09;float gr=b3(vec3(p*24.,id*5.));t=(.18+id*.5+fbm(vec3(p*2.2,7.))*.45+(gr-.5)*.28)*mix(.5,1.,j);}return vec2(h,t);}
void main(){vec2 p=(u-.5)*30.;float e=.035;vec2 c=relief(p);float hx=relief(p+vec2(e,0.)).x-c.x,hy=relief(p+vec2(0.,e)).x-c.x;gl_FragColor=vec4(.5-hx*.9,.5-hy*.9,clamp(c.y,0.,1.),clamp(.62+c.x*.25-abs(hx+hy)*.8,0.,1.));}`,depthTest:!1,depthWrite:!1})}ambiance(t,e){if(this.amb===t)return;this.amb=t;let i=Vd[t],s=this.uP,o=f=>new ee(f);s.uMurA.value.set(i.a),s.uMurB.value.set(i.b),s.uSol.value.set(i.sol),s.uLum.value.set(i.lum),s.uAmb.value.set(i.amb),s.uOmb.value.set(i.ombre),this.cle.color.set(i.lum),this.rim.color.set(i.rim),this.tMur??=new Cn(1536,1536,{generateMipmaps:!0,minFilter:hi,depthBuffer:!1}),this.tMur.texture.anisotropy=4,this.cuisson.uniforms.k.value=i.mur,this.passe(this.cuisson,this.tMur),s.tMur.value=this.tMur.texture;let l=new vs(this.r),c=new Zi;c.background=o(i.amb).multiplyScalar(.7);let u=(f,p,m,g,v,M,b)=>{let y=new Ve(new Qn(M,b),new li({color:o(f).multiplyScalar(p),side:2}));y.position.set(m,g,v),y.lookAt(0,0,0),c.add(y)};u(i.lum,5,1,1,9,5,5),u(i.lum,2.2,0,1,-9,10,8),u(i.a,1.1,-9,2,0,7,9),u(i.lum,2.6,7,6,3,2,8),u(i.rim,2.4,-6,5,-4,1.4,8),u(i.sol,.9,0,-7,0,16,16),u("#fff",1.6,0,9,1,5,2),this.tEnv?.dispose(),this.tEnv=l.fromScene(c,.03),this.s.environment=this.tEnv.texture,this.s.environmentIntensity=.72,l.dispose(),this.poserSocles(),this.refaire=!0}passe(t,e){this.quad.material=t,this.r.setRenderTarget(e);let i=this.r.toneMapping;this.r.toneMapping=Un,this.r.render(this.sq,this.cam),this.r.toneMapping=i,this.r.setRenderTarget(null)}batirPoussiere(){let e=new Float32Array(720),i=this.gP=new gn,s=new Float32Array(240);for(let l=0;l<240;l++)e[l*3]=(Math.random()-.5)*9,e[l*3+1]=(Math.random()-.5)*7,e[l*3+2]=-7+Math.random()*14,s[l]=Math.random();i.setAttribute("position",new Ze(e,3)),i.setAttribute("a",new Ze(s,1)),this.uD={t:{value:0},e:{value:1},c:this.uP.uLum,pr:{value:1}};let o=new tn({uniforms:this.uD,transparent:!0,depthWrite:!1,blending:cs,vertexShader:"attribute float a;uniform float t,pr;varying float v;void main(){vec3 p=position;p.x+=sin(t*.13+a*40.)*.8;p.y+=mod(t*.05*(a+.3)+a*7.+p.y,7.)-3.5-p.y;p.z+=cos(t*.1+a*17.)*.6;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=pr*(1.2+a*2.4)*14./-q.z;v=(.35+.65*sin(t*.6+a*60.))*smoothstep(4.4,2.,length(p.xy));}",fragmentShader:"uniform vec3 c;uniform float e;varying float v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*1.2,smoothstep(.5,.0,d)*max(0.,v)*.42*e);}"});this.pous=new to(i,o),this.pous.frustumCulled=!1,this.s.add(this.pous)}vider(){for(let t of this.sculptures)this.s.remove(t.g),this.sm.remove(t.ombre),t.geo.dispose(),t.mat.dispose();this.sculptures=[],this.refaire=!0}charger(t,e){this.vider(),t.forEach((i,s)=>{let o=new gn;o.setAttribute("position",new Ze(i.p,3)),o.setAttribute("normal",new Ze(i.n,3)),o.setAttribute("mat",new Ze(i.m,1)),o.setIndex(new Ze(i.i,1)),o.computeBoundingSphere();let[l,c]=e[s]||e[0],u=Md(l,c),f=new Ve(o,u);f.castShadow=f.receiveShadow=!0;let p=new ai;p.add(f),p.position.set(...i.pos);let m=new Ve(o,this.blanc);m.matrixAutoUpdate=!1,this.sm.add(m),this.s.add(p),this.sculptures.push({g:p,m:f,geo:o,mat:u,ombre:m,rayon:i.rayon})}),this.poserSocles(),this.cadrer()}poserSocles(){for(let t of this.socles||[])this.s.remove(t.g),t.g.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()});this.socles=this.sculptures.map(t=>{let e=new ai,i=Math.min(1.25,t.rayon*.68),s=t.g.position.y-t.rayon-.42,o=[[0,0],[i*.93,0],[i,-.05],[i,-.16],[i*.9,-.22],[i*.82,-.36],[i*.8,-.7],[i*.8,Pr-s]].map(p=>new fe(...p)),l=new ee(Vd[this.amb]?.socle||"#866"),c=new Ve(new io(o,72),new vr({color:l,roughness:.42,metalness:.55,side:2}));c.receiveShadow=!0;let u={p:{value:0},t:{value:0},sel:{value:1},e:{value:1}},f=new Ve(new ro(i*.72,i*.9,96,1),new tn({uniforms:u,transparent:!0,depthWrite:!1,blending:cs,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float p,t,sel,e;void main(){float a=abs(atan(v.x,-v.y))/3.14159;float r=length(v)/${i.toFixed(3)};float l=smoothstep(.09,.0,abs(r-.81));float fin=smoothstep(.02,.0,abs(r-.81));float on=smoothstep(p+.015,p-.03,a)*step(.004,p);float tete=smoothstep(.06,.0,abs(a-p))*step(.01,p)*step(p,.985);vec3 c=mix(vec3(1.,.5,.16),vec3(1.,.82,.45),p);gl_FragColor=vec4(c*(fin*(.22*sel+on*2.2)+l*on*(.35+.75*p)+l*tete*1.3),e);}`}));return f.rotation.x=-Math.PI/2,f.position.y=.012,e.add(c,f),e.position.set(t.g.position.x,s,t.g.position.z),this.s.add(e),{g:e,u}})}cadrer(){let t=this.w/this.h<1.05,e=10,i=t?6.1:6.6,s=e+0,o=(cn[2]-ni)/cn[2],l=t?[0,i,e]:[i,1.6,e];this.port=t;let c=[1e9,1e9,-1e9,-1e9],u=(x,R,I,T)=>{let D=l[2]-I,L=(x-l[0])/D,O=(R-l[1])/D,k=T/D;c[0]=Math.min(c[0],L-k),c[1]=Math.min(c[1],O-k),c[2]=Math.max(c[2],L+k),c[3]=Math.max(c[3],O+k)};u(0,0,ni,1.62*o);for(let x of this.sculptures)u(...x.g.position,Math.min(x.rayon*.93,2));this.enTitre&&(u(-1.55*o,3.2*o,ni,0),u(1.55*o,3.2*o,ni,0)),this.large&&(u(-2.1*o,2.1*o,ni,0),u(2.1*o,0,ni,0)),this.sculptures.length||u(0,0,0,1.7);let f=this.marges||[90,100],p=this.h,m=this.w/p,g=1-(f[0]+f[1])/p,v=Math.max((c[3]-c[1])/2/g,(c[2]-c[0])/2/m/(t?.97:.9)),M=t?0:this.gauche||0;v/=1-M;let b=(c[0]+c[2])/2-M*v*m,y=(c[1]+c[3])/2+(f[0]-f[1])/p*v;this.cadre={c:l,demi:v,cx:b,cy:y},this.majCam()}majCam(){let t=this.cadre,e=this.vue,i=t.demi/e.zoom,s=this.cam;s.position.set(...t.c),s.fov=2*Math.atan(i)*180/Math.PI,s.aspect=this.w/this.h,s.updateProjectionMatrix();let o=s.projectionMatrix.elements;o[8]=(t.cx+e.dx)/(i*s.aspect),o[9]=(t.cy+e.dy)/i,s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}taille(t,e){this.w=t,this.h=e,this.r.setSize(t,e,!1),this.uD.pr.value=this.r.getPixelRatio(),this.cadrer()}poser(t,e,i){let s=this.sculptures[t];s&&(s.g.quaternion.set(...e),i&&s.g.position.set(...i),this.refaire=!0)}lumiere(t,e){this.L.set(t,e,cn[2]),this.refaire=!0}tirerOmbre(){let t=this.L,e=this.camL,i=4;e.position.copy(t),e.near=i,e.far=22;let s=i/t.z;e.projectionMatrix.makePerspective((-Cr-t.x)*s,(Cr-t.x)*s,(Cr-t.y)*s,(-Cr-t.y)*s,i,22),e.projectionMatrixInverse.copy(e.projectionMatrix).invert();for(let m of this.sculptures)m.g.updateMatrixWorld(!0),m.ombre.matrix.copy(m.m.matrixWorld),m.ombre.matrixWorldNeedsUpdate=!0,m.ombre.visible=m.g.visible&&!this.masquer;this.mTitre&&(this.mTitre.visible=this.mTitre.material.opacity>.003&&!!this.port),this.blanc.color.setScalar(this.densite??1);let o=this.r,l=o.toneMapping,c=o.shadowMap.needsUpdate;o.shadowMap.needsUpdate=!1,o.toneMapping=Un,o.setRenderTarget(this.tM),o.render(this.sm,e),o.toneMapping=l,o.setRenderTarget(null);let u=this.flou.uniforms,f=(m,g,v,M)=>{u.t.value=m.texture,u.d.value.set(v,M),this.passe(this.flou,g)},p=(.75+(this.douceur||0)*5)/1024;f(this.tM,this.tA2,p,0),f(this.tA2,this.tA,0,p),f(this.tM,this.tB2,1.7/128,0),f(this.tB2,this.tB,0,1.7/128),this.cle.position.copy(t),this.cle.target.position.set(0,0,0),o.shadowMap.needsUpdate=!0}rendre(t){this.uP.uTemps.value=this.uD.t.value=t,this.uP.uEclat.value=this.eclat*(1+.22*this.chaleur),this.cle.intensity=760*this.eclat*(1+.3*this.chaleur),this.rim.intensity=1.7*Math.min(1,this.eclat*1.2),this.haut.intensity=.5*this.eclat,this.s.environmentIntensity=.75*(.12+.88*Math.min(1,this.eclat))*(1-this.uP.uFond.value),this.uD.e.value=this.eclat*(1-this.uP.uFond.value),this.gP.setDrawRange(0,this.p.pous),this.refaire&&(this.tirerOmbre(),this.refaire=!1),this.r.render(this.s,this.cam)}titre(t,e){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=1024,i.height=300,s.fillStyle="#fff",s.textAlign="center",s.font="190px Forum";try{s.letterSpacing="26px"}catch{}s.fillText(t,525,178),s.font="62px Forum";try{s.letterSpacing="2px"}catch{}s.fillText(e,512,262),this.tTitre?.dispose();let o=this.tTitre=new as(i);o.colorSpace=zn,this.mTitre||(this.mTitre=new Ve(new Qn(4.3,4.3*300/1024),new li({color:"#fff",transparent:!0,opacity:0,depthTest:!1,toneMapped:!1})),this.mTitre.position.set(0,2.62,0),this.sm.add(this.mTitre)),this.mTitre.material.alphaMap=o,this.mTitre.material.needsUpdate=!0,this.refaire=!0}opTitre(t){this.mTitre&&(this.mTitre.material.opacity=t,this.mTitre.visible=t>.003&&this.port,this.refaire=!0)}contour(t){let e=this.kC??=document.createElement("canvas"),i=e.getContext("2d");e.width=e.height=1024,i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.lineWidth=7,i.lineJoin="round";let s=o=>[(o[0]/Cr*.5+.5)*1024,(.5-o[1]/Cr*.5)*1024];for(let[o,l]of[[16,"#444"],[6,"#fff"]]){i.lineWidth=o,i.strokeStyle=l;for(let c of t)for(let u of c)i.beginPath(),u.forEach((f,p)=>i[p?"lineTo":"moveTo"](...s(f))),i.closePath(),i.stroke()}this.tCo?.dispose(),this.tCo=new as(e),this.tCo.colorSpace=zn,this.uP.tC.value=this.tCo}vivante(t,e){this.finVivante();let i=new gn;i.setAttribute("position",new Ze(t.pos,3).setUsage(uh)),i.setIndex(new Ze(t.F,1));let s=this.mViv=new Ve(i,new li({color:"#fff",side:_n,toneMapped:!1}));s.frustumCulled=!1,s.scale.x=e?-1:1;let o=this.L;s.onBeforeRender=()=>{},this.sm.add(s),this.aViv=t,this.masquer=!0,this.vivre(0)}vivre(t){let e=this.aViv;if(!e)return;e.mettre(t),this.mViv.geometry.attributes.position.needsUpdate=!0;let i=this.uP.uFaisceau.value,s=Math.min(1,t*.8)*Math.min(1,Math.max(0,(e.duree-t)*1.2));if(e.A.phare){let o=e.point(e.A.phare),l=(cn[2]-ni)/cn[2];i.set(this.L.x+(o[0]*this.mViv.scale.x-this.L.x)*l,this.L.y+(o[1]-this.L.y)*l,t*1.1,s*.9)}else i.w=0;e.A.soleil&&this.uP.uCentre.value.set(-5*s*Math.cos(t/e.duree*3.14),3.4*s*Math.sin(t/e.duree*3.14)),this.refaire=!0}finVivante(){this.mViv&&(this.sm.remove(this.mViv),this.mViv.geometry.dispose(),this.mViv.material.dispose(),this.mViv=this.aViv=null),this.uP.uFaisceau.value.w=0,this.uP.uCentre.value.set(0,0),this.masquer=!1,this.refaire=!0}photo(t,e,i){let s=[this.w,this.h,this.r.getPixelRatio(),this.marges];this.r.setPixelRatio(1),this.marges=[e*.1,e*.1],this.taille(t,e),this.refaire=!0,this.rendre(this.uP.uTemps.value);let o=document.createElement("canvas");o.width=t,o.height=e;let l=o.getContext("2d");return l.drawImage(this.toile,0,0,t,e),i?.(l,t,e),this.r.setPixelRatio(s[2]),this.marges=s[3],this.taille(s[0],s[1]),this.rendre(this.uP.uTemps.value),o}ecran(t){let e=this.sculptures[t].g.position.clone().project(this.cam);return[(e.x*.5+.5)*this.w,(-e.y*.5+.5)*this.h]}viser(t,e){let i=0,s=1e9;return this.sculptures.forEach((o,l)=>{let c=o.g.position.clone().project(this.cam),u=Math.hypot((c.x*.5+.5)*this.w-t,(-c.y*.5+.5)*this.h-e);u<s&&(s=u,i=l)}),i}};var Ao=[{id:"atelier",fr:"L\u2019atelier des ombres",en:"The shadow workshop"},{id:"animal",fr:"Le r\xE8gne animal",en:"The animal kingdom"},{id:"bretagne",fr:"La Bretagne",en:"Brittany"}],we=(n,t,e,i,s,o,l,c,u={})=>({id:n,u:t,d:e,style:i,mats:[[s,o]],fr:l,en:c,...u}),$e=[we("papillon",0,1,"eclats","laiton","cuivre","Le papillon","The butterfly"),we("voilier",0,1,"voiles","papier","laiton","Le voilier","The sailboat"),we("arbre",0,1,"galets","erable","laiton","L\u2019arbre","The tree"),we("chat",0,1,"lames","noyer","laiton","Le chat","The cat"),we("theiere",0,2,"eclats","ceramique","or","La th\xE9i\xE8re","The teapot"),we("montgolfiere",0,2,"spirale","cuivre","laiton","La montgolfi\xE8re","The hot-air balloon"),we("guitare",0,2,"bloc","noyer","or","La guitare","The guitar"),we("cygne",0,2,"voiles","marbre","laiton","Le cygne","The swan"),we("moulin",0,3,"colonnes","erable","cuivre","Le moulin","The windmill",{prof:.5}),we("chateau",0,3,["eclats","eclats"],"noyer","laiton","Le ch\xE2teau","The castle",{coupes:[[0,0,0]],nb:7,billes:1}),we("poisson",1,1,"lames","cuivre","or","Le poisson","The fish"),we("elephant",1,1,"bloc","marbre","laiton","L\u2019\xE9l\xE9phant","The elephant",{billes:0}),we("lapin",1,2,"eclats","bronze","or","Le lapin","The rabbit"),we("escargot",1,2,"spirale","patine","cuivre","L\u2019escargot","The snail",{prof:.7}),we("baleine",1,2,"galets","ardoise","argent","La baleine","The whale"),we("girafe",1,2,"colonnes","or","bronze","La girafe","The giraffe"),we("hibou",1,3,"voiles","bronze","laiton","Le hibou","The owl"),we("renard",1,3,["bloc","eclats"],"cuivre","acier","Le renard","The fox",{coupes:[[.25,0,0]],nb:5,billes:1}),we("cheval",1,3,"eclats","acier","or","Le cheval","The horse",{nb:17}),we("cerf",1,4,["eclats","lames"],"bronze","or","Le cerf","The stag",{coupes:[[-.35,.3,90]],nb:6,billes:1}),we("ancre",2,2,"eclats","acier","cuivre","L\u2019ancre","The anchor",{prof:.55}),we("phare",2,2,"bloc","granit","laiton","Le phare","The lighthouse"),we("triskell",2,2,"spirale","granit","acier","Le triskell","The triskelion",{lum:1,lumiere:[-3.4,-2.6,14],fixe:[0],prof:1.75}),we("hermine",2,3,"lames","argent","acier","L\u2019hermine","The ermine"),we("mouette",2,3,"voiles","argent","cuivre","La mouette","The gull",{nb:8}),we("dolmen",2,3,"galets","granit","patine","Le dolmen","The dolmen",{lum:1,lumiere:[3.6,-2,14],fixe:[0],prof:1.6}),we("macareux",2,3,["bloc","galets"],"ardoise","or","Le macareux","The puffin",{coupes:[[0,.25,90]],nb:5,billes:1}),we("chalutier",2,4,["eclats","eclats"],"patine","laiton","Le chalutier","The trawler",{coupes:[[-.1,0,0]],nb:7,billes:1}),we("chapelle",2,4,["colonnes","eclats"],"granit","laiton","La chapelle","The chapel",{coupes:[[.35,0,0]],nb:8,billes:1,lum:1,lumiere:[-2.6,-1.8,14],fixe:[0],prof:.7,z:[1.15,-1.15]}),we("port",2,4,["eclats","voiles","bloc"],"ardoise","or","Le port","The harbour",{coupes:[[-.45,0,180],[.5,0,180]],z:[-2.6,.1,2.7],nb:5,billes:0})],Jh={fr:["","D\xE9couverte","Facile","Interm\xE9diaire","Difficile"],en:["","Discovery","Easy","Medium","Hard"]};var $h=[0,3.2,1.2,1,.8],bn={x:4.6,y0:-4.2,y1:1};var Wt=112,er=2.1,Hd=[0,0,0,1],ae={id:Hd,mul:(n,t)=>[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]],inv:n=>[-n[0],-n[1],-n[2],n[3]],axe:(n,t,e,i)=>{let s=Math.hypot(n,t,e)||1,o=Math.sin(i/2)/s;return[n*o,t*o,e*o,Math.cos(i/2)]},angle:(n,t=Hd)=>2*Math.acos(Math.min(1,Math.abs(n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3]))),norme:n=>{let t=Math.hypot(...n);return n.map(e=>e/t)},slerp:(n,t,e)=>{let i=n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3];if(i<0&&(t=t.map(u=>-u),i=-i),i>.9995)return ae.norme(n.map((u,f)=>u+(t[f]-u)*e));let s=Math.acos(i),o=Math.sin(s),l=Math.sin((1-e)*s)/o,c=Math.sin(e*s)/o;return n.map((u,f)=>u*l+t[f]*c)},hasard:n=>{let t=n(),e=n()*6.28318,i=n()*6.28318;return[Math.sqrt(1-t)*Math.sin(e),Math.sqrt(1-t)*Math.cos(e),Math.sqrt(t)*Math.sin(i),Math.sqrt(t)*Math.cos(i)]}},Ir=n=>(n[3]<0&&(n=n.map(e=>-e)),Math.hypot(n[2],n[3])<1e-6?0:2*Math.atan2(n[2],n[3])),C_=([n,t,e,i])=>[1-2*(t*t+e*e),2*(n*t-e*i),2*(n*e+t*i),2*(n*t+e*i),1-2*(n*n+e*e),2*(t*e-n*i),2*(n*e-t*i),2*(t*e+n*i),1-2*(n*n+t*t)],di=new Float32Array(0);function P_(n,t,e=cn,i=new Uint8Array(Wt*Wt),s){s||i.fill(0);let o=Wt/(2*er);return n.forEach((l,c)=>{let u=C_(t[c].q),f=t[c].pos||l.pos,p=l.p,m=p.length/3;di.length<m*2&&(di=new Float32Array(m*2));for(let v=0;v<m;v++){let M=p[v*3],b=p[v*3+1],y=p[v*3+2],x=u[0]*M+u[1]*b+u[2]*y+f[0],R=u[3]*M+u[4]*b+u[5]*y+f[1],I=u[6]*M+u[7]*b+u[8]*y+f[2],T=e[2]/(e[2]-I);di[v*2]=(e[0]+(x-e[0])*T+er)*o-.5,di[v*2+1]=(e[1]+(R-e[1])*T+er)*o-.5}let g=l.i;for(let v=0;v<g.length;v+=3)I_(g[v]*2,g[v+1]*2,g[v+2]*2,i)}),i}function I_(n,t,e,i){let s=di[n],o=di[n+1],l=di[t],c=di[t+1],u=di[e],f=di[e+1],p;o>c&&(p=s,s=l,l=p,p=o,o=c,c=p),c>f&&(p=l,l=u,u=p,p=c,c=f,f=p),o>c&&(p=s,s=l,l=p,p=o,o=c,c=p);let m=Math.max(0,Math.ceil(o)),g=Math.min(Wt-1,Math.floor(f));if(f-o<1e-6)return;let v=(u-s)/(f-o),M=c-o>1e-6?(l-s)/(c-o):0,b=f-c>1e-6?(u-l)/(f-c):0;for(let y=m;y<=g;y++){let x=s+v*(y-o),R=y<c?s+M*(y-o):l+b*(y-c);x>R&&(p=x,x=R,R=p);let I=Math.max(0,Math.ceil(x-.02)),T=Math.min(Wt-1,Math.floor(R+.02));for(let D=I,L=y*Wt;D<=T;D++)i[L+D]=1}}function R_(n,t=1){let e=new Uint8Array(Wt*Wt),i=Wt/(2*er);for(let s=0;s<Wt;s++){let o=(s+.5)/i-er,l=[];for(let c of n)for(let u of c)for(let f=0,p=u.length-1;f<u.length;p=f++){let m=u[p],g=u[f];m[1]>o!=g[1]>o&&l.push(t*(m[0]+(g[0]-m[0])*(o-m[1])/(g[1]-m[1])))}l.sort((c,u)=>c-u);for(let c=0;c+1<l.length;c+=2)for(let u=Math.max(0,Math.ceil((l[c]+er)*i-.5)),f=Math.min(Wt-1,Math.floor((l[c+1]+er)*i-.5));u<=f;u++)e[s*Wt+u]=1}return e}function Gd(n){let t=new Float32Array(Wt*Wt),e=1e4,i=2*er/Wt;for(let o=0;o<Wt*Wt;o++)t[o]=n[o]?0:e;let s=(o,l,c)=>{t[l]+c<t[o]&&(t[o]=t[l]+c)};for(let o=0;o<Wt;o++)for(let l=0;l<Wt;l++){let c=o*Wt+l;l&&s(c,c-1,1),o&&(s(c,c-Wt,1),l&&s(c,c-Wt-1,1.36),l<Wt-1&&s(c,c-Wt+1,1.36))}for(let o=Wt-1;o>=0;o--)for(let l=Wt-1;l>=0;l--){let c=o*Wt+l;l<Wt-1&&s(c,c+1,1),o<Wt-1&&(s(c,c+Wt,1),l<Wt-1&&s(c,c+Wt+1,1.36),l&&s(c,c+Wt-1,1.36))}for(let o=0;o<Wt*Wt;o++)t[o]*=i;return t}function Kl(n,t=1){let e=R_(n,t),i=e.map(o=>1-o),s=0;for(let o of e)s+=o;return{m:e,dehors:Gd(e),dedans:Gd(i),aire:s}}function L_(n,t,e=0,i=0){let s=0,o=0,l=0,c=0;for(let p=0;p<Wt;p++)for(let m=0;m<Wt;m++){let g=m+e,v=p+i,M=g>=0&&v>=0&&g<Wt&&v<Wt?n[v*Wt+g]:0,b=p*Wt+m,y=t.m[b];M&y&&s++,M|y&&(o++,M&&!y?l+=Math.min(.3,t.dehors[b]):y&&!M&&(c+=Math.min(.3,t.dedans[b])))}let u=o?s/o:0,f=(l+c)/t.aire;return{iou:u,trop:l/t.aire,manque:c/t.aire,note:Math.max(0,u-f*1.6)}}var D_=(n,t,e,i)=>{let s=0;for(let o=0;o<Wt;o++)for(let l=0;l<Wt;l++)if(t.m[o*Wt+l]){let c=l+e,u=o+i;c>=0&&u>=0&&c<Wt&&u<Wt&&n[u*Wt+c]&&s++}return s/t.aire},Xd=n=>{let t=0,e=0,i=0;for(let s=0;s<Wt*Wt;s++)n[s]&&(t+=s%Wt,e+=s/Wt|0,i++);return i?[t/i,e/i]:[Wt/2,Wt/2]},Wd=ae.axe(0,1,0,Math.PI);function Yd(n,t,e,i){let s=n.objets.length===1,o=n.cibles,l={note:-1},c=(v,M,b,y)=>{let x=P_(n.objets,v,e,i),R=0,I=0;if(n.recentre){let D=Xd(x),L=Xd(M.m);R=Math.round(D[0]-L[0]),I=Math.round(D[1]-L[1])}let T=L_(x,M,R,I);T.note>l.note&&(l={...T,roulis:b,miroir:y}),n.zones&&(l.couvre=Math.min(...n.zones.map(D=>D_(x,D,R,I))))};if(!s)return c(t,o[0],0,0),l;let u=t[0].q,f=Ir(u),p=v=>[{...t[0],q:ae.mul(ae.axe(0,0,1,-v),u)}];c(p(f),o[0],f,0);for(let v=1;v<(n.sym||1);v++);let m=ae.mul(u,Wd),g=Ir(m);return c(p(g),o[1],g,1),l}var Kh=Wd;var qd={seuils:{papillon:.5,voilier:.5,arbre:.598,chat:.651,theiere:.533,montgolfiere:.655,guitare:.621,cygne:.611,moulin:.544,chateau:.748,poisson:.571,elephant:.653,lapin:.611,escargot:.716,baleine:.587,girafe:.5,hibou:.607,renard:.801,cheval:.566,cerf:.615,ancre:.553,phare:.543,triskell:.5,hermine:.5,mouette:.5,dolmen:.5,macareux:.721,chalutier:.686,chapelle:.58,port:.784},reflets:{papillon:.55,voilier:.55,arbre:.598,chat:.651,theiere:.55,montgolfiere:.655,guitare:.621,cygne:.611,moulin:.55,poisson:.571,elephant:.622,lapin:.611,escargot:.646,baleine:.587,girafe:.55,hibou:.553,cheval:.555,ancre:.55,phare:.55,hermine:.55,mouette:.55},couvre:{chateau:.85,renard:.851,cerf:.668,macareux:.797,chalutier:.795,chapelle:.892,port:.793},departs:{papillon:{q:[[-.45097,.34751,0,.82211]],L:[0,0,14]},voilier:{q:[[-.19209,.56043,0,.80562]],L:[0,0,14]},arbre:{q:[[.17511,.6057,0,.77619]],L:[0,0,14]},chat:{q:[[.45734,.38439,0,.80193]],L:[0,0,14]},theiere:{q:[[-.46234,-.46251,0,.75652]],L:[0,0,14]},montgolfiere:{q:[[-.46647,.46381,0,.75318]],L:[0,0,14]},guitare:{q:[[.06152,-.6765,0,.73387]],L:[0,0,14]},cygne:{q:[[-.80806,.09437,0,.5815]],L:[0,0,14]},moulin:{q:[[-.19503,-.54901,0,.81274]],L:[0,0,14]},chateau:{q:[[.12393,-.70008,0,.70323],[-.17778,.54961,0,.81628]],L:[0,0,14]},poisson:{q:[[-.55151,-.27014,0,.78921]],L:[0,0,14]},elephant:{q:[[-.39983,.54798,0,.73474]],L:[0,0,14]},lapin:{q:[[.49867,-.58464,0,.63994]],L:[0,0,14]},escargot:{q:[[.61604,.37425,0,.69313]],L:[0,0,14]},baleine:{q:[[.61985,.07052,0,.78155]],L:[0,0,14]},girafe:{q:[[.42985,-.64218,0,.63469]],L:[0,0,14]},hibou:{q:[[-.42945,-.49681,0,.75416]],L:[0,0,14]},renard:{q:[[-.05883,-.59988,0,.79793],[-.49881,.36738,0,.785]],L:[0,0,14]},cheval:{q:[[.31217,-.60731,0,.73057]],L:[0,0,14]},cerf:{q:[[-.13205,-.76672,0,.62826],[.39029,.42619,0,.81611]],L:[0,0,14]},ancre:{q:[[-.38279,.54215,0,.74803]],L:[0,0,14]},phare:{q:[[-.50889,.39068,0,.76708]],L:[0,0,14]},triskell:{q:[[0,0,0,1]],L:[4.072,-.792,14]},hermine:{q:[[.30442,-.68808,0,.65869]],L:[0,0,14]},mouette:{q:[[.12017,.59976,0,.79111]],L:[0,0,14]},dolmen:{q:[[0,0,0,1]],L:[-4.108,-4.128,14]},macareux:{q:[[-.71239,-.0144,0,.70164],[-.33902,-.75539,0,.56076]],L:[0,0,14]},chalutier:{q:[[.08649,-.83811,0,.53861],[.16862,.5543,0,.81506]],L:[0,0,14]},chapelle:{q:[[0,0,0,1],[.52413,-.33049,0,.78489]],L:[3.873,.133,14]},port:{q:[[-.62795,.52756,0,.57216],[.65802,.29691,0,.692],[-.01665,.67559,0,.73709]],L:[0,0,14]}}};var{seuils:O_,reflets:F_,couvre:U_,departs:B_}=qd;function Zd(n,t=wo(n)){let e={...n,...t,lumSol:n.lumiere||cn,recentre:!!n.lum};return e.cibles=[Kl(t.S),Kl(t.S,-1)],e.zones=t.parts.length>1?t.parts.map(i=>Kl(i)):null,e.seuil=O_[n.id]??.8,e.seuilR=F_[n.id]??e.seuil,e.couvre=U_[n.id]??0,e.depart=B_[n.id],e}var Vn=(n,t)=>!n.fixe?.includes(t);function Jd(n,t,e,i=!0){let s=Yd(n,t,e),o=s.note>=(s.miroir?n.seuilR:n.seuil)-(i?.02:-.02)&&Math.abs(s.roulis||0)<=$h[n.d]&&(s.couvre??1)>=n.couvre,l=0,c=0,u=nr(n,t);n.objets.forEach((m,g)=>{Vn(n,g)&&(c++,l+=Math.max(0,1-ae.angle(ae.mul(u.poses[g].q,ae.inv(t[g].q)))/1.45))}),n.lum&&(c++,l+=Math.max(0,1-Math.hypot(e[0]-n.lumSol[0],e[1]-n.lumSol[1])/7));let f=Math.max(0,Math.min(1,(s.note-.25)/(n.seuil-.25))),p=o?1:Math.min(.96,.5*l/c+.5*f);return{...s,ok:o,prox:p}}function nr(n,t,e){if(n.objets.length>1||!Vn(n,0))return{poses:n.objets.map(g=>({q:ae.id,pos:g.pos})),miroir:0};let i=t[0].q,s=ae.inv(Kh),o=$h[n.d],l=Ir(i),c=Ir(ae.mul(i,Kh)),u=g=>e?0:o>3?g:Math.max(-o*.8,Math.min(o*.8,g)),f=ae.axe(0,0,1,u(l)),p=ae.mul(ae.axe(0,0,1,u(c)),s),m=ae.angle(p,i)<ae.angle(f,i);return{poses:[{q:m?p:f,pos:n.objets[0].pos}],miroir:m?1:0}}var jh=n=>({poses:n.objets.map((t,e)=>({q:n.depart.q[e],pos:t.pos})),L:n.depart.L});var mt=Math.sin,Hn=Math.cos,Yt=(n,t,e)=>{let i=(e-n)/(t-n);return i=i<0?0:i>1?1:i,i*i*(3-2*i)},Ae=(n,t,e,i,s)=>{let o=Hn(s),l=mt(s);return[e+(n-e)*o-(t-i)*l,i+(n-e)*l+(t-i)*o]},le=n=>Yt(0,1,n),Ln=(n,t,e)=>{let i=Math.max(0,n-t)/e;return i*i},jl=(n,t,e,i,s)=>[e+(n-e)*s,i+(t-i)*s],z_={papillon:{d:5,f:(n,t,e)=>{let i=le(e*1.5),s=.5+.5*Hn(e*9),o=1-i*.72*(1-s),l=Ln(e,1.5,3.2),c=100+(n-100)*o,u=t-i*Math.abs(n-100)*.22*(1-s),f=jl(c,u,100,100,1-.35*Math.min(1,l)),p=Ae(f[0],f[1],100,100,mt(e*1.7)*.22*i);return[p[0]+mt(e*2.1)*24*Math.min(1,l*2)+l*70,p[1]-l*260+mt(e*9)*5*i]}},hirondelle:{d:3.4,f:(n,t,e)=>{let i=le(e*2),s=.5+.5*Hn(e*11),o=n-100,l=t-100,c=-.663,u=o*Hn(-c)-l*mt(-c),f=o*mt(-c)+l*Hn(-c),p=1-i*.5*(1-s),m=u*p,g=f+i*Math.abs(u)*.3*(1-s),v=Ln(e,.5,1.6);return[100+m*Hn(c)-g*mt(c)-v*210,100+m*mt(c)+g*Hn(c)-v*230+mt(e*3)*6*i]}},voilier:{d:5.5,f:(n,t,e)=>{let i=le(e);if(t>163)return[n+mt(e*2)*6*i,t+mt(n*.06+e*3)*3.4*i];let s=Ae(n,t,100,170,mt(e*1.8)*.085*i),o=Yt(20,130,t)*Yt(100,150,n)*mt(e*2.4)*5*i,l=Ln(e,1.8,4)*150;return[s[0]+o+l,s[1]+mt(e*2.2)*2*i]}},arbre:{d:5.5,f:(n,t,e)=>{let i=Math.max(0,150-t)/150,s=le(e);return[n+i*i*mt(e*1.6)*15*s+mt(e*3.1+t*.05+n*.03)*2.4*i*s,t+mt(e*2.7+n*.06)*1.6*i*s]},plus:{n:16,forme:"feuille",f:(n,t)=>{let e=(t-.4-n*.16)/3.2;return e<0||e>1?null:[40+n*53%120+mt(e*9+n)*14+e*22,60+n*31%50+e*118,1+n%3*.3,e*7+n]}}},chat:{d:5,f:(n,t,e)=>{let i=le(e),s=n,o=t,l=Yt(66,34,n)*Yt(90,125,t);l>0&&([s,o]=Ae(s,o,60,168,mt(e*2.6)*.22*l*i));let c=le((e-1)*1.1)*(1-le((e-3.4)*1.1));o-=(176-o)*.14*c,s+=Yt(150,60,t)*c*12;let u=Yt(92,74,t);return u>0&&([s,o]=Ae(s,o,118,80,(mt(e*1.5)*.12-c*.22)*u*i)),[s,o]}},theiere:{d:5,f:(n,t,e)=>{let i=le(e),s=Ae(n,t,100,166,mt(e*2.2)*.05*i);return t<88&&n>62&&n<134&&(s[1]-=Math.abs(mt(e*6))*5*i*Yt(88,80,t)),s},plus:{n:14,forme:"vapeur",f:(n,t)=>{let e=(t*.42+n/14)%1;return t<e*2.4?null:[180+mt(e*6+n*2)*9*e,72-e*78,.5+e*2.4,n]}}},montgolfiere:{d:5.5,f:(n,t,e)=>{let i=le(e*.7),s=Ln(e,1.2,3.8),o=Ae(n,t,100,60,mt(e*1.5)*.09*i);return[o[0]+mt(e*.9)*14*i,o[1]+mt(e*1.6)*5*i-s*190]}},guitare:{d:5,f:(n,t,e)=>{let i=le(e);return Ae(n,t,100,178,mt(e*3)*.1*i)},plus:{n:9,forme:"note",f:(n,t)=>{let e=(t-.4-n*.38)/2.2;return e<0||e>1?null:[120+mt(n*2.4)*30+mt(e*5+n)*10+e*30,116-e*130,1.1+n%2*.4-e*.3,mt(e*6+n)*.3]}}},cygne:{d:5.5,f:(n,t,e)=>{let i=le(e);if(t>151)return[n+mt(e*1.7)*4*i,t+mt(n*.07+e*3)*2.6*i];let s=n,o=t,l=Yt(118,60,t)*Yt(96,80,n);l>0&&([s,o]=Ae(s,o,78,120,mt(e*1.6)*.16*l*i));let c=Yt(120,180,n)*Yt(130,80,t);return o-=c*(6+mt(e*3.4)*9)*i,[s-Ln(e,1.6,4)*95,o+mt(e*2)*1.6*i]}},moulin:{d:6,parts:n=>[n.split(/[;\n]/).filter(t=>t.includes("*4")).join(";"),n.split(/[;\n]/).filter(t=>!t.includes("*4")).join(";")],f:(n,t,e,i)=>i?[n,t]:Ae(n,t,100,84,e*e*.16*Math.min(1,3/e)+Math.max(0,e-3)*.5)},chateau:{d:5,f:(n,t,e)=>{let i=Math.min(Math.abs(n-41),Math.abs(n-159)),s=n>41&&n<60?n-41:n>159?n-159:0;return t<21.5&&s>0?[n,t+mt(e*7-s*.35)*s*.3*le(e)]:[n,t]},plus:{n:22,forme:"etoile",f:(n,t)=>{let e=n%3,i=(t-.7-e*1.1)/1.5;if(i<0||i>1)return null;let s=n/22*6.283*3,o=Math.sqrt(i)*38;return[[60,142,100][e]+Hn(s)*o,[6,0,-22][e]+mt(s)*o+i*i*16,1.1*(1-i),n]}}},poisson:{d:5,f:(n,t,e)=>{let i=le(e),s=Yt(30,190,n);return[n-Ln(e,1.6,3.4)*230+mt(e*2)*5*i,t+mt(e*6-n*.035)*(3+15*s)*i]},plus:{n:10,forme:"bulle",f:(n,t)=>{let e=(t-.3-n*.3)/2.2;return e<0||e>1?null:[26-Ln(t,1.6,3.4)*100+mt(e*8+n)*6-n%3*5,96-e*120,.5+n%3*.35,0]}}},elephant:{d:5,f:(n,t,e)=>{let i=le(e),s=n,o=t,l=Yt(100,150,t)*Yt(66,44,n),c=le((e-.6)*1.2)*(1-le((e-3.7)*1.1));l>0&&([s,o]=Ae(s,o,42,100,(c*1.5+mt(e*4)*.08*i)*l));let u=Yt(104,78,n)*Yt(150,60,t);[s,o]=[s+mt(e*2)*2*u*i,o-c*7*u];let f=Yt(172,190,n);return s+=mt(e*3)*7*f*i,[s,o]},plus:{n:14,forme:"goutte",f:(n,t)=>{let e=(t-1.7-n*.07)/1.2;return e<0||e>1?null:[16-e*(18+n*2.6),58-mt(e*3.14)*(26+n%4*9)+e*46,.8,0]}}},lapin:{d:5,f:(n,t,e)=>{let i=e<.7?0:(e-.7)%1.05/1.05,s=Math.max(0,Math.floor((e-.7)/1.05)),o=e<.7?0:mt(i*3.1416),l=Yt(66,20,t),c=n,u=t,f=e<.7?mt(e*14)*.1*le(e*2):o*.5;return l>0&&([c,u]=Ae(c,u,68,74,f*l)),[c,u]=Ae(c,u,110,150,-.2*Hn(i*3.1416)*(e<.7?0:o)),[c-(s+le(i))*62*(e<.7?0:1),u-o*44]}},escargot:{d:6,f:(n,t,e)=>{let i=le(e),s=Yt(120,60,t)*Yt(140,156,n);return[n+mt(e*2.4+n*.02)*7*i*Yt(155,176,t)+mt(e*2)*5*s*i+Ln(e,1,5)*70,t+(s?mt(e*2.7)*4*s*i:0)+mt(e*2.4)*1.5*i*Yt(170,120,t)]}},baleine:{d:5.5,f:(n,t,e)=>{let i=le(e),s=Yt(90,190,n),o=t+mt(e*2.6-n*.02)*(3+17*s)*i,l=n;return t<72&&n<112&&(o=72-(72-o)*(1+.3*mt(e*7)*i)),[l,o]=Ae(l,o,100,110,mt(e*1.3)*.1*i),[l-Ln(e,2.2,3.6)*190,o+Ln(e,2.2,3.6)*40]},plus:{n:18,forme:"goutte",f:(n,t)=>{if(t>3.2)return null;let e=(t*.9+n/18)%1;return t<.25?null:[70+(n%2?1:-1)*e*(20+n%5*5),24-mt(e*3.14)*26+e*40,.75,0]}}},girafe:{d:5,f:(n,t,e)=>{let i=le(e),s=le((e-.7)*.9)*(1-le(e-3.2)),o=Yt(140,70,t)*Yt(118,96,n),l=n,c=t;o>0&&([l,c]=Ae(l,c,100,128,(mt(e*1.6)*.07*i-s*.42)*o));let u=Yt(64,50,c+s*22)*o*(t<62?1:0);return u>0&&([l,c]=Ae(l,c,74-s*34,46+s*12,mt(e*3)*.12*i*u)),l+=mt(e*3)*6*Yt(160,175,n)*i,[l,c]}},hibou:{d:5,f:(n,t,e)=>{let i=le(e),s=n,o=t,l=Yt(96,82,t);l>0&&n>45&&n<155&&([s,o]=Ae(s,o,100,74,l*.34*mt(le((e-.4)*1.4)*3.14-le((e-2.2)*1.4)*6.28)*i));let c=Math.max(Yt(136,156,n),Yt(64,44,n))*Yt(76,90,t)*Yt(160,140,t),u=Math.abs(mt(e*5))*le((e-2.6)*2)*(1-le((e-4.2)*2));return s+=Math.sign(n-100)*c*u*34,o-=c*u*22,[s,o]}},renard:{d:5,f:(n,t,e)=>{let i=le(e),s=n,o=t,l=Yt(128,160,n)*Yt(172,130,t);l>0&&([s,o]=Ae(s,o,128,168,mt(e*3)*.24*l*i));let c=Yt(108,84,t)*Yt(104,90,n);return c>0&&([s,o]=Ae(s,o,76,100,(mt(e*1.5)*.14-.3*le((e-2)*1.4)*(1-le((e-4)*1.4)))*c*i)),[s,o]}},cheval:{d:4.8,f:(n,t,e)=>{let i=le(e*1.4),s=e*9,o=n,l=t,c=Yt(118,96,n)*Yt(114,140,t),u=Yt(136,150,n)*Yt(114,140,t);c>0&&([o,l]=Ae(o,l,92,116,mt(s)*.42*c*i)),u>0&&([o,l]=Ae(o,l,154,112,mt(s+2.2)*.42*u*i));let f=Yt(108,80,n)*Yt(116,70,t);f>0&&([o,l]=Ae(o,l,100,104,mt(s+.8)*.08*f*i));let p=Yt(160,180,n)*Yt(112,100,t);return l+=mt(s-n*.1)*8*p*i,[o,l]=Ae(o,l,122,110,mt(s+1.4)*.06*i),[o-Ln(e,1.5,3)*250,l-Math.abs(mt(s/2))*9*i]}},cerf:{d:5,f:(n,t,e)=>{let i=le(e),s=le((e-.6)*.9)*(1-le((e-3.6)*.9)),o=Yt(112,78,t)*Yt(112,92,n)+(t<50?1:0),l=n,c=t;return o>0&&([l,c]=Ae(l,c,86,108,(-s*.3+mt(e*1.6)*.05*i)*Math.min(1,o))),[l,c]},plus:{n:14,forme:"etoile",f:(n,t)=>{let e=(t-.5-n*.13)/2.6;return e<0||e>1?null:[10+n*47%180,-4+n*23%46,.8*mt(e*3.14),e*2+n]}}},phare:{d:6,f:(n,t)=>[n,t],phare:[100,54]},port:{d:6,f:(n,t,e)=>{let i=le(e);return n>80&&n<140&&t<163?Ae(n,t,108,166,mt(e*2)*.07*i*Yt(166,150,t)):t>184.5?[n,t+mt(n*.09+e*3)*1.6*i]:[n,t]},phare:[161,62]},ancre:{d:5,f:(n,t,e)=>Ae(n,t,100,18,mt(e*2.1)*.3*le(e)*Math.exp(-e*.1))},triskell:{d:5.5,f:(n,t,e)=>Ae(n,t,100,100,e*e*.22)},hermine:{d:5,copies:7,f:(n,t,e,i,s)=>{if(!s)return jl(n,t,100,100,1-.55*le((e-.4)*1.1));let o=s/6*6.283+e*.12,l=le((e-.7-s*.16)*1.6),c=92*l;return jl(n+mt(o)*c,t-Hn(o)*c,100+mt(o)*c,100-Hn(o)*c,.45*l)}},mouette:{d:4.8,f:(n,t,e)=>{let i=le(e*1.3),s=Math.abs(n-98),o=Math.max(0,s-16)*Yt(112,98,t+(n>130&&t>105?40:0)),l=Ln(e,1.6,3),c=jl(n,t+mt(e*5.4)*o*.5*i,98,100,1-.3*Math.min(1,l));return[c[0]-l*210,c[1]-mt(e*5.4)*7*i-l*70]}},dolmen:{d:6,f:(n,t,e)=>[n,t],soleil:1,plus:{n:16,forme:"etoile",f:(n,t)=>{let e=(t-.4-n*.1)/4.4;return e<0||e>1?null:[n*61%210-5,-8+n*29%56,.75*mt(e*3.14)*(1+.3*mt(t*6+n)),n]}}},macareux:{d:5,f:(n,t,e)=>{let i=le(e);if(t>184)return[n,t];let[s,o]=Ae(n,t,106,184,mt(e*5)*.1*i),l=Yt(92,74,t);l>0&&([s,o]=Ae(s,o,104,86,mt(e*2.5)*.18*l*i));let c=Yt(130,144,n)*Yt(180,130,t);return s+=c*Math.abs(mt(e*6))*14*i,[s,o-Math.abs(mt(e*5))*4*i*Yt(184,170,t)]}},chalutier:{d:5.5,f:(n,t,e)=>{let i=le(e);if(t>168)return[n,t+mt(n*.05+e*3)*3.4*i];let s=Ae(n,t,98,172,mt(e*1.9)*.075*i);return[s[0]-Ln(e,2,4)*130,s[1]+mt(e*2.3)*2.6*i]},plus:{n:6,forme:"oiseau",f:(n,t)=>{let e=(t-.3)/5;return e<0?null:[180-e*150-n*17,22+mt(t*2+n)*8+n%3*10,1+.3*mt(t*9+n*2),mt(t*3+n)*.2]}}},chapelle:{d:5.5,f:(n,t,e)=>{let i=Math.hypot(n-138,t-70);return n>132.5&&n<143.5&&t>63&&t<77&&i<7.5?Ae(n,t,138,62,mt(e*6)*.5*le(e)):[n,t]},plus:{n:10,forme:"oiseau",f:(n,t)=>{let e=(t-.5-n*.12)/4;return e<0||e>1?null:[138-e*(90+n*11),22-mt(e*2.6)*(16+n*2)-n%3*8,.7+.3*mt(t*11+n),0]}}}},k_={feuille:"+s 100,94! 104,99 100,107! 96,99",vapeur:"+e 100 100 4 3.4",bulle:"+e 100 100 4 4; -e 100 100 2.8 2.8",goutte:"+s 100,95! 102.6,101 100,104 97.4,101",etoile:"+s 100,92! 101,99 108,100! 101,101 100,108! 99,101 92,100! 99,99",note:"+e 97 106 3.4 2.6 -20; +l 1.3 1.3 100,105 100,91; +s 100,90! 106,95 105,101! 104,96 100,95!",oiseau:"+s 88,96! 95,96 100,101 105,96 112,96! 105,98.5 100,104 95,98.5"};function Qh(n){let t=z_[n]||{d:3,f:(p,m)=>[p,m]},e=Wl(Qi(Pi[n]),1.5),i=e.f([0,0]),s=e.k,o=(t.parts?t.parts(Pi[n]):[Pi[n]]).flatMap((p,m)=>{let g=Rn("union",Qi(p),null).map(v=>Eo(tr(v),9));return Array.from({length:t.copies||1},(v,M)=>({k:m,c:M,T:g}))}),l=[],c=[];for(let p of o)for(let m of p.T){let g=l.length;for(let v of m.v)l.push([v[0],v[1],p.k,p.c]);for(let v of m.f)c.push(g+v)}let u=l.length,f=null;if(t.plus){let p=Rn("union",Qi(k_[t.plus.forme]),null).map(tr);f=[];for(let m=0;m<t.plus.n;m++)for(let g of p){let v=l.length;for(let M of g.v)l.push([M[0]-100,M[1]-100,m,0]);for(let M of g.f)c.push(v+M)}}return{duree:t.d,A:t,V:l,F:new Uint32Array(c),n0:u,pos:new Float32Array(l.length*3),mettre(p,m=this.pos){for(let M=0;M<u;M++){let b=l[M],y=p<=0?b:t.f(b[0],b[1],p,b[2],b[3]);m[M*3]=i[0]+y[0]*s,m[M*3+1]=i[1]-y[1]*s}let g=-1,v=null;for(let M=u;M<l.length;M++){let b=l[M];if(b[2]!==g&&(g=b[2],v=p>0?t.plus.f(g,p):null),v){let y=Hn(v[3])*v[2],x=mt(v[3])*v[2];m[M*3]=i[0]+(v[0]+b[0]*y-b[1]*x)*s,m[M*3+1]=i[1]-(v[1]+b[0]*x+b[1]*y)*s}else m[M*3]=m[M*3+1]=99}return m},point:p=>[i[0]+p[0]*s,i[1]-p[1]*s]}}var Ql=[0,3,5,7,10],bs=n=>220*2**(n/12),Ii=2*Math.PI,iu=[0,-3,-5],V_={metal:[[1,1,1.5],[2.76,.28,.7],[5.4,.07,.3]],cristal:[[1,1,2],[2.01,.3,1.1],[4.1,.1,.5]],bois:[[1,1,.16],[2.4,.3,.07]],pierre:[[1,1,.13],[1.52,.5,.1]],papier:[[1,.25,.08]]};function Rr(n,t,e,i,s,o,l=1){for(let[c,u,f]of V_[o]){let p=f*l,m=Ii*i*c/t;if(i*c>7e3)continue;let g=Math.floor(p*5*t),v=Math.floor(e*t),M=.009*t;for(let b=0;b<g&&v+b<n.length;b++){let y=Math.min(1,b/M),x=1-b/g;n[v+b]+=Math.sin(m*b)*s*u*y*y*(3-2*y)*Math.exp(-b/t/p*1.8)*x}}}function tu(n,t,e,i,s,o,l){let c=Math.floor(i*t),u=Math.floor(e*t),f=1-Math.exp(-Ii*o/t),p=0,m=0,g=0;for(let v=0;v<c&&u+v<n.length;v++){let M=l()*2-1;p+=(M-p)*f,m+=(p-m)*f,g+=(m-g)*f*.25,n[u+v]+=(m-g)*s*Math.sin(Math.PI*v/c)**1.5}}function eu(n,t,e,i=.8){let s=new Float32Array(n.length);for(let o of[29.7,37.1,41.1,43.7,53.3,61.7]){let l=Math.round(o*t/1e3),c=new Float32Array(l),u=0;for(let f=0,p=0;f<n.length;f++){let m=c[p];u=m*.62+u*.38,c[p]=n[f]+u*i,s[f]+=m/6,++p===l&&(p=0)}}for(let o of[5.3,12.7]){let l=Math.round(o*t/1e3),c=new Float32Array(l);for(let u=0,f=0;u<n.length;u++){let p=c[f],m=s[u]+p*.5;c[f]=m,s[u]=p-m*.5,++f===l&&(f=0)}}for(let o=0;o<n.length;o++)n[o]+=s[o]*e;return n}function nu(n,t,e,i=.25){let s=0,o=0,l=Math.exp(-Ii*70/t);for(let f=0;f<n.length;f++){let p=n[f];s=l*(s+p-o),o=p,n[f]=s}let c=0;for(let f of n)c=Math.max(c,Math.abs(f));let u=Math.floor(i*t);for(let f=0;f<n.length;f++)n[f]*=e/(c||1)*Math.min(1,(n.length-1-f)/u);return n}function $d(n,t,e,i){let s=Math.round(t*n),o=new Float32Array(s);for(let[c,u,f]of e){let p=Math.round(c*t)/t,m=Math.max(1,Math.round(f*t))/t,g=i()*Ii,v=i()*Ii;for(let M=0;M<s;M++){let b=M/n;o[M]+=Math.sin(Ii*p*b+g)*u*(.68+.32*Math.sin(Ii*m*b+v))}}let l=0;for(let c of o)l=Math.max(l,Math.abs(c));for(let c=0;c<s;c++)o[c]/=l;return o}var Kd=16;function jd(n,t){let[e,i=0]=n.split(":"),s=ql(n),o=iu[i]||0,l=u=>new Float32Array(Math.ceil(u*t));if(e==="nappe"){let u=[];for(let[f,p]of[[-12,.5],[-5,.42],[0,.3],[3,.2],[7,.14]])for(let m of[-.0016,.0019]){let g=bs(f+o)*(1+m);u.push([g,p,.07],[g*2,p*.24,.1],[g*3,p*.07,.13])}return $d(t,Kd,u,s)}if(e==="harmonie"){let u=[];for(let[f,p]of[[7,.5],[12,.42],[19,.22],[24,.1]])for(let m of[-.0012,.0013])u.push([bs(f+o)*(1+m),p,.12]);return $d(t,Kd,u,s)}if(e==="air"){let f=Math.round(12*t),p=Math.round(1.5*t),m=new Float32Array(f+p),g=1-Math.exp(-Ii*[220,520,420][i]/t),v=0,M=0,b=0;for(let R=0;R<f+p;R++)v+=(s()*2-1-v)*g,M+=(v-M)*g,b+=(M-b)*.004,m[R]=M-b;let y=m.slice(0,f);for(let R=0;R<p;R++){let I=R/p*Math.PI/2;y[R]=m[R]*Math.sin(I)+m[f+R]*Math.cos(I)}let x=0;for(let R=0;R<f;R++)y[R]*=.55+.45*Math.sin(Ii*2*R/f)*(i===2?1:.5),x=Math.max(x,Math.abs(y[R]));for(let R=0;R<f;R++)y[R]/=x;return y}if(e==="victoire"){let u=l(6.5);return[0,7,12,15,19,24].forEach((f,p)=>{Rr(u,t,p*.17,bs(f+o),.5,"cristal",1.1),p%2===0&&Rr(u,t,p*.17,bs(f-12+o),.3,"metal",1.4)}),nu(eu(u,t,.7,.84),t,1,1.5)}if(e==="oiseau"){let u=l(.7);for(let f=0;f<3;f++)Rr(u,t,f*.12,2100+s()*500,.5,"papier");return nu(eu(u,t,.5),t,1)}let c=l({metal:3,cristal:3.6,bois:.8,pierre:.8,papier:.5}[e]);return e==="metal"&&Rr(c,t,0,440,1,e),e==="cristal"&&Rr(c,t,0,880,1,e),e==="bois"&&(Rr(c,t,0,330,1,e),tu(c,t,0,.03,1.4,1600,s)),e==="pierre"&&(Rr(c,t,0,220,1,e),tu(c,t,0,.13,2,800,s)),e==="papier"&&tu(c,t,0,.16,3,2600,s),nu(eu(c,t,e==="metal"||e==="cristal"?.55:.35),t,1)}var Qd={metal:440,cristal:880,bois:330,pierre:220,papier:440};var ve,Gn={},Lr=null,ru,su={musique:.7,effets:.8,ambiance:.6},Ro=0,ec=0,tp=0,Co=[],ep=-1,ip={musique:.5,effets:.5,ambiance:.3},Po=new Map,Ts,np=0,Io=new Map;try{Ts=new Worker("ouvrier.js"),Ts.onmessage=n=>{let t=Io.get(n.data.n);Io.delete(n.data.n),t?.(n.data.s)},Ts.onerror=()=>{Ts=null,Io.forEach(n=>n(null)),Io.clear()}}catch{}function tc(n){return Po.has(n)||Po.set(n,new Promise(t=>{if(!Ts)return t(null);Io.set(++np,t),Ts.postMessage({n:np,son:n,sr:ve.sampleRate})}).then(async t=>{t||(await new Promise(i=>setTimeout(i,60)),t=jd(n,ve.sampleRate));let e=ve.createBuffer(1,t.length,ve.sampleRate);return e.copyToChannel(t,0),Po.get(n).b=e,e})),Po.get(n)}var ou=n=>{if(su={...su,...n},ve)for(let t in Gn)Gn[t].gain.setTargetAtTime(su[t]**1.5*ip[t],ve.currentTime,.08)};function Dr(){if(ve){ve.state!=="running"&&ve.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(n){try{ve=new n({latencyHint:"playback"})}catch{ve=new n}for(let t in ip)Gn[t]=ve.createGain(),Gn[t].gain.value=0,Gn[t].connect(ve.destination);ou({});for(let t of["cristal","metal","bois","pierre","papier"])tc(t);Lo(ec)}}var rp=n=>{ve&&(n?ve.suspend().catch(()=>{}):ve.resume().catch(()=>{}))};function au(n,t,e,i=1,s=0){let o=Po.get(n)?.b;if(!o){ve&&tc(n);return}let l=ve.currentTime+s,c=ve.createBufferSource(),u=ve.createGain();c.buffer=o,c.playbackRate.value=i,u.gain.value=t,c.connect(u).connect(e),c.start(l);let f={g:u,s:c};if(Co.push(f),c.onended=()=>{Co=Co.filter(p=>p!==f),u.disconnect()},Co.length>6){let p=Co.shift();p.g.gain.setTargetAtTime(0,ve.currentTime,.04),p.s.stop(ve.currentTime+.3)}}var nc=(n,t,e,i,s)=>au(n,e,i,bs(t+iu[ec])/Qd[n],s);function sp(n,t){if(!ve||ve.state!=="running")return;let e=ve.currentTime;if(e-tp<.17)return;tp=e;let i=Math.floor(Math.random()*5);i===ep&&(i=(i+1)%5),ep=i;let s=.1+.1*Math.min(1,t),o=Ql[i]+(Ro>.6?12:0);nc(n,n==="cristal"?o+12:n==="pierre"?o-5:o,n==="papier"?s*1.3:n==="bois"||n==="pierre"?s*1.8:s,Gn.effets)}var ir=()=>{ve&&nc("cristal",12,.13,Gn.effets)},ic=n=>{ve&&nc("cristal",Ql[n%5]+12*(n/5|0),.18,Gn.effets)};function lu(){ve&&au("victoire:"+ec,.62,Gn.effets)}var cu=n=>{let t=Math.abs(n-Ro);Ro=n,Lr&&ve&&t>.004&&Lr.h?.gain.setTargetAtTime(.42*Math.max(0,n-.3),ve.currentTime,.5)};async function Lo(n){if(ec=n,!ve||Lr?.u===n)return;let t={u:n,S:[]},e=Lr;if(Lr=t,clearInterval(ru),e)for(let{s:i,g:s}of e.S)s.gain.setTargetAtTime(0,ve.currentTime,.6),i.stop(ve.currentTime+5);tc("victoire:"+n);for(let[i,s,o]of[["nappe",.34,"musique"],["harmonie",0,"musique"],["air",.3,"ambiance"]]){let l=await tc(i+":"+n);if(Lr!==t)return;let c=ve.createBufferSource(),u=ve.createGain();c.buffer=l,c.loop=!0,u.gain.value=0,u.gain.setTargetAtTime(s,ve.currentTime,1.4),c.connect(u).connect(Gn[o]),c.start(),t.S.push({s:c,g:u}),i==="harmonie"&&(t.h=u,u.gain.setTargetAtTime(.42*Math.max(0,Ro-.3),ve.currentTime,.5))}Lr===t&&(clearInterval(ru),ru=setInterval(()=>{ve.state!=="running"||document.hidden||(Math.random()<.55&&nc("cristal",Ql[Math.floor(Math.random()*5)]+[0,12,12][Math.floor(Math.random()*3)],.11+.06*Ro,Gn.musique,Math.random()*.5),n===1&&Math.random()<.2&&au("oiseau:1",.16,Gn.ambiance))},2400))}var op="shadow-1",Do=()=>({faits:{},favoris:[],enCours:null,mode:"decouverte",reglages:{musique:.7,effets:.8,ambiance:.6,vibre:!0,sens:1,assist:!0,precis:!1,anneau:!0,calme:!1,contraste:!1,texte:1,profil:"auto",intro:!0,langue:null},stats:{rot:0,temps:0,indices:0},dernier:null}),Gt=Do();try{let n=JSON.parse(localStorage.getItem(op));n&&(Gt={...Do(),...n,reglages:{...Do().reglages,...n.reglages},stats:{...Do().stats,...n.stats}})}catch{}var ii=()=>{try{localStorage.setItem(op,JSON.stringify(Gt))}catch{}},ap=()=>{let n=Gt.reglages;Gt=Do(),Gt.reglages=n,ii()};var G_={fr:{slogan:"Tout d\xE9pend de la lumi\xE8re.",jouer:"Commencer",suite:"Reprendre",oeuvres:"\u0152uvres",musee:"Mus\xE9e",grande:"Grande \u0153uvre",reglages:"R\xE9glages",decouverte:"D\xE9couverte",mystere:"Myst\xE8re",zen:"Zen",md:"Tu vois la silhouette \xE0 retrouver.",mm:"Tu ignores ce que l\u2019ombre cache.",mz:"Indices illimit\xE9s, rien n\u2019est compt\xE9.",suivant:"Suivante",revoir:"Revoir",retour:"Retour",autres:"Autres jeux",pause:"Pause",reprendre:"Reprendre",liste:"Toutes les \u0153uvres",accueil:"Accueil",ferme:"Encore {n} \u0153uvres dans la salle pr\xE9c\xE9dente",ferme1:"Encore une \u0153uvre dans la salle pr\xE9c\xE9dente",musique:"Musique",effets:"Sons",ambiance:"Ambiance",vibre:"Vibrations",sens:"Vitesse de rotation",assist:"Aide \xE0 l\u2019alignement",precis:"Gestes pr\xE9cis",anneau:"Anneau de proximit\xE9",calme:"Moins d\u2019animations",contraste:"Contraste renforc\xE9",texte:"Taille du texte",profil:"Qualit\xE9 d\u2019image",auto:"Auto",eco:"\xC9conomie",standard:"Standard",haute:"Haute",ultra:"Ultra",intro:"Introduction",langue:"Langue",effacer:"Effacer ma progression",sur:"Tout effacer ?",oui:"Oui, effacer",non:"Non",vide:"Tes \u0153uvres appara\xEEtront ici.",videG:"Chaque \u0153uvre trouv\xE9e prend place dans le paysage.",ombre:"Ombre parfaite",libre:"Tourner librement",animer:"Animer",favori:"Favori",image:"Image",partager:"Partager",trouve:"Trouv\xE9e en {t}",guide:"Trouv\xE9e avec le guide",fin:"Toutes les ombres sont r\xE9v\xE9l\xE9es.",titres:["Apprenti des ombres","Sculpteur de lumi\xE8re","Explorateur des silhouettes","Artisan de l\u2019illusion","Gardien des secrets","Ma\xEEtre des ombres"],nouveau:"Nouveau titre",salle:"Nouvelle salle ouverte",indice:"Indice",recommencer:"Replacer",annuler:"Annuler",retablir:"R\xE9tablir",lampe:"D\xE9place la lumi\xE8re",devine:"Devineras-tu ce que cache cette sculpture ?",voir:"Voir le paysage",source:"mrtataf.github.io/jeux",passer:"Passer"},en:{slogan:"Everything depends on the light.",jouer:"Begin",suite:"Continue",oeuvres:"Works",musee:"Museum",grande:"Grand work",reglages:"Settings",decouverte:"Discovery",mystere:"Mystery",zen:"Zen",md:"You can see the silhouette to find.",mm:"You don\u2019t know what the shadow hides.",mz:"Unlimited hints, nothing is counted.",suivant:"Next",revoir:"Replay",retour:"Back",autres:"More games",pause:"Paused",reprendre:"Resume",liste:"All works",accueil:"Home",ferme:"{n} more works in the previous room",ferme1:"One more work in the previous room",musique:"Music",effets:"Sounds",ambiance:"Ambience",vibre:"Vibration",sens:"Rotation speed",assist:"Alignment help",precis:"Precise gestures",anneau:"Proximity ring",calme:"Fewer animations",contraste:"Higher contrast",texte:"Text size",profil:"Image quality",auto:"Auto",eco:"Economy",standard:"Standard",haute:"High",ultra:"Ultra",intro:"Introduction",langue:"Language",effacer:"Erase my progress",sur:"Erase everything?",oui:"Yes, erase",non:"No",vide:"Your works will appear here.",videG:"Every work you find takes its place in the landscape.",ombre:"Perfect shadow",libre:"Rotate freely",animer:"Animate",favori:"Favourite",image:"Image",partager:"Share",trouve:"Found in {t}",guide:"Found with the guide",fin:"Every shadow has been revealed.",titres:["Shadow apprentice","Sculptor of light","Silhouette explorer","Craftsman of illusion","Keeper of secrets","Master of shadows"],nouveau:"New title",salle:"New room open",indice:"Hint",recommencer:"Reset",annuler:"Undo",retablir:"Redo",lampe:"Move the light",devine:"Can you guess what this sculpture hides?",voir:"See the landscape",source:"mrtataf.github.io/jeux",passer:"Skip"}},Tn="fr",hu=n=>{Tn=n||(/^fr/i.test(navigator.language||"fr")?"fr":"en"),document.documentElement.lang=Tn},It=(n,t)=>{let e=G_[Tn][n]??n;if(t)for(let i in t)e=e.replace(`{${i}}`,t[i]);return e};var rc=2600,Ri=1200,uu=new Map;function lp(n){if(!uu.has(n)){let t=Qi(Pi[n]),e=1e9,i=1e9,s=-1e9,o=-1e9;for(let c of t)for(let u of c)e=Math.min(e,u[0]),i=Math.min(i,u[1]),s=Math.max(s,u[0]),o=Math.max(o,u[1]);let l=t.map(c=>"M"+c.map(u=>u[0].toFixed(1)+" "+u[1].toFixed(1)).join("L")+"Z").join("");uu.set(n,{d:l,b:[e,i,s,o]})}return uu.get(n)}var sc=(n,t="")=>{let{d:e,b:i}=lp(n),s=Math.max(i[2]-i[0],i[3]-i[1])*1.12,o=(i[0]+i[2]-s)/2,l=(i[1]+i[3]-s)/2;return`<svg class="${t}" viewBox="${o.toFixed(1)} ${l.toFixed(1)} ${s.toFixed(1)} ${s.toFixed(1)}" aria-hidden="true"><path fill-rule="evenodd" d="${e}"/></svg>`},cp=[["montgolfiere",300,330,230,0],["mouette",2020,290,130,0],["triskell",1330,330,220,0],["papillon",820,420,90,3],["chateau",420,640,250,1],["moulin",1010,640,200,1],["chapelle",1560,665,230,1],["elephant",720,655,100,1,1],["girafe",600,650,165,1,1],["cheval",1190,668,105,1,1],["phare",2370,690,300,1],["voilier",1900,770,170,2],["baleine",2130,820,110,2],["chalutier",2420,880,190,2],["port",1720,880,210,2],["dolmen",1240,880,150,2],["cerf",940,880,200,2,1],["renard",1070,885,100,2],["cygne",735,884,130,2],["arbre",190,1075,560,3],["hibou",1240,736,100,2],["chat",520,1075,190,3,1],["lapin",730,1075,160,3],["escargot",900,1082,90,3,1],["theiere",1080,1080,120,3],["guitare",1290,1080,250,3],["hermine",1500,1080,190,3],["macareux",1720,1080,200,3],["ancre",1960,1085,230,3],["poisson",2230,1075,130,3]],hp=[["#4a2c48",0],["#7d4a5c",.1],["#4d2b47",.22],["#170c18",.4]],fu=(n,t,e,i)=>{n.fillStyle=i,n.beginPath(),n.moveTo(-600,Ri+60);for(let s=-600;s<=rc+600;s+=14)n.lineTo(s,t+e(s));n.lineTo(rc+600,Ri+60),n.closePath(),n.fill()};function up(n,t,e,i,s){let o=n.getContext("2d"),l=n.height,c=l/Ri,u=n.width/c,f=o.createLinearGradient(0,0,0,l);[["0","#2b2146"],[".28","#75435f"],[".52","#d9804f"],[".66","#ffcf83"],["1","#ffdf9f"]].forEach(v=>f.addColorStop(+v[0],v[1])),o.setTransform(1,0,0,1,0,0),o.fillStyle=f,o.fillRect(0,0,n.width,l),o.setTransform(c,0,0,c,0,0);for(let v=0;v<46;v++){let M=.25+.5*Math.abs(Math.sin(i*.5+v*1.7));o.fillStyle=`rgba(255,232,196,${M*(1-v%9/10)})`,o.beginPath(),o.arc(v*397%2900-e*.05,v*83%330,1.3+v%3*.7,0,7),o.fill()}let p=1330-e*.5,m=o.createRadialGradient(p,640,20,p,640,560);m.addColorStop(0,"rgba(255,246,214,.95)"),m.addColorStop(.18,"rgba(255,222,150,.75)"),m.addColorStop(1,"rgba(255,190,110,0)"),o.fillStyle=m,o.fillRect(-10,0,u+20,Ri),hp.forEach(([v,M],b)=>{o.save(),o.translate(-e*(.55+M*1.12),0),o.shadowColor="rgba(30,10,20,.45)",o.shadowBlur=26*c,o.shadowOffsetY=7*c,b===1&&(((x,R)=>{o.save(),o.shadowBlur=0;let I=o.createLinearGradient(0,x,0,x+260);I.addColorStop(0,"#f3a765"),I.addColorStop(1,"#8a4a58"),o.fillStyle=I,o.fillRect(1480,x,1900,520),o.strokeStyle="rgba(255,236,190,.55)",o.lineWidth=2.4;for(let T=0;T<40;T++){let D=1500+T*331%1700,L=x+14+T*47%210,O=18+T%5*13;o.beginPath(),o.moveTo(D+Math.sin(i*.8+T)*9,L),o.lineTo(D+O+Math.sin(i*.8+T)*9,L),o.stroke()}o.restore()})(650),fu(o,640,x=>x<1640?Math.sin(x*.006)*14+Math.sin(x*.017+1)*5:60+(x-1640)*.5>400?700:60+(x-1640)*.5,v),o.fillStyle=v,o.beginPath(),o.moveTo(2190,740),o.quadraticCurveTo(2370,640,2600,700),o.lineTo(3300,690),o.lineTo(3300,760),o.closePath(),o.fill()),b===2&&fu(o,872,x=>x<1500?Math.sin(x*.005+2)*12+Math.sin(x*.021)*4:4+(x-1500)*(x<1620?0:.14)+(x>2e3?40+Math.sin(x*.04+i)*3:0),v),b===3&&fu(o,1070,x=>Math.sin(x*.007)*9+Math.abs(Math.sin(x*.13))*-7*(x%340<150?1:.2),v);for(let[x,R,I,T,D,L]of cp)if(D===b&&t[x]){let{d:O,b:k}=lp(x),P=T/(k[3]-k[1]),C=0,z=0,Z=1;x==="montgolfiere"&&(C=Math.sin(i*.5)*12),["voilier","chalutier"].includes(x)&&(z=Math.sin(i*.9+R)*.03),x==="mouette"&&(C=Math.sin(i*.8)*10),x==="papillon"&&(Z=.55+.45*Math.abs(Math.cos(i*3))),x==="triskell"&&(z=i*.1);let K=s?.id===x?s.k:1;o.save(),o.translate(R,I+C),x==="triskell"?(o.translate(0,-T/2),o.rotate(z),o.translate(0,T/2)):o.rotate(z),o.scale(P*(L?-1:1)*Z,P),o.translate(-(k[0]+k[2])/2,-k[3]),o.globalAlpha=Math.min(1,K*1.5),K<1&&(o.shadowColor=`rgba(255,214,130,${1-K})`,o.shadowBlur=90*c),o.fillStyle=x==="papillon"?"#26121f":v,o.fill(new Path2D(O),"evenodd"),o.restore()}o.restore()});let g=o.createLinearGradient(0,0,0,Ri);g.addColorStop(0,"rgba(20,8,20,.35)"),g.addColorStop(.3,"rgba(0,0,0,0)"),o.fillStyle=g,o.fillRect(0,0,u,Ri)}var fp=n=>{let t=cp.find(e=>e[0]===n);return t?[t[1],hp[t[4]][1]]:[1300,0]};var X_="0.2",xu=n=>document.querySelector(n),Wn=xu("#ui"),Ni=xu("#couche"),Li=xu("#scene"),Be=()=>Gt.reglages,xt=(n,t={},...e)=>{let i=document.createElement(n);for(let s in t){let o=t[s];if(s.startsWith("aria-")&&o!=null){i.setAttribute(s,String(o));continue}o==null||o===!1||(s==="cl"?i.className=o:s==="html"?i.innerHTML=o:s.startsWith("on")?i.addEventListener(s.slice(2),o):i.setAttribute(s,o===!0?"":o))}return i.append(...e.flat().filter(s=>s!=null&&s!==!1)),i},W_={retour:"M15 5l-7 7 7 7",pause:"M9 6v12M15 6v12",indice:"M8 15a6 6 0 1 1 8 0c-.8.8-1 1.4-1 2.5H9c0-1.100-.2-1.700-1-2.500zM9.500 20.500h5M12 11v3",replacer:"M5 12a7 7 0 1 0 2.200-5.100M7.500 3v4.200h4.200",annuler:"M8 5L4 9l4 4M4.500 9H14a5 5 0 0 1 0 10h-3",retablir:"M16 5l4 4-4 4M19.500 9H10a5 5 0 0 0 0 10h3",oeuvres:"M4 5h7v9H4zM14 5h6v5h-6zM14 13h6v6h-6zM4 17h7v2H4z",musee:"M3.500 9.500L12 4l8.500 5.500zM6 10v8M10 10v8M14 10v8M18 10v8M4 20h16",grande:"M3 18c3-5 5-5 7-1 2-7 5-9 11-9M3 21h18M17 5.500a1.500 1.500 0 1 0 .1 0",reglages:"M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5",coeur:"M12 20S4 15 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 15 12 20 12 20z",image:"M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 9h.1",partager:"M12 15V4M8 7.500L12 3.500l4 4M6 11.500H5V20h14v-8.500h-1",animer:"M7 5l12 7-12 7z",parfait:"M12 3v3M12 18v3M3 12h3M18 12h3M12 8.500a3.500 3.500 0 1 0 .1 0"},Sp=n=>xt("span",{html:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${W_[n]}"/></svg>`}).firstChild,Le=(n,t,e,i,s)=>xt("button",{cl:n,"aria-label":s?null:t,onclick:o=>{Dr(),ir(),e(o)}},i&&Sp(i),s&&t),yu=n=>$e.find(t=>t.id===n),Rs=n=>n[Tn],Mu=n=>Ao[n.u].id,dt,ke="",qt=null,Ie=[],Ge=[...cn],rn=0,Ye=0,Qe=!0,Cs=0,Nr=[],Bo=[],Dn=null,ri=!1,dp=0,Es=0,Te=null,Or=0,zo=0,ko=!1,rr=!1,bp=0,pi=[],xn=0,Fr=0,Ls=!1,He=(n,t,e=i=>i*i*(3-2*i))=>new Promise(i=>{let s=Ye;if(n<=0)return t(1),i(!0);pi.push({t:0,d:n,f:o=>t(e(o)),ok:i,j:s})}),lc=n=>He(n,()=>{}),Y_=n=>{if(Be().vibre)try{navigator.vibrate?.(n)}catch{}},Ps,pp=0,No=new Map,ws=new Map;try{Ps=new Worker("ouvrier.js"),Ps.onmessage=n=>{let t=No.get(n.data.n);No.delete(n.data.n),n.data.err?t.non(n.data.err):t.oui(n.data.f)},Ps.onerror=()=>{Ps=null,No.forEach(n=>n.non("ouvrier")),No.clear()}}catch{}function Su(n){if(!ws.has(n.id)){let t=Ps?new Promise((e,i)=>{No.set(++pp,{oui:e,non:i}),Ps.postMessage({n:pp,def:n})}).catch(()=>wo(n)):new Promise(e=>setTimeout(()=>e(wo(n)),30));ws.set(n.id,t),ws.size>5&&ws.delete(ws.keys().next().value)}return ws.get(n.id)}var Tp={id:"hirondelle",u:0,d:1,style:"eclats",mats:[["laiton","cuivre"]],fr:"",en:""},gi=(n,...t)=>{ke=n,Wn.className="v-"+n,Wn.replaceChildren(...t),Ni.replaceChildren(),xn=1},Di=()=>$e.filter(n=>Gt.faits[n.id]).length,mu=n=>$e.filter(t=>t.u===n&&Gt.faits[t.id]).length,Uo=n=>n===0||mu(n-1)>=6,bu=n=>{let t=$e[n];if(Gt.faits[t.id])return!0;if(!Uo(t.u))return!1;let e=0;for(let i=t.u*10;i<n;i++)Gt.faits[$e[i].id]||e++;return e<2},oc=n=>n>=30?5:n>=25?4:n>=18?3:n>=11?2:n>=4?1:0,Tu=()=>{let n=$e.findIndex((t,e)=>!Gt.faits[t.id]&&bu(e));return n<0?null:n};function Vo(){let n=innerWidth,t=innerHeight;if(!n||!t)return;let e=n/t<1.05;dt.enTitre=ke==="accueil"&&e,dt.marges=ke==="accueil"?e?[8,Math.min(270,t*.36)]:[10,10]:ke==="jeu"||ke==="fin"?[e?62:14,e?qt?.lum?128:84:14]:[60,104],dt.large=!!qt?.lum&&ke!=="accueil",dt.gauche=ke==="accueil"?.3:0,dt.taille(n,t),Iu(),xn=1}async function Eu(n,t){await He(dt.eclat>.05?260:0,s=>dt.eclat=Math.min(dt.eclat,1-s));let e=await Su(n);if(t!==Ye)return!1;n!==Tp&&dt.opTitre(0),dt.finVivante(),dt.densite=1,dt.chaleur=0,dt.uP.uContour.value=0,dt.uP.uInd.value.w=0,dt.vue={zoom:1,dx:0,dy:0};let i=n.id==="hirondelle"?{...n,...e,lumSol:cn}:Zd(n,e);return qt=i,dt.ambiance(Mu(n)),dt.charger(i.objets,n.mats.length===i.objets.length?n.mats:i.objets.map(()=>n.mats[0])),rn=0,Dn=null,Fr=0,!0}var sr=()=>{Ie.forEach((n,t)=>dt.poser(t,n.q,n.pos)),dt.lumiere(Ge[0],Ge[1]),Iu(),xn=1},Oo=!0;async function Oi(){let n=++Ye;if(Qe=!0,Gt.enCours&&ii(),bp)return location.reload();ke==="jeu"&&mi();let t=Oo&&Be().intro&&!Be().calme;ke="accueil";let e=q_();if(t?(Wn.className="v-accueil efface",Wn.replaceChildren(xt("button",{cl:"passer",onclick:()=>{Dr(),mp()}},It("passer"))),Wn.classList.remove("efface")):gi("accueil",e),!await Eu(Tp,n))return;Lo(0),rr=!0,Vo(),dt.opTitre(0),Ie=[{q:ae.axe(.25,1,.1,2.5),pos:[0,0,0]}],Ge=[...cn],sr(),dt.socles.forEach(l=>l.u.sel.value=.4);let i=!1,s=async()=>{i||n!==Ye||(i=!0,(Oo||t)&&(Oo=!1,gi("accueil",e)),dt.finVivante(),dt.eclat=1,dt.densite=0,He(900,l=>dt.densite=l).then(()=>{}),dt.uP.uContour.value=0,dt.chaleur=0,await He(700,l=>dt.opTitre(l)),n===Ye&&(Fr=.32))};if(mp=()=>{pi=[],s()},!t){Oo=!1,He(900,l=>dt.eclat=l),i=!0,He(900,l=>dt.opTitre(l)),Fr=.32;return}if(ic(0),He(2e3,l=>dt.eclat=l*l),await He(3900,l=>{Ie[0].q=ae.axe(.25,1,.1,2.5*(1-l)),sr()},l=>l<.5?2*l*l:1-(2-2*l)**2/2),i||n!==Ye||(lu(),He(500,l=>{dt.uP.uContour.value=l,dt.chaleur=l}),await lc(650),i||n!==Ye))return;let o=Qh("hirondelle");dt.vivante(o),await He(o.duree*1e3*.8,l=>{dt.vivre(l*o.duree*.8),dt.uP.uContour.value=1-l},l=>l),s()}var mp=()=>{};function q_(){let n=Gt.enCours?$e.findIndex(o=>o.id===Gt.enCours.id):Tu(),t=xt("p",{cl:"dit"}),e={decouverte:"md",mystere:"mm",zen:"mz"},i=xt("div",{cl:"modes",role:"group"},Object.keys(e).map(o=>Le("",It(o),()=>{Gt.mode=o,ii(),s()},null,1))),s=()=>{[...i.children].forEach((o,l)=>o.setAttribute("aria-pressed",Object.keys(e)[l]===Gt.mode)),t.textContent=It(e[Gt.mode])};return s(),xt("section",{cl:"accueil"},xt("h1",{cl:"enseigne"},"SHADOW",xt("small",{},It("slogan"))),Le("lampe",It(Di()||Gt.enCours?"suite":"jouer"),()=>n==null||n<0?vu():hc(n,!0),null,1),i,t,xt("nav",{cl:"portes"},Le("",It("oeuvres"),Pp,"oeuvres",1),Le("",It("musee"),vu,"musee",1),Le("",It("grande"),()=>_u(),"grande",1),Le("",It("reglages"),Lu,"reglages",1)),xt("p",{cl:"signe"},`MrTataf \xB7 ${X_} \xB7 `,xt("button",{onclick:ex},It("autres"))))}var Ur,cc,gu;async function hc(n,t){let e=$e[n],i=++Ye;if(rr=!1,Qe=!0,(ke==="accueil"||dt.mTitre?.material.opacity>0)&&dt.opTitre(0),ke="jeu",Wn.classList.add("efface"),!await Eu(e,i))return;let s=t&&Gt.enCours?.id===e.id?Gt.enCours:null,o=jh(qt);if(Ie=(s?.poses||o.poses).map((c,u)=>({q:Vn(qt,u)?[...c.q]:ae.id,pos:[...qt.objets[u].pos]})),Ge=[...s?.L||o.L],Nr=[],Bo=[],Or=s?.temps||0,zo=s?.ind||0,ko=!1,Cs=0,rn=Ie.findIndex((c,u)=>Vn(qt,u)),rn<0&&(rn=0),Gt.enCours=s||{id:e.id,poses:Ie,L:Ge,temps:0,ind:0},Gt.dernier=e.id,ii(),Lo(e.u),dt.contour(qt.S),Z_(e),Vo(),sr(),Ho(rn,!0),await He(900,c=>dt.eclat=c),i!==Ye)return;Qe=!1,ri=!0,!Di()&&!s&&K_("main"),qt.lum&&!Gt.vuLampe&&Ur?.classList.add("appel");let l=$e[n+1];l&&Su(l)}function Z_(n){cc=Le("rond",It("annuler"),()=>gp(Nr,Bo),"annuler"),gu=Le("rond",It("retablir"),()=>gp(Bo,Nr),"retablir"),Ur=n.lum?$_():null,gi("jeu",xt("section",{cl:"hud b-"+Mu(n)},xt("div",{cl:"haut"},Le("rond",It("pause"),Cp,"pause"),Gt.mode==="decouverte"?xt("div",{cl:"cible",html:sc(n.id)}):xt("span",{cl:"num"},String($e.indexOf(n)+1))),xt("div",{cl:"bas"},xt("div",{},cc,gu),xt("div",{},Le("rond",It("recommencer"),J_,"replacer"),Le("rond ind",It("indice"),j_,"indice"))),Ur)),wu()}var wu=()=>{cc&&(cc.disabled=!Nr.length,gu.disabled=!Bo.length)},Br=()=>({poses:Ie.map(n=>({q:[...n.q],pos:[...n.pos]})),L:[...Ge]});function gp(n,t){Qe||!n.length||(t.push(Br()),Au(n.pop(),320))}var Au=(n,t)=>{let e=Br();return Dn=null,wu(),He(t,i=>{Ie.forEach((s,o)=>s.q=ae.slerp(e.poses[o].q,n.poses[o].q,i)),Ge=e.L.map((s,o)=>s+(n.L[o]-s)*i),sr()}).then(()=>{ri=!0,mi()})};function J_(){if(Qe)return;Go();let n=jh(qt);dt.vue={zoom:1,dx:0,dy:0},dt.majCam(),Au({poses:n.poses,L:n.L},600)}var Go=()=>{Nr.push(Br()),Nr.length>60&&Nr.shift(),Bo=[],wu()},mi=()=>{Qe||!qt||qt.id==="hirondelle"||(Gt.enCours={id:qt.id,...Br(),temps:Math.round(Or),ind:zo},ii())};function Ho(n,t){if(!Vn(qt,n))return;let e=n!==rn;rn=n;let i=qt.objets.length>1;if(dt.socles.forEach((s,o)=>s.u.sel.value=!i||o===n?1:.15),i&&(e||!t)){let s=dt.sculptures[n].mat.userData.u.uSel;He(700,o=>s.value=Math.sin(o*Math.PI)*1.6)}}var Xn=new Map,vp=0,du=[0,0],Cu=(n,t,e,i=1)=>{let s=Math.hypot(t,e);if(!s)return;let o=Math.min(innerWidth,innerHeight)*.34,l=Be().precis?.42:1,c=s/o*Be().sens*l*i,u=ae.norme(ae.mul(ae.axe(e,t,0,c),Ie[n].q));if(Be().assist&&ke==="jeu"&&!Te?.twist){let f=Ir(u);Math.abs(f)<2.4&&(u=ae.mul(ae.axe(0,0,1,-f*Math.min(.12,c*.25)),u))}Ie[n].q=u,dt.poser(n,u),ri=!0,xn=1,Gt.stats.rot+=c,Te&&(Te.angle+=c),Te?.angle>.3&&(Te.angle=0,sp(_o[qt.mats[0][0]].son,Te.v*.4))},Pu=(n,t)=>{Ge[0]=Math.max(-bn.x,Math.min(bn.x,Ge[0]+n)),Ge[1]=Math.max(bn.y0,Math.min(bn.y1,Ge[1]+t)),dt.lumiere(Ge[0],Ge[1]),Iu(),ri=!0,xn=1},uc=()=>qt?.lum&&!qt.objets.some((n,t)=>Vn(qt,t));Li.addEventListener("pointerdown",n=>{if(Dr(),ke!=="fin"&&!(!qt||Qe&&!rr))if(Li.setPointerCapture(n.pointerId),Xn.set(n.pointerId,[n.clientX,n.clientY]),Dn=null,Xn.size===1){let t=performance.now();if(t-vp<320&&Math.hypot(n.clientX-du[0],n.clientY-du[1])<34){let e={...dt.vue};He(300,i=>{dt.vue={zoom:e.zoom+(1-e.zoom)*i,dx:e.dx*(1-i),dy:e.dy*(1-i)},dt.majCam(),xn=1})}vp=t,du=[n.clientX,n.clientY],!rr&&qt.objets.length>1&&Ho(dt.viser(n.clientX,n.clientY),!0),Te={v:0,vx:0,vy:0,t,angle:0,neuf:!0},Ls=!0}else Te&&(Te.twist=!0)});Li.addEventListener("pointermove",n=>{let t=Xn.get(n.pointerId);if(!t||!Te)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(Te.neuf){if(Math.hypot(e,i)<3)return;Te.neuf=!1,rr||Go(),Ds()}let s=performance.now(),o=Math.max(4,s-Te.t);if(Xn.size===1)Te.v=Te.v*.7+Math.hypot(e,i)/o*.3,Te.vx=Te.vx*.6+e/o*.4,Te.vy=Te.vy*.6+i/o*.4,Te.t=s,!rr&&uc()?Pu(e*.022,-i*.022):Cu(rn,e,i,Math.min(1.12,.5+Te.v*1.5));else{let l=[...Xn].find(([g])=>g!==n.pointerId)[1],c=Math.atan2(t[1]-l[1],t[0]-l[0]),u=Math.atan2(n.clientY-l[1],n.clientX-l[0]),f=Math.hypot(t[0]-l[0],t[1]-l[1]),p=Math.hypot(n.clientX-l[0],n.clientY-l[1]),m=u-c;m>Math.PI&&(m-=2*Math.PI),m<-Math.PI&&(m+=2*Math.PI),(Vn(qt,rn)||rr)&&(Ie[rn].q=ae.norme(ae.mul(ae.axe(0,0,1,-m),Ie[rn].q)),dt.poser(rn,Ie[rn].q),ri=!0),dt.vue.zoom=Math.max(1,Math.min(2.2,dt.vue.zoom*(f>20?p/f:1))),dt.majCam(),xn=1}Xn.set(n.pointerId,[n.clientX,n.clientY])});var Ep=n=>{!Xn.delete(n.pointerId)||!Te||Xn.size||(!Te.neuf&&!Te.twist&&performance.now()-Te.t<60&&Te.v>.12&&!uc()&&(Dn={i:rn,x:Te.vx,y:Te.vy}),Ls=!1,Te=null,ri=!0,mi())};Li.addEventListener("pointerup",Ep);Li.addEventListener("pointercancel",Ep);Li.addEventListener("wheel",n=>{n.preventDefault(),dt.vue.zoom=Math.max(1,Math.min(2.2,dt.vue.zoom*Math.exp(-n.deltaY*.001))),dt.majCam(),xn=1},{passive:!1});addEventListener("keydown",n=>{if(ke!=="jeu"||Qe||Ni.firstChild){n.key==="Escape"&&document.querySelector("[data-retour]")?.click();return}let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.key];if(t)n.preventDefault(),n.repeat||Go(),uc()?Pu(t[0]*.15,-t[1]*.15):Cu(rn,t[0]*(n.shiftKey?2:7),t[1]*(n.shiftKey?2:7));else if(n.key==="Tab"&&qt.objets.length>1){n.preventDefault();let e=rn;do e=(e+1)%qt.objets.length;while(!Vn(qt,e));Ho(e)}else n.key==="Escape"&&Cp()});function $_(){let n=xt("i"),t=xt("div",{cl:"orbe",role:"slider","aria-label":It("lampe"),tabindex:0},n),e=null;t.addEventListener("pointerdown",s=>{Qe||(t.setPointerCapture(s.pointerId),e=[s.clientX,s.clientY],Go(),Ds(),t.classList.remove("appel"),Gt.vuLampe=1,Ls=!0,Dr())}),t.addEventListener("pointermove",s=>{!e||Qe||(Pu((s.clientX-e[0])*2*bn.x/116,-(s.clientY-e[1])*(bn.y1-bn.y0)/62),e=[s.clientX,s.clientY])});let i=()=>{e&&(e=null,Ls=!1,ri=!0,mi())};return t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t}function Iu(){let n=Ur?.firstChild;n&&(n.style.left=73+Ge[0]/bn.x*56+"px",n.style.top=45-(Ge[1]-(bn.y0+bn.y1)/2)/(bn.y1-bn.y0)*58+"px")}var Ds=()=>Wn.querySelectorAll(".geste,.fleche,.guider").forEach(n=>n.remove());function K_(n){Ds();let t=dt.ecran(rn);n==="main"&&Wn.append(xt("div",{cl:"geste la",style:`inset:auto;left:${t[0]}px;top:${t[1]}px`,html:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 11V4.600a1.600 1.600 0 0 1 3.200 0V9.500l5.300 1.100c1.200.3 1.900 1.300 1.700 2.500l-.7 4.400c-.3 2-1.700 3.500-3.900 3.500h-2.300c-1.300 0-2.400-.6-3.200-1.600l-4-5c-.6-.8-.4-1.700.3-2.200.7-.4 1.500-.3 2.100.2z"/></svg>'}))}function _p(n,t,e,i){Wn.append(xt("div",{cl:"fleche",style:`inset:auto;left:${n}px;top:${t}px;rotate:${Math.atan2(i,e)}rad`,html:'<svg viewBox="0 0 150 44"><path d="M8 22H138M120 7l20 15-20 15"/></svg>'}))}async function j_(){if(Qe)return;let n=Ye,t=nr(qt,Ie),e=qt.objets.filter((f,p)=>Vn(qt,p)).length>1||qt.lum&&!uc(),i=["bout","elan",...e?["objet"]:[],"sens","guide"],s=i[Math.min(zo,i.length-1)];Ds(),Dn=null,zo++,Gt.stats.indices++;let o=f=>Vn(qt,f)?ae.angle(ae.mul(t.poses[f].q,ae.inv(Ie[f].q))):0,l=qt.lum?Math.hypot(Ge[0]-qt.lumSol[0],Ge[1]-qt.lumSol[1])/8:0,c=Ie.map((f,p)=>o(p)).reduce((f,p,m,g)=>p>g[f]?m:f,0),u=l>o(c)/1.6;if(s==="bout"){let f=dt.uP.uInd.value,p=[[-.8,.8],[.8,.7],[0,-.9]][$e.indexOf(yu(qt.id))%3];f.set(p[0]*(t.miroir?-1:1),p[1],1.15,0),await He(500,m=>{f.w=m,xn=1}),await lc(3200),await He(900,m=>{f.w=1-m,xn=1});return}if(s==="elan"){let f=Br(),p=nr(qt,Ie);await He(1100,m=>{let g=Math.sin(m*Math.PI)*.45;n===Ye&&(Ie.forEach((v,M)=>{Vn(qt,M)&&(v.q=ae.slerp(f.poses[M].q,p.poses[M].q,g))}),qt.lum&&(Ge=f.L.map((v,M)=>v+(qt.lumSol[M]-v)*g)),sr())},m=>m);return}if(s==="objet"){u?(Ur.classList.add("appel"),setTimeout(()=>Ur?.classList.remove("appel"),2600)):(rn=-1,Ho(c),ic(3));return}if(s==="sens"){if(u){let f=Ur.getBoundingClientRect();_p(f.left+74,f.top-26,qt.lumSol[0]-Ge[0],-(qt.lumSol[1]-Ge[1]))}else{qt.objets.length>1&&Ho(c);let f=ae.mul(t.poses[c].q,ae.inv(Ie[c].q));f[3]<0&&(f=f.map(g=>-g));let p=dt.ecran(c),m=Math.hypot(f[0],f[1]);_p(p[0],p[1],m>.04?f[1]:1,m>.04?f[0]:0)}return}Wn.append(Le("lampe guider",Tn==="fr"?"Me guider":"Guide me",async()=>{Ds(),!Qe&&(Qe=!0,ko=!0,Go(),await Au({poses:nr(qt,Ie,!0).poses,L:qt.lumSol},2600),n===Ye&&wp())},null,1))}async function wp(){let n=Ye,t=yu(qt.id),e=nr(qt,Ie,!0);Qe=!0,Dn=null,Xn.clear(),Te=null,Ls=!1,Ds(),Wn.classList.add("efface"),Y_([18,60,34]);let i=Br(),s={...dt.vue},o=Gt.mode==="zen",l=!Gt.faits[t.id],c=oc(Di()),u=[1,2].map(Uo),f=Gt.faits[t.id];if(Gt.faits[t.id]={t:f?Math.min(f.t||1e9,Math.round(Or)):o?0:Math.round(Or),guide:f?f.guide&&ko:ko,date:f?.date||Date.now(),mode:Gt.mode},Gt.enCours=null,Gt.stats.temps+=Math.round(Or),ii(),await He(620,g=>{Ie.forEach((v,M)=>v.q=ae.slerp(i.poses[M].q,e.poses[M].q,g)),Ge=i.L.map((v,M)=>v+(qt.lumSol[M]-v)*g),dt.vue={zoom:s.zoom+(1-s.zoom)*g,dx:s.dx*(1-g),dy:s.dy*(1-g)},dt.majCam(),sr(),dt.socles.forEach(v=>v.u.p.value=Math.max(v.u.p.value,g))}),n!==Ye)return;cu(1),lu();let p=dt.sculptures.map(g=>g.mat.userData.u.uOr);if(await He(900,g=>{dt.chaleur=g,dt.uP.uContour.value=g,p.forEach(v=>v.value=Math.sin(g*Math.PI)*.9),xn=1}),n!==Ye||(await lc(Be().calme?100:500),n!==Ye))return;let m=[oc(Di())>c?`${It("nouveau")} : ${It("titres")[oc(Di())]}`:null,[1,2].some((g,v)=>Uo(g)&&!u[v])?`${It("salle")} : ${Ao[[1,2].find((g,v)=>Uo(g)&&!u[v])][Tn]}`:null].filter(Boolean);Be().calme||(Ru(t.id,e.miroir),await lc(1900)),n===Ye&&Q_(t,m,l)}async function Ru(n,t){let e=Ye,i=Qh(n);dt.vivante(i,t),await He(i.duree*1e3,s=>{dt.vivre(s*i.duree),dt.uP.uContour.value=1-Math.min(1,s*1.6)},s=>s),e===Ye&&(dt.finVivante(),dt.densite=0,await He(900,s=>{dt.densite=s,dt.refaire=!0,xn=1}))}var Ap=n=>n<60?`${Math.max(1,n)} s`:`${Math.floor(n/60)} min ${String(n%60).padStart(2,"0")}`;function Q_(n,t,e){let i=$e.indexOf(n),s=$e[i+1]&&!Gt.faits[$e[i+1].id]&&bu(i+1)?i+1:Tu(),o=Gt.faits[n.id];s!=null&&Su($e[s]),gi("fin",xt("section",{cl:"fin"},t.map(l=>xt("p",{cl:"or"},l)),xt("h2",{},Rs(n)),xt("p",{},s==null?It("fin"):Gt.mode==="zen"?"":ko?It("guide"):It("trouve",{t:Ap(Math.round(Or))})),s!=null?Le("lampe",It("suivant"),()=>hc(s),null,1):Le("lampe",It("grande"),()=>_u(n.id),null,1),xt("div",{cl:"deux"},Le("lien",It("revoir"),()=>{dt.finVivante(),Ru(n.id,nr(qt,Ie,!0).miroir)},null,1),e&&s!=null&&Le("lien",It("voir"),()=>_u(n.id),null,1),Le("lien",It("accueil"),Oi,null,1))))}function Cp(){Qe||(mi(),Ni.replaceChildren(xt("div",{cl:"boite"},xt("h2",{},It("pause")),Le("lampe",It("reprendre"),()=>Ni.replaceChildren(),null,1),Le("lien",It("liste"),Pp,null,1),Le("lien",It("reglages"),Lu,null,1),Le("lien",It("accueil"),Oi,null,1))))}var Ns=(n,t,e)=>xt("div",{cl:"tete"},xt("button",{cl:"rond","aria-label":It("retour"),"data-retour":1,onclick:()=>{ir(),e()}},Sp("retour")),xt("h1",{},n),t&&xt("span",{},t)),Os=()=>{mi(),Ye++,Qe=!0,pi=[]};function Pp(){Os();let n=Gt.enCours?.id||$e[Tu()]?.id;gi("liste",xt("section",{cl:"vue"},Ns(It("oeuvres"),`${Di()} / 30`,Oi),xt("div",{cl:"defile"},Ao.map((t,e)=>{let i=Uo(e),s=e?6-mu(e-1):0;return xt("section",{cl:`salle s-${t.id} ${i?"":"clos"}`},xt("h2",{},t[Tn],xt("small",{},i?`${mu(e)} / 10`:s===1?It("ferme1"):It("ferme",{n:s}))),xt("div",{cl:"murs"},$e.map((o,l)=>{if(o.u!==e)return null;let c=Gt.faits[o.id],u=bu(l);return xt("button",{cl:`oeuvre ${c?"":"non"} ${u?"":"ferme"} ${o.id===n?"ici":""}`,disabled:!u,"aria-label":c?Rs(o):String(l+1),onclick:()=>{Dr(),ir(),hc(l,!0)},html:c?sc(o.id):`<b>${l+1}</b><i title="${Jh[Tn][o.d]}">${"<u></u>".repeat(o.d)}</i>`})})))}))))}function vu(){Os();let n=Di();gi("musee",xt("section",{cl:"vue"},Ns(It("musee"),`${n} / 30`,Oi),xt("div",{cl:"defile"},xt("div",{cl:"rang"},xt("div",{},xt("h2",{},It("titres")[oc(n)]))),!n&&xt("p",{cl:"vide"},It("vide")),Gt.favoris.length?xp(It("favori"),Gt.favoris.map(yu).filter(t=>t&&Gt.faits[t.id])):null,Ao.map((t,e)=>{let i=$e.filter(s=>s.u===e&&Gt.faits[s.id]);return i.length?xp(t[Tn],i):null}))))}var xp=(n,t)=>xt("section",{cl:"salle"},xt("h2",{},n),xt("div",{cl:"murs"},t.map(e=>xt("button",{cl:"carte s-"+Mu(e),onclick:()=>{ir(),tx(e)}},xt("div",{cl:"oeuvre",html:sc(e.id)+(Gt.favoris.includes(e.id)?"<em>\u2665</em>":"")}),xt("span",{},Rs(e))))));async function tx(n){let t=++Ye;pi=[];let e=Gt.faits[n.id],i=_o[n.mats[0][0]][Tn],s=Le("",It("favori"),()=>{let l=Gt.favoris.indexOf(n.id);l<0?Gt.favoris.push(n.id):Gt.favoris.splice(l,1),ii(),s.setAttribute("aria-pressed",l<0)},"coeur",1);s.setAttribute("aria-pressed",Gt.favoris.includes(n.id));let o=l=>{Fr=0,Dn=null;let c=Br();return He(l,u=>{Ie.forEach((f,p)=>f.q=ae.slerp(c.poses[p].q,ae.id,u)),sr()})};gi("oeuvre",xt("section",{cl:"vue expo"},Ns(Rs(n),"",()=>{Os(),vu()}),xt("div",{cl:"outils"},xt("p",{cl:"dit",style:"width:100%"},[i,Jh[Tn][n.d],e?.guide?null:e?.t?It("trouve",{t:Ap(e.t)}):null].filter(Boolean).join(" \xB7 ")),Le("",It("ombre"),()=>{dt.finVivante(),o(700).then(()=>ic(4))},"parfait",1),Le("",It("animer"),async()=>{dt.finVivante(),await o(500),t===Ye&&Ru(n.id)},"animer",1),s,Le("",It("image"),()=>yp(n,!1),"image",1),Le("",It("partager"),()=>yp(n,!0),"partager",1)))),await Eu(n,t)&&(rr=!0,Ie=qt.objets.map(l=>({q:ae.id,pos:l.pos})),Ge=[...qt.lumSol],Vo(),sr(),Lo(n.u),await He(800,l=>dt.eclat=l))}function yp(n,t){dt.photo(1080,1920,(i,s,o)=>{i.textAlign="center",i.fillStyle="#f8e6c6",i.shadowColor="#000a",i.shadowBlur=18,i.font="96px Forum";try{i.letterSpacing="14px"}catch{}i.fillText("SHADOW",s/2+7,o-150);try{i.letterSpacing="0px"}catch{}i.font="42px Forum",i.fillText(It("slogan"),s/2,o-86)}).toBlob(async i=>{let s=`shadow-${n.id}.png`,o=new File([i],s,{type:"image/png"});if(t&&navigator.canShare?.({files:[o]}))try{await navigator.share({files:[o],title:"SHADOW",text:Rs(n)});return}catch(c){if(c.name==="AbortError")return}let l=URL.createObjectURL(i);Ni.replaceChildren(xt("div",{cl:"boite",onclick:c=>{c.target.tagName!=="A"&&(Ni.replaceChildren(),setTimeout(()=>URL.revokeObjectURL(l),4e3))}},xt("img",{src:l,alt:Rs(n),style:"max-height:70vh;max-width:86vw;border-radius:4px;-webkit-user-select:auto;user-select:auto"}),!window.claude&&xt("a",{href:l,download:s,cl:"lampe",style:"margin-top:14px"},It("image"))))},"image/png")}var Me=null;function _u(n){Os();let t=xt("canvas");gi("paysage",xt("section",{cl:"vue paysage"},Ns(It("grande"),`${Di()} / 30`,Oi),t,!Di()&&xt("p",{},It("videG"))));let[e,i]=fp(n||Gt.dernier);Me={k:t,x:0,max:0,vx:0,neuf:n?{id:n,k:0}:null};let s=()=>{let c=t.getBoundingClientRect(),u=Math.min(devicePixelRatio||1,1.75);t.width=c.width*u,t.height=c.height*u,Me.vis=c.width/c.height*Ri,Me.e=Ri/c.height,Me.max=Math.max(0,rc-Me.vis)};Me.dim=s,s();let o=Math.max(0,Math.min(Me.max,(e-Me.vis/2)/(.55+i*1.12)));Me.x=Math.max(0,Math.min(Me.max,n?o-240:o)),He(1800,c=>{n&&(Me.x=Math.max(0,Math.min(Me.max,o-240*(1-c))),Me.neuf.k=c)});let l=null;t.onpointerdown=c=>{l=c.clientX,pi=[],Me.neuf&&(Me.neuf.k=1),t.setPointerCapture(c.pointerId),Me.vx=0},t.onpointermove=c=>{if(l==null)return;let u=(l-c.clientX)*Me.e;Me.x=Math.max(0,Math.min(Me.max,Me.x+u)),Me.vx=u,l=c.clientX},t.onpointerup=t.onpointercancel=()=>l=null}function ac(){document.documentElement.style.setProperty("--z",Be().texte),document.body.classList.toggle("net",!!Be().contraste),ou(Be()),ii()}function Lu(){Os();let n=i=>{let s=xt("button",{cl:"inter",role:"switch","aria-label":It(i),"aria-checked":!!Be()[i],onclick:()=>{Be()[i]=!Be()[i],s.setAttribute("aria-checked",Be()[i]),ir(),ac()}});return xt("div",{},It(i),s)},t=(i,s,o,l)=>xt("label",{},It(i),xt("input",{type:"range",min:s,max:o,step:l,value:Be()[i],oninput:c=>{Be()[i]=+c.target.value,ac()},onchange:()=>{Dr(),ir()}})),e=(i,s,o)=>{let l=xt("div",{cl:"choix"},s.map(([c,u])=>xt("button",{"aria-pressed":Be()[i]===c,onclick:f=>{Be()[i]=c,[...l.children].forEach(p=>p.setAttribute("aria-pressed",p===f.currentTarget)),ir(),ac(),o?.(c)}},u)));return xt("div",{},It(i),l)};gi("reglages",xt("section",{cl:"vue"},Ns(It("reglages"),"",Oi),xt("div",{cl:"defile"},xt("div",{cl:"regl"},t("musique",0,1,.05),t("effets",0,1,.05),t("ambiance",0,1,.05),n("vibre"),t("sens",.5,1.8,.1),n("precis"),n("assist"),n("anneau"),n("calme"),n("contraste"),e("texte",[[1,"A"],[1.15,"A+"],[1.3,"A++"]]),e("profil",["auto",...Object.keys(Jl)].map(i=>[i,It(i)]),i=>{dt.reglerProfil(i==="auto"?Is:i)}),n("intro"),e("langue",[["fr","Fran\xE7ais"],["en","English"]],i=>{hu(i),dt.titre("SHADOW",It("slogan")),Lu()}),xt("button",{cl:"efface-tout",onclick:()=>Ni.replaceChildren(xt("div",{cl:"boite"},xt("h2",{},It("sur")),Le("lampe",It("non"),()=>Ni.replaceChildren(),null,1),Le("lien efface-tout",It("oui"),()=>{ap(),Oi()},null,1)))},It("effacer"))))))}async function ex(){Os();let n=[];try{n=await(await fetch("../jeux/liste.json",{cache:"no-store"})).json()}catch{}gi("autres",xt("section",{cl:"vue"},Ns(It("autres"),"",Oi),xt("div",{cl:"defile"},n.length?xt("div",{cl:"jeux"},n.filter(t=>t.id!=="shadow").reverse().map(t=>xt("a",{href:`../${t.id}/`},xt("img",{src:`../jeux/${t.id}.jpg`,alt:"",loading:"lazy"}),xt("b",{},t.nom),t.mot))):xt("p",{cl:"vide"},xt("a",{href:"https://mrtataf.github.io/jeux/"},It("source"))))))}var Fo=0,Is="standard",As=[];var Mp=0,nx=()=>["accueil","jeu","fin","oeuvre"].includes(ke);function Ip(n){if(requestAnimationFrame(Ip),document.hidden)return;let t=Math.min(64,n-Fo);if(ke==="paysage"&&Me){Fo=n,pu(t),!Te&&Me.vx&&(Me.x=Math.max(0,Math.min(Me.max,Me.x+Me.vx)),Me.vx*=.94,Math.abs(Me.vx)<.1&&(Me.vx=0)),n-Mp>30&&(Mp=n,up(Me.k,Gt.faits,Me.x,n/1e3,Me.neuf));return}if(!nx()){Fo=n,pi.length&&pu(t);return}if(!xn&&!pi.length&&!Dn&&!Fr&&!Xn.size&&t<31)return;if(Fo=n,xn=0,pu(t),Fr&&!Xn.size&&!Dn&&Ie.forEach((i,s)=>{i.q=ae.norme(ae.mul(ae.axe(.12,1,0,Fr*t/1e3),i.q)),dt.poser(s,i.q)}),Dn){let i=Dn;Cu(i.i,i.x*t,i.y*t);let s=Math.exp(-t/190);i.x*=s,i.y*=s,Math.hypot(i.x,i.y)<.015&&(Dn=null,ri=!0,mi())}if(ke==="jeu"&&!Qe&&!Ni.firstChild){if(Or+=t/1e3,ri&&n-dp>66){dp=n,ri=!1;let i=Jd(qt,Ie,Ge,Be().assist);Cs=i.prox,i.ok?Es||=n:Es=0,cu(Cs)}Es&&(!Ls&&!Dn||n-Es>420)?(Es=0,wp()):Es&&(ri=!0)}if(ke!=="fin"||!Qe)for(let i of dt.socles){let s=i.u.p,o=ke==="jeu"&&Be().anneau?Cs<.28?0:(Cs-.28)/.72:0;(!Qe||ke!=="jeu")&&(s.value+=(o-s.value)*(1-Math.exp(-t/160))),i.u.t.value=n/1e3}let e=performance.now();dt.rendre(n/1e3),Be().profil==="auto"&&As.length<90&&t<60&&ke==="jeu"&&Xn.size&&(As.push(t),As.length===90&&(As.sort((s,o)=>s-o),As[45]>27&&Is!=="eco"&&(Is="eco",dt.reglerProfil("eco"),As=[])))}function pu(n){let t=pi;for(let e of t){if(e.j!==Ye){e.fin=1,e.ok(!1);continue}e.t+=n;let i=Math.min(1,e.t/e.d);e.f(i),i>=1&&(e.fin=1,e.ok(!0))}pi=pi.filter(e=>!e.fin)}(async()=>{hu(Be().langue),Be().langue=Tn,ac(),await Promise.all(["190px Forum","17px Texte","700 17px Texte"].map(n=>document.fonts.load(n).catch(()=>{}))),(navigator.hardwareConcurrency||4)<=4&&Math.min(screen.width,screen.height)<500&&(navigator.deviceMemory||4)<=3?Is="eco":Math.min(screen.width,screen.height)>700&&(Is="haute");try{dt=new $l(Li,Be().profil==="auto"?Is:Be().profil)}catch{Wn.replaceChildren(xt("p",{cl:"vide"},Tn==="fr"?"Ce navigateur ne peut pas afficher la 3D (WebGL 2 n\xE9cessaire).":"This browser cannot display 3D (WebGL 2 needed)."));return}dt.eclat=0,dt.titre("SHADOW",It("slogan")),dt.opTitre(0),Vo(),addEventListener("resize",()=>{Vo(),Me?.dim&&ke==="paysage"&&Me.dim()}),Li.addEventListener("webglcontextlost",n=>{n.preventDefault(),mi()}),Li.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{rp(document.hidden),document.hidden?(mi(),ii()):xn=1}),addEventListener("pagehide",()=>{mi(),ii()}),window.__shadow={etat:()=>({vue:ke,id:qt?.id,prox:Cs,resolu:Qe,poses:Ie,L:Ge,sel:rn,nInd:zo,eclat:dt.eclat,profil:dt.profil}),jouer:hc,NIVEAUX:$e,solution:()=>nr(qt,Ie),lumSol:()=>qt.lumSol,ecran:n=>dt.ecran(n),S:Gt,sc:dt},requestAnimationFrame(n=>{Fo=n,Ip(n)}),Oi()})();if("serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!window.claude){let n=navigator.serviceWorker.controller;navigator.serviceWorker.register("sw.js").then(t=>document.addEventListener("visibilitychange",()=>{document.hidden||t.update().catch(()=>{})})).catch(()=>{}),navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&(bp=1,ke==="accueil"&&!Oo&&location.reload())})}})();
