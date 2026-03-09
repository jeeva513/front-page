// ===== GLOBAL STATE =====
let selectedTemplate = 1;
let generatedOTP = '';
const totalSteps = 4;

// Template display names
const templateNames = {
  1:  'Dark Royal',
  2:  'Forest Green',
  3:  'Fire Red',
  4:  'Deep Ocean',
  5:  'Golden Hour',
  6:  'Rose Galaxy',
  7:  'Cyan Ice',
  8:  'Amber Dusk',
  9:  'Silver Night',
  10: 'Indigo Dream'
};

// Template gradient backgrounds for downloaded file
const templateBg = {
  1:  'linear-gradient(135deg,#0d0d2b,#1a1060)',
  2:  'linear-gradient(135deg,#052e16,#064e3b)',
  3:  'linear-gradient(135deg,#2d0505,#5a0a0a)',
  4:  'linear-gradient(135deg,#0c1445,#1e3a8a)',
  5:  'linear-gradient(135deg,#1c1504,#451a03)',
  6:  'linear-gradient(135deg,#2d0a2d,#5a1060)',
  7:  'linear-gradient(135deg,#042a2b,#0e4a5a)',
  8:  'linear-gradient(135deg,#1c0a03,#3a1a06)',
  9:  'linear-gradient(135deg,#111,#2d2d2d)',
  10: 'linear-gradient(135deg,#1e1b4b,#312e81)'
};

const templateTextColor = {
  1:'#c4b5fd', 2:'#bbf7d0', 3:'#fecaca', 4:'#bfdbfe', 5:'#fef3c7',
  6:'#f5d0fe', 7:'#a5f3fc', 8:'#fed7aa', 9:'#e5e7eb', 10:'#e0e7ff'
};

const templateAccent = {
  1:'#a78bfa', 2:'#4ade80', 3:'#f87171', 4:'#60a5fa', 5:'#fbbf24',
  6:'#e879f9', 7:'#22d3ee', 8:'#fb923c', 9:'#d1d5db', 10:'#818cf8'
};

// ===== PAGE NAVIGATION =====
function goTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0, 0);
}

// ===== PROGRESS BAR =====
function updateProgress(current) {
  ['progressDots', 'progressDots2'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '';
    for (let i = 1; i <= totalSteps; i++) {
      const dot = document.createElement('div');
      dot.className = 'step-dot' +
        (i < current ? ' done' : i === current ? ' active' : '');
      el.appendChild(dot);
    }
  });
}

// ===== OTP FUNCTIONS =====
function sendOTP() {
  const phone = document.getElementById('phoneInput').value.trim();
  if (phone.length < 10) {
    alert('Please enter a valid phone number!');
    return;
  }
  generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();
  document.getElementById('displayOTP').textContent = generatedOTP;
  goTo('pg-otp');
}

function otpNext(current, nextId) {
  if (current.value && nextId) {
    document.getElementById(nextId).focus();
  }
}

function otpPrev(e, current, prevId) {
  if (e.key === 'Backspace' && !current.value && prevId) {
    document.getElementById(prevId).focus();
  }
}

function verifyOTP() {
  const entered =
    document.getElementById('o1').value +
    document.getElementById('o2').value +
    document.getElementById('o3').value +
    document.getElementById('o4').value;

  if (entered === generatedOTP) {
    updateProgress(2);
    goTo('pg-templates');
  } else {
    alert('Wrong OTP! Please enter the correct OTP.\n\nTest OTP: ' + generatedOTP);
  }
}

// ===== TEMPLATE SELECTION =====
function selectTemplate(num, el) {
  selectedTemplate = num;
  document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
}

function goToDetails() {
  updateProgress(3);
  goTo('pg-details');
}

// ===== CREATE FRIEND PAGE =====
function createPage() {
  const college  = document.getElementById('collegeName').value.trim();
  const assignNo = document.getElementById('assignmentNo').value;
  const roll     = document.getElementById('rollNo').value.trim();
  const dept     = document.getElementById('department').value.trim();
  const yr       = document.getElementById('year').value;
  const subj     = document.getElementById('subject').value.trim();
  const topic    = document.getElementById('topic').value.trim();
  const date     = document.getElementById('submissionDate').value;

  if (!college || !assignNo || !roll || !dept || !yr || !subj || !topic || !date) {
    alert('Please fill all fields!');
    return;
  }

  const formattedDate = new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  const t = selectedTemplate;

  const html = `
    <div class="friend-page-wrapper">
      <div class="fp-template fp-t${t}">
        <div class="fp-assignment-no">No.${assignNo}</div>
        <div class="fp-header">
          <div class="fp-tag">📚 Academic Assignment</div>
          <div class="fp-college">${college}</div>
        </div>
        <div class="fp-divider"></div>
        <div class="fp-badges">
          <span class="fp-badge">📅 ${yr}</span>
          <span class="fp-badge">🎓 ${dept}</span>
          <span class="fp-badge">📋 Assignment ${assignNo}</span>
        </div>
        <div class="fp-grid">
          <div class="fp-field">
            <div class="fp-label">Roll Number</div>
            <div class="fp-value">${roll}</div>
          </div>
          <div class="fp-field">
            <div class="fp-label">Submission Date</div>
            <div class="fp-value">${formattedDate}</div>
          </div>
          <div class="fp-field full">
            <div class="fp-label">Subject</div>
            <div class="fp-value">${subj}</div>
          </div>
          <div class="fp-field full">
            <div class="fp-label">Topic</div>
            <div class="fp-value">${topic}</div>
          </div>
        </div>
        <div class="fp-divider"></div>
        <div class="fp-footer">FRIEND PAGE • ${templateNames[t]} • Generated with ❤️</div>
      </div>
    </div>`;

  updateProgress(4);
  document.getElementById('friendPageOutput').innerHTML = html;
  goTo('pg-result');
}

