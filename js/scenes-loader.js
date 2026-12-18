// The desktop scenes are expensive to parse and render. Phones get the same
// section content in a compact, static layout instead.
function startScenes() {
  if (window.matchMedia('(max-width: 640px)').matches) {
    const subtitle = document.getElementById('treasurySubtitle');
    if (subtitle) subtitle.textContent = 'Explore my projects and contribution history on GitHub.';
    return;
  }

  // Defer 3D setup until after the initial page has painted.
  const load = () => {
    Promise.all([
      import('./github-treasury.js'),
      import('./ventures-clouds.js'),
    ]).then(([treasury, ventures]) => {
      treasury.initGitHubTreasury();
      ventures.initVenturesClouds();
    }).catch((error) => console.error('Unable to load interactive scenes:', error));
  };

  if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 1500 });
  else window.setTimeout(load, 0);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startScenes, { once: true });
else startScenes();
