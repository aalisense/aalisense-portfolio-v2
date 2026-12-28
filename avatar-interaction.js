(()=>{
  const stage=document.querySelector('.avatar-stage');
  const trigger=stage?.querySelector('.avatar-trigger');
  const particles=stage?.querySelector('.avatar-particles');
  if(!stage||!trigger||!particles)return;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const groups=['🦄','🤍','🪼','🫧','🛸','🐙','🍄','🪩','🦋','🌈','🪐','🍓','🧿','👾','🦕','🧚','🐝','🌸','🍋','🥨','🐡','🪽','💎','🐢','☄️','🦩','🪸','🧸'];
  let bag=[];
  const nextEmoji=()=>{
    if(!bag.length){
      bag=[...groups];
      for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}
    }
    return bag.pop();
  };
  trigger.addEventListener('click',()=>{
    const emoji=nextEmoji();
    const count=reduceMotion.matches?5:26;
    for(let i=0;i<count;i++){
      const particle=document.createElement('span');
      const angle=(i/count)*Math.PI*2+(Math.random()-.5)*.32;
      const distance=(reduceMotion.matches?60:85)+Math.random()*(reduceMotion.matches?20:150);
      particle.className='avatar-particle';
      particle.textContent=emoji;
      particle.style.setProperty('--particle-x',`${Math.cos(angle)*distance}px`);
      particle.style.setProperty('--particle-y',`${Math.sin(angle)*distance-35}px`);
      particle.style.setProperty('--particle-spin',`${(Math.random()-.5)*100}deg`);
      particle.style.setProperty('--particle-scale',`${.7+Math.random()*.8}`);
      particle.style.setProperty('--particle-size',`${20+Math.random()*16}px`);
      particle.style.setProperty('--particle-duration',`${1+Math.random()*.55}s`);
      particles.appendChild(particle);
      particle.addEventListener('animationend',()=>particle.remove(),{once:true});
    }
  });
})();
