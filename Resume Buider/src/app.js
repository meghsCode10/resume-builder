// ─────────────────────────────────────────────────────────────────────────────
// Cache DOM elements
// ─────────────────────────────────────────────────────────────────────────────
const formSection = document.querySelector('.form');
const previewSection = document.getElementById('preview');
const startBtn = document.getElementById('startBtn');
const form = document.getElementById('portfolioForm');
const themeSelect = document.getElementById('themeSelect');
const submitBtn = document.querySelector('.submit');

// Preview elements
const previewName = document.getElementById('previewName');
const previewEmail = document.getElementById('previewEmail');
const previewAbout = document.getElementById('previewAbout');
const previewSkills = document.getElementById('previewSkills');
const previewProjects = document.getElementById('previewProjects');
const previewEducation = document.getElementById('previewEducation');
const previewExperience = document.getElementById('previewExperience');
const previewCertifications = document.getElementById('previewCertifications');
const previewSocial = document.getElementById('previewSocial');

// Download container & button (from HTML)
const downloadContainer = document.querySelector('.download-container');
const downloadBtn = document.querySelector('.download-pdf-btn');

// Track if PDF handler is attached
let pdfHandlerAttached = false;

// ─────────────────────────────────────────────────────────────────────────────
// 1) Hero → Form Transition
// ─────────────────────────────────────────────────────────────────────────────
startBtn.addEventListener('click', () => {
  gsap.to('.hero', { opacity: 0, y: -50, duration: 0.5 });
  setTimeout(() => {
    document.querySelector('.hero').classList.add('hidden');
    formSection.classList.remove('hidden');
    gsap.from('.form', { opacity: 0, y: 50, duration: 0.8 });
  }, 500);
});

// ─────────────────────────────────────────────────────────────────────────────
// 2) Theme Switcher
// ─────────────────────────────────────────────────────────────────────────────
const applyTheme = (theme) => {
  document.body.classList.remove('dark', 'light', 'glass', 'neon');
  document.body.classList.add(theme);

  let targetBg;
  switch (theme) {
    case 'dark':
      targetBg = '#0d0f14';
      break;
    case 'glass':
      targetBg = 'rgba(30, 30, 30, 0.8)';
      break;
    case 'neon':
      targetBg = '#000000';
      break;
    default:
      targetBg = '#f0f2f5';
  }

  gsap.fromTo(
    'body',
    { backgroundColor: window.getComputedStyle(document.body).backgroundColor },
    { backgroundColor: targetBg, duration: 1.2, ease: 'power2.out' }
  );
};

applyTheme('light');
themeSelect.addEventListener('change', (e) => applyTheme(e.target.value));

// ─────────────────────────────────────────────────────────────────────────────
// 3) Create Confetti
// ─────────────────────────────────────────────────────────────────────────────
const createConfetti = () => {
  const colors = [
    '#ff0a54', '#ff477e', '#ff7096',
    '#ff85a1', '#fbb1bd', '#f9bec7',
    '#00b4d8', '#90e0ef', '#0077b6',
    '#007f5f', '#2a9d8f'
  ];
  const buttonRect = submitBtn.getBoundingClientRect();
  const startX = buttonRect.left + buttonRect.width / 2;
  const startY = buttonRect.top + buttonRect.height / 2;

  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');

    const size = gsap.utils.random(6, 12);
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size * 0.4}px`;
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = `${startX}px`;
    confetti.style.top = `${startY}px`;

    document.body.appendChild(confetti);

    gsap.to(confetti, {
      x: gsap.utils.random(-150, 150),
      y: gsap.utils.random(-200, -100),
      rotation: gsap.utils.random(0, 360),
      duration: gsap.utils.random(1, 1.5),
      ease: 'power3.out',
      onComplete: () => confetti.remove(),
    });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// 4) Form Submission → Populate Preview, Confetti, Backend, Show PDF Button
// ─────────────────────────────────────────────────────────────────────────────
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  // A) Populate Preview
  previewName.textContent = data.name || '';
  previewEmail.textContent = data.email || '';
  previewAbout.textContent = data.about || '';

  previewSkills.innerHTML = data.skills
    ? data.skills.split(',').map(s => `<li>${s.trim()}</li>`).join('')
    : '';

  previewProjects.innerHTML = data.projects
    ? data.projects.split(',').map(p => `<li>${p.trim()}</li>`).join('')
    : '';

  previewEducation.innerHTML = data.education
    ? data.education.split(',').map(ed => `<li>${ed.trim()}</li>`).join('')
    : '';

  previewExperience.textContent = data.experience || '';

  previewCertifications.innerHTML = data.certifications
    ? data.certifications.split(',').map(c => `<li>${c.trim()}</li>`).join('')
    : '';

  previewSocial.innerHTML = data.social
    ? data.social.split(',').map(link => `<a href="${link.trim()}" target="_blank">${link.trim()}</a>`).join('<br/>')
    : '';

  // B) Show & Animate Preview + Confetti
  previewSection.classList.remove('hidden');
  const card = document.querySelector('.card');
  gsap.from(card, { scale: 0.8, opacity: 0, duration: 0.8 });
  setTimeout(createConfetti, 300);

  // C) Send to Backend
  try {
    await fetch('/api/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch (err) {
    console.error('Error saving portfolio:', err);
  }

  // D) Show “Download as PDF” Button (only once)
  if (!pdfHandlerAttached) {
    pdfHandlerAttached = true;
    downloadContainer.classList.remove('hidden');
    downloadBtn.addEventListener('click', generatePDF);
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// 5) generatePDF(): html2canvas + jsPDF
// ─────────────────────────────────────────────────────────────────────────────
const generatePDF = async () => {
  const cardElement = document.querySelector('.card');
  if (!cardElement) return;

  // 1) Render the card to a high-res canvas
  const canvas = await html2canvas(cardElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: null,
  });

  // 2) Convert canvas to image
  const imgData = canvas.toDataURL('image/png');

  // 3) Create jsPDF (A4, portrait, units in “pt”)
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({
    unit: 'pt',
    format: 'a4',
    putOnlyUsedFonts: true,
    orientation: 'portrait',
  });

  // 4) Fit image into A4 width
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  pdf.addImage(imgData, 'PNG', 0, 20, pdfWidth, pdfHeight);

  // 5) Trigger download
  pdf.save('resume.pdf');
};

