import Link from 'next/link'
import { createPageMetadata } from '@/lib/metadata'
import { CONTACT_EMAIL, createEmailHref } from '@/lib/site'
import PageIntro from '../components/site/PageIntro'
import styles from '../content.module.css'

export const metadata = createPageMetadata({
  title: 'Support',
  description: 'Help with your Divergent ID, the Divergent World app, and connecting your wallet.',
  path: '/support',
})

export default function SupportPage() {
  return (
    <main className={styles.page}>
      <article className={styles.readingColumn}>
        <PageIntro
          eyebrow="Support"
          title="How can we help?"
          introduction="Answers for your Divergent ID, the Divergent World app, and your wallet."
        />

        <div className={styles.prose}>
          <section>
            <h2>Contact us.</h2>
            <p>
              Email <a href={createEmailHref({ subject: 'Divergent World support' })}>{CONTACT_EMAIL}</a>.
              Tell us the email on your Divergent ID and what happened.
            </p>
          </section>

          <section>
            <h2>Your account.</h2>
            <ul>
              <li><strong>Didn&apos;t get the confirmation email?</strong> Check spam, then use &ldquo;Resend confirmation email&rdquo; on the sign-in screen.</li>
              <li><strong>Forgot your password?</strong> Tap &ldquo;Forgot your password?&rdquo; on the sign-in screen. Open the reset link on the same iPhone that asked for it.</li>
              <li><strong>Change your name:</strong> Account, then Display name.</li>
              <li><strong>Delete your account:</strong> Account, then Delete account. This is permanent.</li>
            </ul>
          </section>

          <section>
            <h2>Your wallet.</h2>
            <ul>
              <li>The app works with Phantom. Install Phantom, then open the Coin tab and choose Connect Phantom.</li>
              <li>We never see your recovery phrase or keys, and nobody from Divergent World will ever ask for them. Never share them with anyone.</li>
              <li>Blockchain transactions cannot be reversed. If you sent coin to the wrong address, we are unable to recover it.</li>
            </ul>
          </section>

          <section>
            <h2>Membership.</h2>
            <p>
              Membership is free. If you later join a paid membership through
              Apple, manage or cancel it in your iPhone&apos;s Settings under
              your Apple account&apos;s subscriptions.
            </p>
          </section>

          <div className={styles.actions}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </article>
    </main>
  )
}
