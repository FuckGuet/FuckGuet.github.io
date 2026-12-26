const radio=document.querySelector('#radio'), output=document.querySelector('output');
const messages=['桂电一定要有电。','今晚不改 Bug，明早就会有两个。','教务系统正在考古，请保持耐心。','早八已收容，闹钟请照常响。','提交前请确认：这次真的保存了吗？'];
radio.onclick=()=>{
  const next=messages.filter(m=>m!==output.textContent);
  output.textContent=next[Math.floor(Math.random()*next.length)];
};
for(const button of document.querySelectorAll('#filter button')) button.onclick=()=>{
  for(const b of button.parentElement.children)b.setAttribute('aria-pressed',b===button);
  for(const card of document.querySelectorAll('article'))card.hidden=button.textContent!=='全部'&&!card.dataset.os.startsWith(button.textContent);
};
const live=new Image();
live.onload=()=>document.querySelector('#stats').src=live.src;
live.src='https://raw.githubusercontent.com/FuckGuet/.github/main/assets/stats.svg';