// ===== DOWNLOAD PAGE =====
function downloadPage() {
  const college  = document.getElementById('collegeName').value;
  const roll     = document.getElementById('rollNo').value;
  const assignNo = document.getElementById('assignmentNo').value;
  const dept     = document.getElementById('department').value;
  const yr       = document.getElementById('year').value;
  const subj     = document.getElementById('subject').value;
  const topic    = document.getElementById('topic').value;
  const date     = document.getElementById('submissionDate').value;

  const formattedDate = new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  const t = selectedTemplate;

  const downloadHTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>${college} - Friend Page</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Dancing+Script:wght@700&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet">
<style>
  body {
    margin: 0; padding: 40px;
    background: #111;
    display: flex; justify-content: center; align-items: center;
    min-height: 100vh;
    font-family: 'Poppins', sans-serif;
  }
  .fp-template {
    border-radius: 20px; padding: 50px;
    max-width: 700px; width: 100%;
    position: relative;
    box-shadow: 0 30px 80px rgba(0,0,0,0.6);
    background: ${templateBg[t]};
    color: ${templateTextColor[t]};
  }
  .fp-college {
    font-family: 'Rajdhani', sans-serif;
    font-size: 2.5rem; font-weight: 700;
    text-align: center;
    color: ${templateAccent[t]};
    text-shadow: 0 0 40px ${templateAccent[t]};
    margin-bottom: 8px;
  }
  .fp-tag { text-align: center; font-size: 0.7rem; letter-spacing: 3px; text-transform: uppercase; opacity: 0.6; }
  .fp-divider { height: 1px; background: linear-gradient(90deg,transparent,currentColor,transparent); opacity: 0.2; margin: 20px 0; }
  .fp-badges { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
  .fp-badge { padding: 5px 14px; border-radius: 30px; font-size: 0.78rem; font-weight: 600; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); }
  .fp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .fp-field.full { grid-column: 1/-1; }
  .fp-label { font-size: 0.7rem; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 4px; opacity: 0.5; font-weight: 600; }
  .fp-value { font-size: 1rem; font-weight: 500; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.15); }
  .fp-footer { text-align: center; font-size: 0.7rem; opacity: 0.3; margin-top: 20px; letter-spacing: 2px; }
  .fp-assignment-no { font-family: 'Dancing Script',cursive; font-size: 2.5rem; position: absolute; top: 20px; right: 30px; opacity: 0.5; }
</style>
</head>
<body>
<div class="fp-template">
  <div class="fp-assignment-no">No.${assignNo}</div>
  <div class="fp-tag">📚 Academic Assignment</div>
  <div class="fp-college">${college}</div>
  <div class="fp-divider"></div>
  <div class="fp-badges">
    <span class="fp-badge">📅 ${yr}</span>
    <span class="fp-badge">🎓 ${dept}</span>
    <span class="fp-badge">📋 Assignment ${assignNo}</span>
  </div>
  <div class="fp-grid">
    <div class="fp-field"><div class="fp-label">Roll Number</div><div class="fp-value">${roll}</div></div>
    <div class="fp-field"><div class="fp-label">Submission Date</div><div class="fp-value">${formattedDate}</div></div>
    <div class="fp-field full"><div class="fp-label">Subject</div><div class="fp-value">${subj}</div></div>
    <div class="fp-field full"><div class="fp-label">Topic</div><div class="fp-value">${topic}</div></div>
  </div>
  <div class="fp-divider"></div>
  <div class="fp-footer">FRIEND PAGE • ${templateNames[t]} • Generated with ❤️</div>
</div>
</body></html>`;

  const blob = new Blob([downloadHTML], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${college.replace(/\s+/g, '_')}_Assignment${assignNo}_FriendPage.html`;
  a.click();
}

// ===== START OVER =====
function startOver() {
  ['o1','o2','o3','o4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('phoneInput').value   = '';
  document.getElementById('collegeName').value  = '';
  document.getElementById('rollNo').value       = '';
  document.getElementById('submissionDate').value = '';
  document.getElementById('subject').value      = '';
  document.getElementById('topic').value        = '';
  document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
  selectedTemplate = 1;
  goTo('pg-login');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Set today's date as default
  document.getElementById('submissionDate').valueAsDate = new Date();
});