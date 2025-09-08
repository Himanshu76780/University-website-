(function () {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ease = 0.16; // lower = smoother
    let current = 0;
    let target = 0;
  
    const wrapper = document.createElement('div');
    wrapper.id = 'smooth-content';
    const children = Array.from(document.body.children);
    children.forEach(child => {
      if (child.tagName === 'SCRIPT' && child.getAttribute('data-ignore') === 'smooth') return;
      wrapper.appendChild(child);
    });
    document.body.appendChild(wrapper);

    const setBodyHeight = () => {
      document.body.style.height = wrapper.getBoundingClientRect().height + 'px';
    };
    window.addEventListener('resize', setBodyHeight);
    window.addEventListener('load', setBodyHeight);
    setBodyHeight();
  
    // animate scrolling
    function raf() {
      target = window.scrollY || window.pageYOffset;
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.1) current = target;
      wrapper.style.transform = 'translateY(' + -current + 'px)';
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  
    // reveal on scroll not using rn 
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in-view');
      });
    }, { threshold: 0.12 });
  
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  })();
  