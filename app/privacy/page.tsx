import Link from 'next/link'
import { createPageMetadata } from '@/lib/metadata'
import { formatPolicyDate, POLICIES_UPDATED } from '@/lib/policies'
import { CONTACT_EMAIL, createEmailHref } from '@/lib/site'
import PageIntro from '../components/site/PageIntro'
import styles from '../content.module.css'

export const metadata = createPageMetadata({
  title: 'Privacy',
  description: 'What Divergent World collects through this website and the Divergent World app, and the choices you have.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <article className={styles.readingColumn}>
        <PageIntro
          eyebrow="Privacy"
          title="Privacy policy."
          introduction="What we collect through divergent.world and the Divergent World app, why, and what you can do about it."
          meta={`Last updated ${formatPolicyDate(POLICIES_UPDATED)}`}
        />

        <div className={styles.prose}>
          <section>
            <h2>The short version.</h2>
            <p>
              We collect only what an account needs: your email address and the
              name you choose. We do not sell data, show ads, or track you across
              other apps and websites. You can delete your account at any time.
            </p>
          </section>

          <section>
            <h2>This website.</h2>
            <p>
              divergent.world does not use accounts, analytics, advertising, or
              tracking cookies. If you email us, we keep your message and address
              so we can reply.
            </p>
          </section>

          <section>
            <h2>Your Divergent ID.</h2>
            <p>
              A Divergent ID is the account you create in the Divergent World app.
              It holds:
            </p>
            <ul>
              <li>your email address;</li>
              <li>your password, stored only as a secure hash by our authentication provider;</li>
              <li>the display name you choose;</li>
              <li>when your account was created and last updated.</li>
            </ul>
            <p>
              Membership is free. If a paid membership is offered in the future,
              payment will be handled by Apple or Stripe. We will receive your
              membership status, never your card details.
            </p>
          </section>

          <section>
            <h2>Member updates.</h2>
            <p>
              When you create a Divergent ID and confirm your email, your email
              address is added to our member list in HubSpot so we can send you
              news about Divergent World. Every email includes a link to
              unsubscribe.
            </p>
          </section>

          <section>
            <h2>Your wallet stays yours.</h2>
            <p>
              The app can connect to your own Phantom wallet. Your wallet
              address and the connection to Phantom are stored only on your
              device, in the iOS Keychain. We never have access to your keys or
              funds.
            </p>
            <p>
              To show your Divergent Coin balance and send transactions you
              approve, the app contacts a Solana network provider with your
              public wallet address. Transactions on Solana are public and
              permanent.
            </p>
          </section>

          <section>
            <h2>Who processes data for us.</h2>
            <ul>
              <li><strong>Supabase</strong> hosts Divergent ID accounts and membership records.</li>
              <li><strong>HubSpot</strong> holds our member email list.</li>
              <li><strong>A Solana RPC provider</strong> relays balance lookups and transactions to the Solana network.</li>
              <li><strong>Apple or Stripe</strong> would process payments, if you choose a paid membership in the future.</li>
            </ul>
          </section>

          <section>
            <h2>Your choices.</h2>
            <ul>
              <li>Delete your account in the app: Account, then Delete account. This permanently deletes your Divergent ID and profile. Your email stays on our member list until you unsubscribe or ask us to remove it.</li>
              <li>Change your display name in the app.</li>
              <li>Unsubscribe from email with the link in any message.</li>
              <li>
                Email <a href={createEmailHref({ subject: 'Privacy request' })}>{CONTACT_EMAIL}</a> for
                a copy of your data, to remove your email from our member list,
                or with any other privacy request.
              </li>
            </ul>
          </section>

          <section>
            <h2>Children.</h2>
            <p>
              Divergent World is not directed to children under 13, and we do
              not knowingly collect their information.
            </p>
          </section>

          <section>
            <h2>Changes.</h2>
            <p>
              When we change this policy, we will update the date above. If a
              change affects how we use information you have already given us,
              we will tell members by email.
            </p>
          </section>

          <div className={styles.actions}>
            <Link href="/terms">Terms</Link>
            <Link href="/support">Support</Link>
          </div>
        </div>
      </article>
    </main>
  )
}
