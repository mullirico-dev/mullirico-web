import { site } from '../content/site';

function Privacy() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="notice__lead">
        This policy covers how MULLIRICO LLC, the team behind {site.name}, uses
        Facebook and Instagram data in MulliRico Social Agent.
      </p>
      <a className="notice__action" href="/data-deletion/">
        Request data deletion
      </a>
      <section>
        <h2>When you contact us</h2>
        <p>
          If you message our café or comment on one of our posts, Meta may share
          your text, the time, and identifiers for your account, conversation,
          message or comment. We use this information to connect messages to the
          right conversation, prevent duplicate replies and respond to you.
          Comments and replies on public posts may be visible to others.
        </p>
        <p>
          We also use information about our own posts, follower counts, views,
          likes and comments to understand which café updates people find
          useful.
        </p>
      </section>
      <section>
        <h2>How we reply</h2>
        <p>
          Our owners and managers use Social Hub to review conversations. We may
          automatically answer simple questions about our hours, menu and prices
          or react to positive messages. We leave sensitive or unclear requests
          to our team. Please keep payment information, passwords and private
          details out of messages and comments.
        </p>
      </section>
      <section>
        <h2>Who processes the information</h2>
        <p>
          Google Cloud hosts Social Hub. We use Meta to receive messages and
          deliver replies and reactions. We use OpenAI to suggest general
          wording without sending it your messages, comments or account
          identifiers.
        </p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>
          Each message or comment leaves our inbox after 30 days. The next daily
          cleanup removes its text, reply drafts and saved delivery details.
          Backup copies may remain until they expire. We keep café posts,
          summary statistics and activity records such as internal references,
          times and delivery results separately from conversation text.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          Email <a href={`mailto:${site.email}`}>{site.email}</a> with questions
          or <a href="/data-deletion/">follow our deletion instructions</a>.
          Meta manages its own copies under its{' '}
          <a href="https://www.facebook.com/privacy/policy/">privacy policy</a>.
        </p>
      </section>
    </>
  );
}

function Deletion() {
  return (
    <>
      <h1>Delete your data</h1>
      <p className="notice__lead">
        Ask {site.name} to delete information MulliRico Social Agent received
        from your Facebook or Instagram account.
      </p>
      <a
        className="notice__action"
        href={`mailto:${site.email}?subject=Social%20data%20deletion`}
      >
        Email {site.email}
      </a>
      <section>
        <h2>What to include</h2>
        <ol>
          <li>Use the subject “Social data deletion”.</li>
          <li>
            Tell us whether you contacted us on Facebook, Instagram or both.
            Include your username or a link to your profile.
          </li>
          <li>
            Tell us what you want deleted. You can request all your social data.
            An approximate date or a link to the café post can help us find it.
          </li>
        </ol>
        <p>
          Send your request privately. Please leave out passwords, login codes,
          payment details and copies of identity documents.
        </p>
      </section>
      <section>
        <h2>What happens next</h2>
        <p>
          We may ask you to confirm your request from the same social account.
          Once verified, we’ll remove the associated information from our active
          records and email you the outcome, including anything we need to keep
          and why. Reply to that email thread to check your request.
        </p>
        <p>
          Backups expire separately. Summary counts and activity records that no
          longer identify you can remain. To remove a message or comment on
          Facebook or Instagram itself, use the controls in that app.
        </p>
      </section>
      <section>
        <h2>Need help?</h2>
        <p>
          Call <a href={site.phoneHref}>{site.phone}</a> or read our{' '}
          <a href="/privacy/">social media privacy policy</a>.
        </p>
      </section>
    </>
  );
}

export default function SocialPrivacy({ deletion }) {
  return (
    <article className="notice">
      <p className="notice__label">Facebook &amp; Instagram</p>
      {deletion ? <Deletion /> : <Privacy />}
    </article>
  );
}
