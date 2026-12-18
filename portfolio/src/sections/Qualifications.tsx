import { jobs, studies, credentials, courses } from '../data/resume'
import { useLanguage } from '../language'
import { BookOpen, GraduationCap, Plus } from 'lucide-react'
import styles from './Qualifications.module.css'
export default function Qualifications() {
  const { lang, t } = useLanguage()
  const period = (value: string) =>
    value.endsWith('–') ? value + t(' aujourd’hui', ' present') : value
  return (
    <>
      <section
        id="experience"
        className={styles.section}
        aria-labelledby="experience-title"
      >
        <p className={styles.eyebrow}>
          {t('Parcours professionnel', 'Work history')}
        </p>
        <h2 id="experience-title" className={styles.title}>
          {t('Expérience', 'Experience')}
          <span>.</span>
        </h2>
        <div className={styles.columns}>
          {[
            t('Informatique', 'IT experience'),
            t('Service à la clientèle', 'Customer service'),
          ].map((title, i) => (
            <div key={title}>
              <h3>{title}</h3>
              <ol className={styles.timeline}>
                {jobs.slice(i * 2, i * 2 + 2).map((job) => (
                  <li key={job.org} data-reveal className={styles.entry}>
                    <details>
                      <summary>
                        <span className={styles.period}>
                          {period(job.period)}
                        </span>
                        <strong>{job[lang]}</strong>
                        <span>{job.org}</span>
                        <Plus aria-hidden size={18} />
                      </summary>
                      <p>
                        {job.summary[lang]} {job.detail[lang]}
                      </p>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className={styles.volunteer}>
          {t('Bénévolat', 'Volunteering')} · La Bouchée généreuse, Québec · 2025
        </p>
      </section>
      <section
        id="education"
        className={styles.section}
        aria-labelledby="education-title"
      >
        <h2 id="education-title" className={styles.title}>
          {t('Formation', 'Education')}
          <span>.</span>
        </h2>
        <div className={styles.grid}>
          {studies.map((item) => (
            <article key={item.org}>
              <GraduationCap aria-hidden />
              <p>
                {period(item.period)} ·{' '}
                {item.period.endsWith('–')
                  ? t('En cours', 'In progress')
                  : t('Diplôme obtenu', 'Completed')}
              </p>
              <h3>{item[lang]}</h3>
              <p>{item.org}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        id="certifications"
        className={styles.section}
        aria-labelledby="learning-title"
      >
        {credentials.length > 0 && (
          <>
            <h2>
              {t(
                'Certifications professionnelles',
                'Professional certifications',
              )}
            </h2>
            {credentials.map((item) => (
              <p key={item.en}>
                {item[lang]} · {item.org} · {item.period}
              </p>
            ))}
          </>
        )}
        <h2 className={styles.title} id="learning-title">
          {t('Formation continue', 'Continuous learning')}
          <span>.</span>
        </h2>
        <div className={styles.grid}>
          {courses.map((item) => (
            <article key={item.en}>
              <BookOpen aria-hidden />
              <p>
                {item.org} · <time dateTime={item.period}>{item.period}</time>
              </p>
              <h3>{item[lang]}</h3>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
