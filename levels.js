// Level n (1-100): types rotate; tier k (0-19) raises difficulty.
const PAIRS=[['😀','😎'],['🍎','🍅'],['🐶','🐺'],['🌕','🌖'],['🔒','🔓'],['O','Q'],['🐱','🐯'],['E','F'],['🌲','🌳'],['6','9'],['😐','😑'],['M','N'],['📕','📗'],['8','3'],['🕐','🕜'],['V','Y'],['🐝','🐞'],['P','R'],['⭐','🌟'],['1','7']];
const SEQS='2,4,6,8,10,12;40,35,30,25,20,15;3,6,12,24,48,96;729,243,81,27,9,3;1,4,9,16,25,36;1,8,27,64,125,216;1,3,6,10,15,21;2,3,5,8,13,21;2,3,5,7,11,13;2,6,12,20,30,42;5,10,8,16,14,28;1,2,6,24,120,720;3,7,15,31,63,127;2,10,4,20,6,30;0,3,8,15,24,35;1,1,2,4,7,13,24;4,9,25,49,121,169;2,5,14,41,122,365;11,13,17,25,41,73;1,11,21,1211,111221,312211'.split(';');
const LOGIC='18,4,12,5,15,3,8,5,29,21,10,5,12,3,31,75,40,20,2,204'.split(',');
function makeLevel(n){
 const type=(n-1)%5,k=Math.floor((n-1)/5),f=k%5;let s=n*7919;
 const rnd=m=>(s=(s*48271)%2147483647)%m;
 if(type===0){const pool=k%4<2?[..."1234567890"]:['🍎','🚀','🐘','⚽','🌙','🔑','🎸','🌵','🐟'];
  const seq=Array.from({length:4+Math.floor(k/3)},()=>pool[rnd(pool.length)]);
  return{type,pool,seq,reverse:k%2===1,answer:(k%2?[...seq].reverse():seq).join('')}}
 if(type===1){const q=SEQS[k].split(',');return{type,f:k,answer:q.pop(),seq:q}}
 if(type===2)return{type,r:k};
 if(type===3){const size=Math.min(8,4+Math.floor(k/4));return{type,size,pair:PAIRS[k],find:k%2===0,target:rnd(size*size)}}
 return{type,f:k,answer:LOGIC[k]}
}
if(typeof module!=='undefined')module.exports={makeLevel};
