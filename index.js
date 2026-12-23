(function(){var b=document.getElementById('wd'),W=window.Ward&&Ward(b,{up:.02,yaw:-.5});if(!W)return;var S=W.S,sec=b.closest('.x'),c={w:2.1,h:2.4,d:.6,secs:[{f:'shelf'},{f:'draw'},{f:'rail'}],doors:'swing',mirror:[1]};W.build(c);
var LB=[].slice.call(document.querySelectorAll('.lb')),ca=[].slice.call(sec.querySelectorAll('.cap')),A=new S.T.Color('#d8c19a'),B=new S.T.Color('#4a4e55'),st=-1;
W.each=function(){var p=S.cl((scrollY-sec.offsetTop)/(sec.offsetHeight-innerHeight));if(S.R)p=.5;
W.ex(S.ease((p-.24)/.14)-S.ease((p-.66)/.14));W.open(S.ease((p-.08)/.12)*(p<.24?1:1)-S.ease((p-.84)/.1));W.yaw=p*.75-.05;W.shift=(S.w>S.h*1.15?.23:0)*(1-S.ease((p-.2)/.12)+S.ease((p-.7)/.12));W.front.color.copy(A).lerp(B,S.ease((p-.52)/.1));
var u=W.now().e,wide=S.w>S.h*1.15;LB.forEach(function(l){var q=u>.6&&(wide||l.dataset.m)?W.pos(l.dataset.p):null;l.classList.toggle('on',!!q);if(q)l.style.transform='translate('+q.x.toFixed(1)+'px,'+q.y.toFixed(1)+'px)'});
var i=p<.07?0:p<.27?1:p<.64?2:p<.84?3:4;if(i!==st){st=i;sec.classList.toggle('far',i>0&&i<4);ca.forEach(function(x,k){x.classList.toggle('on',k===i)})}};W.go()})();
