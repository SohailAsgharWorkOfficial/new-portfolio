/* Edit these arrays to manage the portfolio. Empty URLs never generate fake links.
   Draft entries are clearly marked. Set draft:false after verifying ownership and content. */
const portfolioProjects = [
  { name: 'Digital Experts', type: 'Software Agency', image: 'assets/work-digitaleperts.webp', url: 'https://www.digitalexperts.com' },
  { name: 'Glamur Paints', type: 'Paint Brand · E-Commerce', image: 'assets/work-glamurpaints.webp', url: 'https://www.glamurpaints.com/' },
  { name: 'Omer Perfumes', type: 'Fragrances · E-Commerce', image: 'assets/work-omerperfumes.webp', url: 'https://www.omerperfumes.com/' },
  { name: '4kstreamuk', type: 'Streaming Platform', image: 'assets/work-4kstreamuk.webp', url: 'https://www.4kstreamuk.com/' },
  { name: 'Noren Automotive', type: 'Expert Auto Care', image: 'assets/work-noren.webp', url: 'https://noren.com.pk/' },
  { name: 'Primeura', type: 'Software Company', image: 'assets/work-primeura.webp', url: 'https://www.primeura.com/' },
  { name: 'Replica Copy Industries', type: 'Litigation Support & E-Discovery', image: 'assets/work-replicacopyindustries.webp', url: 'https://www.replicacopyindustries.com/' },
  { name: 'Beba Brews', type: 'Coffee Brand · E-Commerce', image: 'assets/work-bebabrews.webp', url: 'https://www.bebabrews.com/' },
  { name: 'Confido', type: 'E-Commerce Platform', image: 'assets/work-confido.webp', url: 'https://confido-flame.vercel.app/' },
  { name: 'Lords Empire Realty', type: 'Real Estate Proerty', image: 'assets/work-lordsempirerealty.webp', url: 'https://lordsempirerealty.com/' }
];
const portfolioSkills = [
  { title: 'Web Engineering', code: '01', icon: '</>', description: 'Custom websites, web applications and scalable digital products.', tags: ['Web development', 'E-commerce', 'Digital products'] },
  { title: 'AI & Automation', code: '02', icon: 'AI', description: 'Intelligent workflows, AI agents and automated business pipelines.', tags: ['OpenAI', 'Claude', 'Gemini', 'LLM workflows'] },
  { title: 'Creative Technology', code: '03', icon: '↗', description: 'Visual storytelling through motion graphics, post-production and creative direction.', tags: ['Motion graphics', 'CGI / VFX', 'Creative direction'] },
  { title: 'Digital Strategy', code: '04', icon: '◎', description: 'Connecting technology, branding and performance marketing to business growth.', tags: ['Brand platforms', 'Performance marketing', 'Growth strategy'] }
];
(function renderPortfolio() {
  const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text !== undefined) node.textContent = text; return node; };
  const link = (node, url) => { node.href = url; node.target = '_blank'; node.rel = 'noopener noreferrer'; return node; };
  const list = document.getElementById('worksList');
  const skills = document.getElementById('skillsList');
  if (!list || !skills) return;
  portfolioProjects.forEach((project, i) => {
    const left = i % 2 === 0;
    const row = el('article', `work-row work-row--${left ? 'left' : 'right'} reveal`);
    row.dataset.workIndex = i;
    const live = !project.draft && /^https?:\/\//i.test(project.url);
    const card = el(live ? 'a' : 'div', 'work-card-box');
    if (live) { link(card, project.url); card.setAttribute('aria-label', `Open ${project.name} website`); }
    const media = el('div', 'work-card-media');
    if (project.image) {
      const img = el('img'); img.src = project.image; img.alt = `${project.name} website preview`; img.loading = 'lazy'; img.decoding = 'async'; media.append(img);
    } else {
      media.classList.add('work-placeholder');
      media.append(el('span', 'placeholder-number', String(i+1).padStart(2,'0')), el('span', 'placeholder-label', 'WEBSITE PREVIEW / RESERVED'));
    }
    card.append(media);
    if (live) card.append(el('span', 'work-card-visit', 'Visit Live Site ↗'));
    const info = el('div','work-info');
    info.append(el('span','work-index', String(i+1).padStart(2,'0')), el('h3','work-name',project.name), el('p','work-type',project.type));
    if (live) info.append(link(el('a','work-link','Explore Project ↗'),project.url));
    else if (project.draft) info.append(el('span','work-draft-label',project.image ? 'Preview · details pending' : 'Project slot · coming soon'));
    if (left) row.append(card,info); else row.append(info,card);
    list.append(row);
  });
  portfolioSkills.forEach((skill,i) => {
    const row = el('article', `skill-checkpoint work-row work-row--${(portfolioProjects.length+i)%2===0?'left':'right'} reveal`);
    const sign = el('div','skill-sign road-skill-anchor');
    const icon = el('span','skill-icon',skill.icon); icon.setAttribute('aria-hidden','true');
    sign.append(el('span','skill-mile',`CHECKPOINT / ${skill.code}`),icon,el('h3','skill-name',skill.title));
    const panel = el('div','work-info skill-info');
    const tags = el('ul','skill-tags'); skill.tags.forEach(tag=>tags.append(el('li','',tag)));
    panel.append(el('p','skill-description',skill.description),tags);
    if ((portfolioProjects.length+i)%2===0) row.append(sign,panel); else row.append(panel,sign);
    skills.append(row);
  });
})();
