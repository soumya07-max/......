// Script controlling the animation flow
const clockEl = document.getElementById('clock');
const bubbleSoumya = document.getElementById('bubble-soumya');
const bubbleRajesh = document.getElementById('bubble-rajesh');
const ufo = document.getElementById('ufo');
const travelLabel = document.getElementById('travel-label');
const spaceScene = document.getElementById('space-scene');
const houseScene = document.getElementById('house-scene');
const letter = document.getElementById('letter');
const openBtnWrap = document.getElementById('open-btn');
const openLetterBtn = document.getElementById('open-letter-btn');
const letterModal = document.getElementById('letter-modal');
const closeLetter = document.getElementById('close-letter');

// Timeline steps
async function sleep(ms){return new Promise(res=>setTimeout(res,ms))}

async function startSequence(){
  // initial: clock counts to 12:00
  let minutes = 59;
  clockEl.textContent = '11:' + String(minutes).padStart(2,'0');
  for(let i=0;i<2;i++){
    await sleep(600); // speed up for demo
    minutes++;
    if(minutes>=60){
      clockEl.textContent = '12:00';
      break;
    } else {
      clockEl.textContent = '11:' + String(minutes).padStart(2,'0');
    }
  }
  await sleep(500);

  // show speech bubbles 'Lets go to wish him'
  bubbleSoumya.textContent = "Let's go to wish him";
  bubbleRajesh.textContent = "Let's go to wish him";
  bubbleSoumya.classList.add('show');
  bubbleRajesh.classList.add('show');

  await sleep(1200);
  bubbleSoumya.classList.remove('show');
  bubbleRajesh.classList.remove('show');

  // show UFO and animate takeoff
  ufo.classList.remove('hide');
  ufo.style.transform = 'translateX(-50%) translateY(0) scale(1)';
  await sleep(800);

  // travel through scenes (labels)
  const labels = [
    'Leaving home → Universe',
    'Milky Way Galaxy',
    'Our Solar System',
    'Earth',
    'India',
    'Odisha',
    'Angul',
    'Banarpal',
    "Aswin's Home"
  ];
  for(let l of labels){
    travelLabel.classList.remove('hide');
    travelLabel.textContent = l;
    travelLabel.style.position='absolute';
    travelLabel.style.left='50%';
    travelLabel.style.top='8%';
    travelLabel.style.transform='translateX(-50%)';
    travelLabel.style.background='rgba(255,255,255,0.9)';
    travelLabel.style.color='#000';
    travelLabel.style.padding='8px 12px';
    travelLabel.style.borderRadius='8px';
    await sleep(900);
    travelLabel.classList.add('hide');
    await sleep(300);
  }

  // show space scene quickly for effect
  spaceScene.classList.remove('hide');
  await sleep(800);
  spaceScene.classList.add('hide');

  // show house scene
  houseScene.classList.remove('hide');
  // move ufo near window
  ufo.style.top = '45%';
  ufo.style.left = '65%';
  ufo.style.transform = 'translate(-50%,-50%) scale(0.8)';
  await sleep(900);

  // show Soumya go on top of UFO and throw letter (visual: show letter)
  letter.classList.remove('hide');
  letter.classList.add('show');
  // UFO disappears (simulate)
  await sleep(800);
  ufo.style.opacity = '0';
  await sleep(400);
  ufo.classList.add('hide');

  // Aswin wakes up
  const aswin = document.getElementById('aswin');
  aswin.textContent = '😴';
  await sleep(700);
  aswin.textContent = '😳';

  // show "Open the letter" button
  openBtnWrap.classList.remove('hide');

}

// open letter button action
openLetterBtn.addEventListener('click', ()=>{
  letterModal.classList.remove('hide');
  openBtnWrap.classList.add('hide');
  letter.classList.remove('show');
  // show confetti & lanterns & fireworks - simple CSS generation
  startEffects();
});

// close letter
closeLetter.addEventListener('click', ()=>{
  letterModal.classList.add('hide');
  stopEffects();
});

// generate confetti
function startEffects(){
  const confettiEl = document.querySelector('.confetti');
  confettiEl.innerHTML = '';
  for(let i=0;i<80;i++){
    const c = document.createElement('div');
    c.className='c';
    c.style.position='absolute';
    c.style.left = Math.random()*100 + '%';
    c.style.top = '-10%';
    c.style.width = Math.random()*10+6+'px';
    c.style.height = Math.random()*8+6+'px';
    c.style.opacity = 0.9;
    c.style.transform = 'rotate('+ (Math.random()*360)+'deg)';
    c.style.background = `hsl(${Math.random()*360},80%,60%)`;
    c.style.animation = 'fall '+(3+Math.random()*3)+'s linear forwards';
    confettiEl.appendChild(c);
  }

  const lanternsEl = document.querySelector('.lanterns');
  lanternsEl.innerHTML='';
  for(let i=0;i<6;i++){
    const l=document.createElement('div');
    l.className='lantern';
    l.style.position='absolute';
    l.style.left = 10 + i*14 + '%';
    l.style.bottom = '-20%';
    l.style.width='18px';
    l.style.height='28px';
    l.style.borderRadius='8px';
    l.style.background = 'rgba(255,200,120,0.95)';
    l.style.animation = 'rise '+(5+Math.random()*3)+'s ease-in forwards';
    lanternsEl.appendChild(l);
  }

  const fireworksEl = document.querySelector('.fireworks');
  fireworksEl.innerHTML='';
  for(let i=0;i<5;i++){
    const f=document.createElement('div');
    f.className='fw';
    f.style.position='absolute';
    f.style.left = 10 + Math.random()*80 + '%';
    f.style.top = 10 + Math.random()*40 + '%';
    f.style.width='6px';
    f.style.height='6px';
    f.style.borderRadius='50%';
    f.style.background = 'white';
    f.style.boxShadow = '0 0 8px 3px hsl(' + (Math.random()*360) + ',90%,60%)';
    f.style.animation = 'fw ' + (1+Math.random()*1.5) + 's ease-out forwards';
    fireworksEl.appendChild(f);
  }
}

function stopEffects(){
  document.querySelector('.confetti').innerHTML='';
  document.querySelector('.lanterns').innerHTML='';
  document.querySelector('.fireworks').innerHTML='';
}

// CSS Animations added dynamically for confetti & lanterns & fireworks
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
@keyframes fall { to { transform: translateY(120vh) rotate(360deg); opacity: 0.9; } }
@keyframes rise { to { transform: translateY(-120vh) scale(1.1); opacity: 0.95; } }
@keyframes fw { 0% { transform: scale(0.4); opacity:1 } 80% { transform: scale(3); opacity:0.9 } 100% { opacity:0 } }
`;
document.head.appendChild(styleSheet);

// start
window.addEventListener('load', ()=>{ startSequence() });
