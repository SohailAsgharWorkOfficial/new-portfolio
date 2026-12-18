// The desktop scenes are expensive to parse and render. Phones get the same
// section content in a compact, static layout instead.
function startScenes() {
  if (window.matchMedia('(max-width: 640px)').matches) {
    const subtitle = document.getElementById('treasurySubtitle');
    if (subtitle) subtitle.textContent = 'Explore my projects and contribution history on GitHub.';
    return;
  }

  // Load the desktop scenes when their sections are close to the viewport.
  const load = () => {
    Promise.all([
      import('./github-treasury.js'),
      import('./ventures-clouds.js'),
    ]).then(([treasury, ventures]) => {
      treasury.initGitHubTreasury();
      ventures.initVenturesClouds();
    }).catch((error) => console.error('Unable to load interactive scenes:', error));
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      load();
    }, { rootMargin: '1200px 0px' });
    ['github-treasury', 'ventures-clouds'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  } else {
    window.setTimeout(load, 0);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startScenes, { once: true });
else startScenes();
