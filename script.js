const IMG={
  start:'img/start.png', // 메인 화면 사진
  '하치와레':['img/하치사진.png','img/하치설명.png'],
  '치이카와':['img/치이사진_1.png','img/치이설명.png'],
  '우사기':['img/우사기사진.png','img/우사기설명.png'],
  '모몽가':['img/몽가사진.png','img/몽가설명.png'],
  '시사':['img/시사사진.png','img/시사설명.png'],
  '랏코':['img/랏코사진.png','img/랏코설명.png'],
  '쿠리만쥬':['img/쿠리사진.png','img/쿠리설명.png'],
  '카니':['img/카니사진.png','img/카니설명.png'],
  '갑옷아저씨들':['img/갑옷사진.png','img/갑옷설명.png'],
  '세이렌':['img/세이렌사진.png','img/세이렌설명.png'],
  '한잎이':['img/한잎사진.png','img/한잎설명.png'],
  '풍뎅이':['img/풍뎅사진.png','img/풍뎅설명.png'],
  '검은별':['img/검은별사진.png','img/검은별설명.png'],
  '별세개':['img/별사진.png','img/별세개설명.png'],
  '고블린':['img/고블린사진.png','img/고블린설명.png'],
  '시마지로':['img/시마사진.png','img/시마설명.png'],
};
const Q=[
["봉사활동에 참여하게 되었다면, 가장 큰 이유는 무엇이었을까?","누군가에게 도움이 되는 일을 하고 싶어서","생기부나, 이력서에 넣을 만한 문구를 넣기 위한 경험을 쌓고 싶어서"],
["봉사활동을 마친 뒤 가장 뿌듯할 것 같은 순간은?","내가 도움을 준 사람이 기뻐하는 모습을 볼 때","처음에 세운 계획이나 목표를 성공적으로 달성했을 때"],
["봉사활동이 생각보다 힘들고 지루하다면?","누군가에게 도움이 된다는 생각으로 계속 참여한다.","이왕 시작한 김에 끝까지 해 본다는 마음으로 참여한다."],
["봉사활동을 선택할 때 가장 중요하게 생각하는 것은?","사회와 봉사대상에게 긍정적인 영향을 줄 수 있는 활동인지","나에게 새로운 경험과 성취감을 줄 수 있는 활동인지"],
["봉사활동을 함께할 사람을 선택할 수 있다면?","참여하는 분야에 관심이 있는 사람들이라면 처음 보는 사람들이라도 괜찮다.","전문성이나 숙련도는 다소 떨어져도 친한 친구와 함께 하고 싶다."],
["봉사활동 중, 도움이 필요한 사람을 둘 발견했다. 누굴 먼저 도울까?","무거운 물건을 무리하게 들고 있는 아직 어색한 사이의 자원봉사자","무슨 일인지는 모르겠지만 잠시 와 보라는 자원봉사자 친구"],
["단체 봉사활동에서 가장 중요하다고 생각하는 것은?","모두가 소외되지 않고 함께 참여하는 것","서로 믿고 의지할 수 있는 팀워크를 형성하는 것"],
["봉사활동을 하다가 다른 팀에서 도움이 필요하다는 요청을 받았다면?","우리 팀은 인원도 많고 널널해 보이니 옆 친구에게 말하고 일단 도와주러 간다.","우리 팀도 바쁘니 다른 팀에게 부탁하라고 한다."],
["봉사활동을 시작하기 전 나는?","활동 순서나 필요한 준비물을 미리 정리해 두는 편이다.","봉사는 자고로 실천이 중요한 법. 일단 몸부터 가고 본다."],
["봉사활동 중 예상하지 못한 문제가 발생했다면?","이럴 때를 대비해서 2718가지 시나리오를 대비해 뒀지. 내가 곧 해결책이다","하하 나의 신들린 애드립으로 해결해주겠어!"],
["봉사활동에서 내가 맡고 싶은 역할은?","활동을 체계적으로 준비하고 진행 상황을 관리하는 역할","정해진 틀에 얽매이지 않고 필요한 일을 찾아 움직이는 역할"],
["둘 중 더 끌리는 봉사활동은?","8시까지 편한 복장과 개인 운동화를 지참하여 지정된 구역을 청소하는 하천 정화 활동. (2026. 12. 27까지 희망자에 한하여 소수정예로 활동함)","내일 아침 8시 하천 정화 활동 관심 있는 지역 주민들 모여서 같이 친목 도모해요~^^ #8090 #아줌마들추억쌓기 #MZ도환영"],
["둘 중 하나의 봉사활동에 참여한다면?","아이들에게 공부를 알려주거나 어르신의 말벗이 되어 드리는 활동.","공원 환경정화나 시설 정비처럼 직접 몸을 움직이는 활동"],
["봉사활동을 하면서 더 자신 있는 일은?","사람들의 이야기를 들어주고 필요한 도움을 살피는 일","주어진 일을 빠르게 파악하고 직접 해결하는 일"],
["봉사활동에서 더 즐길 것 같은 순간은?","힘든 봉사활동 중 친구와 장난치며 수다떠는 순간","힘을 합쳐 눈에 보이는 결과물을 완성한 순간"],
["봉사활동을 새롭게 기획한다면 어떤 활동을 선택하고 싶은가?","아동, 노인, 취약계층을 위한 돌봄 및 교육 프로그램","지역 환경 개선이나 물품 나눔 등 실천 프로그램"]];
// 키: 봉사동기·관계범위·활동방식·활동선호 (A/B)
const R={BAAA:["하치와레","🐱","계획도 척척, 분위기도 척척 에이스!"],AABA:["치이카와","🐹","울면서도 끝까지 돕는 마음 따뜻한 영웅"],BABB:["우사기","🐰","일단 가고 보는 에너지 폭발 실천파!"],BBBB:["모몽가","🐿️","목표를 향해 자유롭게 날아가는 도전가"],BAAB:["시사","🦁","든든하게 틀을 잡아주는 수호자"],AABB:["랏코","🦦","느긋하게 모두를 품어주는 자유로운 영혼"],BBAB:["쿠리만쥬","🌰","친구와 함께라면 뭐든 해내는 계획파"],ABBA:["카니","🦀","가까운 사람을 살뜰히 챙기는 마음 부자"],AAAB:["갑옷아저씨들","🛡️","묵묵히 모두를 위해 앞장서는 믿음직한 팀"],BBAA:["세이렌","🧜","차분히 준비해서 사람들을 챙기는 에이스"],ABAA:["한잎이","🍃","조용히 곁을 지키는 따뜻한 마음 지킴이"],ABBB:["풍뎅이","🪲","내 사람들과 몸으로 뛰며 보람을 찾는 일꾼"],BABA:["검은별","🌟","모두를 위해 즉흥적으로 반짝이는 해결사"],BBBA:["별세개","⭐","성취와 의리로 똘똘 뭉친 자유로운 별"],ABAB:["고블린","👺","친한 친구와 계획적으로 실천하는 장난꾸러기"],AAAA:["시마지로","🌼","처음부터 끝까지 한결같은 마음 천사"]};
const app=document.getElementById('app');
const logo='<div class="logo" onclick="home()" role="button" aria-label="처음으로"><svg viewBox="0 0 320 130"><defs><g id="lg" font-family="Jua,sans-serif" font-size="104" text-rendering="geometricPrecision"><text x="46" y="100" text-anchor="middle" transform="rotate(-5 46 70)">프</text><text x="122" y="100" text-anchor="middle" transform="rotate(4 122 70)">봉</text><text x="198" y="100" text-anchor="middle" transform="rotate(-4 198 70)">작</text><text x="274" y="100" text-anchor="middle" transform="rotate(5 274 70)">귀</text></g></defs><use href="#lg" fill="#fff" stroke="#7a4f4f" stroke-width="9" stroke-linejoin="round"/><use href="#lg" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div>';
const im=k=>[].concat(IMG[k]||[]);
const ph=(k,c='')=>{const u=im(k)[0];return u?`<img class="rimg ${c}" src="${u}" alt="" onerror="this.outerHTML='<div class=photo></div>'">`:`<div class="photo ${c}"></div>`};
let mine='';
let order=[],sel=[],n=0,lock=false;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pic=(k,e)=>IMG[k]?'<img src="'+IMG[k]+'" alt="">':e;
function home(){order=[];lock=false;
  app.innerHTML=logo+'<div class="card">'+ph('start','start')+'<h1>나는 어떤 봉사자일까?</h1><p>16가지 질문으로 알아보는<br>나와 닮은 먼작귀 봉사 캐릭터 🌸</p><p class="go"><button class="btn" onclick="begin()">시작하기</button></p></div>';
}
function begin(){
  order=shuf([...Array(16).keys()]);
  sel=[];n=0;ask();
}
function ask(){
  if(n>=16)return end();
  const q=Q[order[n]];
  app.innerHTML=logo+'<div class="bar"><i style="width:'+(n/16*100)+'%"></i></div><div class="card"><p class="no">'+(n+1)+' / 16</p><h2>Q'+(n+1)+'. '+q[0]+'</h2>'+[1,2].map((k,i)=>'<button class="opt" onclick="pick('+i+',this)"><b>'+'AB'[i]+'</b><span>'+q[k]+'</span></button>').join('')+'</div>';
  window.scrollTo(0,0);
}
function pick(i,el){
  if(lock)return;lock=true;el.classList.add('on');
  sel[order[n]]=i;
  setTimeout(()=>{lock=false;if(!order.length)return;n++;ask()},250);
}
function end(){
  const L=[0,1,2,3].map(a=>{let c=0;for(let k=0;k<4;k++)c+=sel[a*4+k];return c>2?1:c<2?0:sel[a*4+3]});
  mine=R[L.map(x=>'AB'[x]).join('')][0];
  const sl=[0,1].map(i=>{const u=im(mine)[i];return u?`<img class="rimg" src="${u}" alt="">`:'<div class="photo"></div>'}).join('');
  app.innerHTML=logo+'<p class="tip">부스에서 결과 카드 받아가세요</p><div class="card res"><div class="car"><div class="trk" id="trk" onscroll="mark()">'+sl+'</div><button class="arr" id="arr" onclick="slide()" aria-label="다음 이미지">›</button></div><div class="dots"><i class="on"></i><i></i></div><div class="btns"><button class="btn sm" onclick="showAll()">모든 결과 보기</button><button class="btn sm" onclick="home()">다시 하기</button></div></div>';
  window.scrollTo(0,0);
}
function slide(){const t=document.getElementById('trk');t.scrollTo({left:t.scrollLeft<t.clientWidth/2?t.clientWidth:0,behavior:'smooth'})}
function mark(){const t=document.getElementById('trk');if(!t)return;const i=t.scrollLeft>t.clientWidth/2?1:0,a=document.getElementById('arr');a.textContent=i?'‹':'›';a.classList.toggle('back',!!i);document.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j==i))}
function showAll(){
  app.innerHTML=logo+'<div class="card res"><div class="grid">'+Object.values(R).map(r=>ph(r[0],r[0]===mine?'mine':'')).join('')+'</div><div class="btns"><button class="btn sm" onclick="end()">내 결과로</button><button class="btn sm" onclick="home()">처음으로</button></div></div>';
  window.scrollTo(0,0);
}
(function(){let a='',b='';for(let x=-10;x<1230;x+=40+Math.random()*30){const r=26+Math.random()*18,y=178-r*.55;a+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="#7a4f4f" stroke-width="8"/>';b+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}document.getElementById('bs').innerHTML=a+b})();
home();
