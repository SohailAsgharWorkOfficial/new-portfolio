import { Metadata } from 'next';
import styles from '@/styles/AboutPage.module.css';

export const metadata: Metadata = {
  title: 'Education',
};

export default function EducationPage() {
  const educationList = [
    {
      period: '2021 - 2024',
      degree: 'Bachelors in Computer Science',
      institution: 'Abbottabad University of Science and Technology (AUST)',
      points: [

      ],
    },
    {
      period: '2022 – 2023',
      degree: 'Diploma in Information & Technology, Computer Science',
      institution: 'Institute of Computer Languages Abbottabad',
      points: [

      ],
    },
    {
      period: '2019 - 2020',
      degree: 'FSC Pre Engineering',
      institution: 'Modern School System Boys College Abbottabad',
      points: [

      ],
    },
     {
      period: '2017 - 2018',
      degree: 'SSC Matriculation',
      institution: 'The Educators Abbottabad Campus',
      points: [
  
      ],
    },
  ];

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        Education
      </h2>

      <div className={styles.timeline}>
        {educationList.map((item, idx) => (
          <div key={idx} className={styles.experienceCard}>
            <div className={styles.periodBadge}>{item.period}</div>
            <h3 className={styles.roleTitle}>{item.degree}</h3>
            <h4 className={styles.companyName}>{item.institution}</h4>
            
            <ul className={styles.descriptionList}>
              {item.points.map((pt, pIdx) => (
                <li key={pIdx} className={styles.descriptionItem}>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}