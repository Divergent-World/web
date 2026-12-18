import Link from 'next/link'
import { createPageMetadata } from '@/lib/metadata'
import { formatPolicyDate, POLICIES_UPDATED } from '@/lib/policies'
import { CONTACT_EMAIL, createEmailHref } from '@/lib/site'
import PageIntro from '../components/site/PageIntro'
import styles from '../content.module.css'

export const metadata = createPageMetadata({
  title: 'Terms',
  description: 'The terms for using divergent.world and the Divergent World app.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <main className={styles.page}>
      <article className={styles.readingColumn}>
        <PageIntro
          eyebrow="Terms"
          title="Terms of use."
          introduction="The agreement between you and Divergent World when you use divergent.world or the Divergent World app."
          meta={`Last updated ${formatPolicyDate(POLICIES_UPDATED)}`}
        />

        <div className={styles.prose}>
          <section>
            <h2>Using Divergent World.</h2>
            <p>
              By using this website or the app, you agree to these terms and to
              our <Link href="/privacy">privacy policy</Link>. If you do not agree,
              please do not use them.
            </p>
          </section>

          <section>
            <h2>Your account.</h2>
            <p>
              You need a Divergent ID for some features. Give a real email
              address, keep your password private, and tell us if you think
              someone else has used your account. You are responsible for what
              happens through your account. You can delete it at any time in the
              app.
            </p>
            <p>
              We may suspend or close accounts that break these terms, harm
              other people, or put the service at risk.
            </p>
          </section>

          <section>
            <h2>Membership.</h2>
            <p>
              Membership is free, and a free tier will always exist. If we offer
              a paid membership, its price, billing period, and renewal terms
              will be shown before you subscribe. Subscriptions bought through
              Apple are governed by Apple&apos;s terms and managed in your Apple
              account; subscriptions bought on divergent.world will be managed
              from your account there.
            </p>
          </section>

          <section>
            <h2>Divergent Coin and your wallet.</h2>
            <ul>
              <li>The app connects to a wallet you control, such as Phantom. We never hold your keys, coins, or funds, and we cannot recover a lost wallet or reverse a transaction.</li>
              <li>Transactions on Solana are public and permanent once confirmed. Check every address and amount before you approve.</li>
              <li>Divergent Coin cannot be used to buy anything in the app. Nothing on this website or in the app is financial, investment, or tax advice, and the value of any digital asset can fall to nothing.</li>
              <li>You are responsible for following the laws that apply to you when you hold or send digital assets.</li>
            </ul>
          </section>

          <section>
            <h2>Content.</h2>
            <p>
              The writing, images, and designs on divergent.world and in the app
              belong to Divergent World or its licensors. You may read and share
              links to them for personal, non-commercial use. Please ask before
              reusing them in any other way.
            </p>
          </section>

          <section>
            <h2>Acceptable use.</h2>
            <p>
              Do not misuse the service: no attempts to break in, overload it,
              scrape it at scale, impersonate others, or use it for anything
              unlawful.
            </p>
          </section>

          <section>
            <h2>No warranties.</h2>
            <p>
              We work to keep Divergent World accurate and available, but it is
              provided as it is, without warranties of any kind. To the extent
              the law allows, Divergent World is not liable for indirect or
              consequential losses, or for losses arising from blockchain
              networks, wallets, or other services we do not control.
            </p>
          </section>

          <section>
            <h2>Changes.</h2>
            <p>
              We may update these terms. We will change the date above, and tell
              members by email about significant changes. Continuing to use
              Divergent World after a change means you accept the new terms.
            </p>
          </section>

          <section>
            <h2>Contact.</h2>
            <p>
              Questions about these terms:{' '}
              <a href={createEmailHref({ subject: 'Terms question' })}>{CONTACT_EMAIL}</a>.
            </p>
          </section>

          <div className={styles.actions}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/support">Support</Link>
          </div>
        </div>
      </article>
    </main>
  )
}
