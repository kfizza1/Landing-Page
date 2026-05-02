 const barData = [38,52,41,67,58,74,63,82,71,89,78,95];
  const barsEl = document.getElementById('bars');
  const max = Math.max(...barData);
  barData.forEach((v, i) => {
    const b = document.createElement('div');
    b.className = 'bar';
    b.style.cssText = `height:${(v/max)*100}%;animation-delay:${i*0.06}s`;
    b.title = `Month ${i+1}: ${v}`;
    barsEl.appendChild(b);
  });

  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;
  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    const spans = hamburger.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.cssText = 'transform:rotate(45deg) translate(4px,4px)';
      spans[1].style.opacity = '0';
      spans[2].style.cssText = 'transform:rotate(-45deg) translate(4px,-4px)';
    } else {
      spans.forEach(s => s.style = '');
    }
  });
  document.querySelectorAll('.menu-link').forEach(l => {
    l.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => s.style = '');
    });
  });

  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => obs.observe(r));