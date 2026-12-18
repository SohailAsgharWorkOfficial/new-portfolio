'use client';

import { VscGithub, VscMail, VscLinkExternal } from 'react-icons/vsc';
import Link from 'next/link';

import styles from '@/styles/AboutPage.module.css';

const AboutPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.headerText}>
              <h1 className={styles.name}>Sohail Asghar</h1>
              <p className={styles.role}>Full Stack Developer at Inventocube</p>
              <div className={styles.location}>
                <span className={styles.dot} />
                Karachi, Pakistan
              </div>
            </div>
          </div>
          
          <div className={styles.headerActions}>
            <a 
              href="https://github.com/sohailasgharworkofficial" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.iconButton}
            >
              <VscGithub size={20} />
            </a>
            <Link href="/contact" className={styles.iconButton}>
              <VscMail size={20} />
            </Link>
          </div>
        </header>

        <div className={styles.content}>
          {/* Bio Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>01</span>
              <h2 className={styles.sectionTitle}>About</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <p className={styles.paragraph}>
                I&apos;m a software developer passionate about crafting beautiful, performant 
                web experiences. I primarily work with the JavaScript/TypeScript ecosystem 
                and React, building products that people love to use.
              </p>
              
              <p className={styles.paragraph}>
                While I specialize in frontend development, I enjoy working across the 
                stack with Node.js, MongoDB, and Express to bring full-stack applications 
                to life.
              </p>
            </div>
          </section>

          {/* Experience Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>02</span>
              <h2 className={styles.sectionTitle}>Experience</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>May 2025 - Present</span>
                </div>
                <h3 className={styles.expRole}>Full Stack Developer</h3>
                <p className={styles.expCompany}>Inventocube</p>
                <ul className={styles.expList}>
                  <li>Own end-to-end feature development across React.js, Next.js, Node.js, and TypeScript, covering UI delivery, API integration, debugging, and release support.</li>
                  <li>Build reusable components and backend-connected workflows with focus on maintainability, performance, and production quality.</li>
                  <li>Collaborate with product, design, and engineering stakeholders on shipped features, code reviews, and architecture decisions.</li>
                </ul>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>Jan 2024 - Apr 2025</span>
                </div>
                <h3 className={styles.expRole}>Web Application Developer</h3>
                <p className={styles.expCompany}>Ethisol</p>
                <ul className={styles.expList}>
                  <li>Delivered client-facing web products across workflow automation, publishing, and brand/e-commerce domains using modern JavaScript frameworks and backend integrations.</li>
                  <li>Contributed to platforms serving 6,500+ users across 93 clients, with 62 API integrations, Lighthouse improvements from the 50s to the 80s and 90s, and conversion gains up to 62%.</li>
                  <li>Improved usability, performance, and reliability through API integration, debugging, release discipline, and maintainable implementation.</li>
                </ul>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>Mar 2022 - Jan 2024</span>
                </div>
                <h3 className={styles.expRole}>Front-End Developer</h3>
                <p className={styles.expCompany}>Ethisol</p>
                <ul className={styles.expList}>
                  <li>Converted Figma and Adobe XD designs into responsive, production-ready interfaces using React.js, Next.js, HTML, CSS, and JavaScript.</li>
                  <li>Built reusable UI components and improved performance, responsiveness, and cross-browser consistency across multiple client projects.</li>
                </ul>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>Oct 2023 - Dec 2023</span>
                </div>
                <h3 className={styles.expRole}>Programming Intern</h3>
                <p className={styles.expCompany}>AICP</p>
                <ul className={styles.expList}>
                  <li>Contributed to the development of enterprise-level applications by assisting in design, feature implementation, and system optimization.</li>
                </ul>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>Sep 2023 - Oct 2023</span>
                </div>
                <h3 className={styles.expRole}>Web Dev Intern</h3>
                <p className={styles.expCompany}>Codsoft</p>
                <ul className={styles.expList}>
                  <li>Successfully completed a Web Development internship at Codsoft, gaining practical experience in building responsive and user-friendly web applications.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>03</span>
              <h2 className={styles.sectionTitle}>Skills</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <div className={styles.skillsGrid}>
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Languages</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>JavaScript</span>
                    <span className={styles.skillTag}>TypeScript</span>
                    <span className={styles.skillTag}>HTML/CSS</span>
                  </div>
                </div>
                
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Frontend</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>React.js</span>
                    <span className={styles.skillTag}>Next.js</span>
                    <span className={styles.skillTag}>Tailwind CSS</span>
                    <span className={styles.skillTag}>HTML5</span>
                    <span className={styles.skillTag}>CSS3</span>
                     <span className={styles.skillTag}>JavaScript (ES6+)</span>
                  </div>
                </div>
                
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Backend</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>Node.js</span>
                    <span className={styles.skillTag}>Express</span>
                    <span className={styles.skillTag}>MongoDB</span>
                  </div>
                </div>
                
                <div className={styles.skillCategory}>
                  <h4 className={styles.skillTitle}>Tools</h4>
                  <div className={styles.skillTags}>
                    <span className={styles.skillTag}>Git</span>
                    <span className={styles.skillTag}>VS Code</span>
                    <span className={styles.skillTag}>Figma</span>
                    <span className={styles.skillTag}>Webpack</span>
                    <span className={styles.skillTag}>Vite</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Writing Section */}
          {/* <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>04</span>
              <h2 className={styles.sectionTitle}>Writing</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <p className={styles.paragraph}>
                I&apos;ve had the pleasure of writing for some amazing publications 
                as a freelance technical author:
              </p>
              
              <div className={styles.writingLinks}>
                <a 
                  href="https://www.100ms.live/blog/author/nitin" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.writingLink}
                >
                  <span>100ms Blog</span>
                  <VscLinkExternal size={14} />
                </a>
                
                <a 
                  href="https://blog.logrocket.com/author/nitinranganath/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.writingLink}
                >
                  <span>LogRocket Blog</span>
                  <VscLinkExternal size={14} />
                </a>
                
                <a 
                  href="https://dev.to/sohailasgharworkofficial" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.writingLink}
                >
                  <span>DEV.to</span>
                  <VscLinkExternal size={14} />
                </a>
              </div>
            </div>
          </section> */}

          {/* Experience Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>04</span>
              <h2 className={styles.sectionTitle}>Education</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>2021 - 2024</span>
                </div>
                <h3 className={styles.expRole}>Bachelor of Science in Computer Science</h3>
                <p className={styles.expCompany}>Abbottabad University of Science and Technology (AUST)</p>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>2022 – 2023</span>
                </div>
                <h3 className={styles.expRole}>Diploma in Information & Technology, Computer Science</h3>
                <p className={styles.expCompany}>Institute of Computer Languages Abbottabad</p>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>2019 - 2020</span>
                </div>
                <h3 className={styles.expRole}>FSC-Pre Engineering</h3>
                <p className={styles.expCompany}>Modern School System Boys College Abbottabad</p>
              </div>

              <div className={styles.experienceCard}>
                <div className={styles.expMeta}>
                  <span className={styles.expPeriod}>2017 - 2018</span>
                </div>
                <h3 className={styles.expRole}>SSC (Matric)</h3>
                <p className={styles.expCompany}>The Educator's Abbottabad Campus</p>
              </div>

            </div>
          </section>

          {/* Beyond Code Section */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>05</span>
              <h2 className={styles.sectionTitle}>Beyond Code</h2>
            </div>
            
            <div className={styles.sectionBody}>
              <p className={styles.paragraph}>
                Aside from coding, I enjoy watching movies, reading books, playing chess, listening to music, or just enjoying some downtime.
              </p>
            </div>
          </section>
        </div>

        <footer className={styles.footer}>
          <Link href="/projects" className={styles.footerLink}>
            View my projects →
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default AboutPage;
