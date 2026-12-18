import { useState } from 'react'
import { Mail, MapPin, Copy } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../language'
import BrandIcon from '../components/BrandIcon'
import styles from './Contact.module.css'

export default function Contact() {
  const { t } = useLanguage()
  const [copy, setCopy] = useState<'ok' | 'error' | null>(null)
  const [length, setLength] = useState(0)
  const [draft, setDraft] = useState('')
  const [invalid, setInvalid] = useState(false)
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('ok')
    } catch {
      setCopy('error')
    }
  }
  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-title"
    >
      <div className={styles.layout}>
        <div className={styles.info}>
          <p className={styles.eyebrow}>CONTACT</p>
          <h2 id="contact-title" className={styles.title}>
            {t('Parlons TI', 'Let’s connect')}
            <span>.</span>
          </h2>
          <p className={styles.description}>
            {t(
              'Un poste à pourvoir ou une question sur mon parcours ? Écrivez-moi.',
              'Have an opening or a question about my background? Get in touch.',
            )}
          </p>
          <div className={styles.contactItem}>
            <span className={styles.icon}>
              <MapPin aria-hidden />
            </span>
            Québec, Canada
          </div>
          <div className={styles.contactItem}>
            <span className={styles.icon}>
              <Mail aria-hidden />
            </span>
            <div>
              <a href={'mailto:' + profile.email}>{profile.email}</a>
              <button
                type="button"
                className={styles.copy}
                onClick={copyAddress}
              >
                <Copy size={16} aria-hidden />
                {t('Copier l’adresse', 'Copy email')}
              </button>
            </div>
          </div>
          <p role="status" className={styles.note}>
            {copy === 'ok'
              ? t('Adresse copiée.', 'Email copied.')
              : copy === 'error'
                ? t(
                    'Sélectionnez l’adresse pour la copier.',
                    'Select the address to copy it.',
                  )
                : ''}
          </p>
          <ul className={styles.links}>
            {(['linkedin', 'github'] as const).map((brand) => (
              <li key={brand}>
                <a href={profile.links[brand]}>
                  <BrandIcon brand={brand} />
                  {brand === 'github' ? 'GitHub' : 'LinkedIn'}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.formWrap}>
          <span className={styles.decorCircle} aria-hidden />
          <span className={styles.decorDots} aria-hidden />
          <form
            className={styles.form}
            aria-labelledby="write"
            onInput={() => {
              setDraft('')
              setInvalid(false)
            }}
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              const name = String(data.get('name')).trim(),
                message = String(data.get('message')).trim()
              if (!name || !message) {
                setInvalid(true)
                return
              }
              setDraft(
                'mailto:' +
                  profile.email +
                  '?subject=' +
                  encodeURIComponent('Portfolio : ' + name) +
                  '&body=' +
                  encodeURIComponent(
                    message + '\r\n\r\n' + name + '\r\n' + data.get('email'),
                  ),
              )
            }}
          >
            <h3 id="write">{t('Votre message', 'Your message')}</h3>
            <p className={styles.note}>
              {t(
                'Remplissez les trois champs, puis ouvrez le brouillon dans votre messagerie pour l’envoyer.',
                'Fill in all three fields, then open the draft in your email app to send it.',
              )}
            </p>
            <p className={styles.note}>
              <a href="/privacy" target="_blank" rel="noopener noreferrer">
                {t('Confidentialité (nouvel onglet)', 'Privacy (new tab)')}
              </a>
            </p>
            <div className={styles.fields}>
              <label htmlFor="name">{t('Nom', 'Name')}</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
              />
              <label htmlFor="email">{t('Courriel', 'Email')}</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                aria-describedby="message-count"
                onChange={(event) => setLength(event.target.value.length)}
                required
                maxLength={1500}
              />
              <span id="message-count" className={styles.count}>
                {length} / 1500 {t('caractères', 'characters')}
              </span>
            </div>
            {invalid && (
              <p role="alert" className={styles.error}>
                {t(
                  'Vérifiez le nom et le message.',
                  'Check your name and message.',
                )}
              </p>
            )}
            <button className={styles.submit} type="submit">
              <Mail size={18} aria-hidden />
              {t('Préparer le courriel', 'Prepare email')}
            </button>
            <div role="status">
              {draft && (
                <a href={draft} className={styles.openEmail}>
                  {t(
                    'Ouvrir le brouillon dans ma messagerie',
                    'Open draft in my email app',
                  )}{' '}
                  →
                </a>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
