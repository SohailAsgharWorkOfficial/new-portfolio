import styles from '@/styles/ContactCode.module.css';

const contactItems = [
  {
    social: 'portfolio',
    link: 'sohailasghar.site',
    href: 'https://sohailasghardev.vercel.app/',
  },
  {
    social: 'email',
    link: 'sohailasghar1120@gmail.com',
    href: 'mailto:sohailasghar.workofficial@gmail.com',
  },
  {
    social: 'github',
    link: 'SohailAsgharWorkOfficial',
    href: 'https://github.com/sohailasgharworkofficial',
  },
  {
    social: 'linkedin',
    link: 'sohailasgharofficial',
    href: 'https://www.linkedin.com/in/sohailasgharofficial/',
  },
  {
    social: 'twitter',
    link: 'Sohail_Asghar_',
    href: 'https://x.com/Sohail_Asghar_',
  },
  {
    social: 'instagram',
    link: 'sohailasghar.official',
    href: 'https://www.instagram.com/sohailasghar.official',
  },
];

const ContactCode = () => {
  return (
    <div className={styles.code}>
      <p className={styles.line}>
        <span className={styles.className}>.socials</span> &#123;
      </p>
      {contactItems.map((item, index) => (
        <p className={styles.line} key={index}>
          &nbsp;&nbsp;&nbsp;{item.social}:{' '}
          <a href={item.href} target="_blank" rel="noopener">
            {item.link}
          </a>
          ;
        </p>
      ))}
      <p className={styles.line}>&#125;</p>
    </div>
  );
};

export default ContactCode;
