// ============ Nida Umbardekar Portfolio — shared script ============
// const form = document.getElementById("contact-form");

// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   const templateParams = {
//     name: document.getElementById("name").value.trim(),
//     email: document.getElementById("email").value.trim(),
//     subject: document.getElementById("subject").value.trim(),
//     message: document.getElementById("message").value.trim(),
//   };

//   emailjs.send(
//     "service_a4rftlk",
//     "template_his6ifr",
//     {
//         name: document.getElementById("name").value,
//         email: document.getElementById("email").value,
//         subject: document.getElementById("subject").value,
//         message: document.getElementById("message").value
//     }
// )
// });
// emailjs.init({
//   publicKey: "Rc1rp8nOkpdA8hjom"
// });
// function sendEmail() {

//   const templateParams ={
//     name:document.querySelector("#name").value,
//     email:document.querySelector("#email").value,
//     subject:document.querySelector("#subject").value,
//     message:document.querySelector("#message").value,
//   };

//   emailjs
//   .send("service_a4rftlk", "template_his6ifr", templateParams)
//   .then(()=> { alert("Email Sent!")})
//   .catch((error)=> {
//     alert("Fail to Sent Email! Please try Again")})
// }

document.addEventListener('DOMContentLoaded', () => {

  /* Mobile nav toggle */
  const burger = document.querySelector('.nav-burger');
  const navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
  }

  /* Dark mode toggle (persists for the session only, no localStorage per artifact rules) */
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      themeBtn.textContent = document.body.classList.contains('dark') ? '☀' : '☾';
    });
  }

  /* Duplicate marquee content for seamless loop */
  const track = document.querySelector('.marquee-track');
  if (track) track.innerHTML += track.innerHTML;

  /* Back to top button */
  const backTop = document.querySelector('.back-top');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 480);
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* Scroll-reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in'); });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  }

  /* Active nav link highlight on scroll (home page only) */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length && navAnchors.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          navAnchors.forEach(a => a.classList.remove('active'));
          const link = document.querySelector(`.nav-links a[href="#${en.target.id}"]`);
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* Contact form — demo only, no backend */
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const original = btn.innerHTML;
      btn.innerHTML = 'Message sent ✓';
      form.reset();
      setTimeout(() => btn.innerHTML = original, 2200);
    });
  }

  /* Projects page filter chips */
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.projects-grid.full .project-card');
  if (chips.length && cards.length) {
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const f = chip.dataset.filter;
        cards.forEach(card => {
          const show = f === 'all' || card.dataset.tags.includes(f);
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }
});
