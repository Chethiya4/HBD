// --- CONTEXT & CONFIG ---
let audioCtx = null;

// Synthesized Cat Meow Sound Sweep
function playSynthesizedMeow() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  const time = audioCtx.currentTime;
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  // Primary pitch sweep
  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(460, time);
  osc1.frequency.exponentialRampToValueAtTime(780, time + 0.10);
  osc1.frequency.exponentialRampToValueAtTime(500, time + 0.35);

  // Nasal sweep
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(600, time);
  osc2.frequency.exponentialRampToValueAtTime(980, time + 0.10);
  osc2.frequency.exponentialRampToValueAtTime(600, time + 0.35);

  // Volume
  gainNode.gain.setValueAtTime(0, time);
  gainNode.gain.linearRampToValueAtTime(0.06, time + 0.08);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 0.38);

  osc1.connect(gainNode);
  osc2.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  osc1.start(time);
  osc2.start(time);
  osc1.stop(time + 0.4);
  osc2.stop(time + 0.4);
}

// Click Chime sound sweep (synthesized programmatically)
function playClickChime() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  const time = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(800 + Math.random() * 300, time);
  
  gain.gain.setValueAtTime(0.012, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(time);
  osc.stop(time + 0.15);
}

// --- BURST PINK HEARTS & CHERRY BLOSSOMS FROM CAT CLICK ---
const BURST_EMOJIS = ['💖', '🌸', '✨', '🤍', '💝'];

function spawnHeartBurst(x, y) {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'cursor-trail';
    heart.innerHTML = BURST_EMOJIS[Math.floor(Math.random() * BURST_EMOJIS.length)];
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = (Math.random() * 12 + 10) + 'px';
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 60 + 30;
    const destX = x + Math.cos(angle) * distance;
    const destY = y + Math.sin(angle) * distance;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
      heart.style.left = destX + 'px';
      heart.style.top = destY + 'px';
      heart.style.transform = `translate(-50%, -50%) scale(0.2)`;
      heart.style.opacity = 0;
      heart.style.transition = 'all 0.6s cubic-bezier(0.1, 0.8, 0.3, 1)';
    }, 10);
    
    setTimeout(() => heart.remove(), 600);
  }
}

// --- CUTE PINK & WHITE CURSOR TRAIL ---
const TRAIL_EMOJIS = ['💖', '✨', '🌸', '🤍'];

document.addEventListener('mousemove', (e) => {
  if (Math.random() < 0.25) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.innerHTML = TRAIL_EMOJIS[Math.floor(Math.random() * TRAIL_EMOJIS.length)];
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    trail.style.fontSize = (Math.random() * 10 + 6) + 'px';
    
    document.body.appendChild(trail);
    setTimeout(() => {
      trail.remove();
    }, 500);
  }
});

// --- BACKGROUND CLICK FLOATING MESSAGES ---
const CLICK_MESSAGES = [
  "You're purrfect! 🐾",
  "I love you! 💖",
  "Happy Birthday! 🎂",
  "Have a beautiful day! 🌸",
  "You're so cute! 🥰",
  "June 5th! 💝",
  "My favorite! ✨",
  "My sweetheart! 💞",
  "Always & Forever! 🌹"
];

document.addEventListener('click', (e) => {
  try {
    playClickChime();
  } catch (err) {}
  
  const word = document.createElement('div');
  word.className = 'floating-word';
  word.style.left = e.clientX + 'px';
  word.style.top = e.clientY + 'px';
  word.textContent = CLICK_MESSAGES[Math.floor(Math.random() * CLICK_MESSAGES.length)];
  
  document.body.appendChild(word);
  setTimeout(() => {
    word.remove();
  }, 1400);
});

// --- CAT FRAME CLICK REACTION ---
const catFrame = document.getElementById('cat-frame-click');
if (catFrame) {
  catFrame.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent background click trigger
    
    if (catFrame.classList.contains('clicked')) return;
    
    try {
      playSynthesizedMeow();
    } catch (err) {}
    
    spawnHeartBurst(e.clientX, e.clientY);
    
    // Trigger bounce scale-shake animation class
    catFrame.classList.add('clicked');
    setTimeout(() => {
      catFrame.classList.remove('clicked');
    }, 300);
  });
}
