import LegalPageLayout from './LegalPageLayout';

const sections = [
  { id: 'who-operates-motion-deck', label: 'Who operates Motion Deck?' },
  { id: 'information-we-process', label: 'Information we collect or process' },
  { id: 'information-not-collected', label: 'Information we do not currently collect' },
  { id: 'cookies-and-similar-technologies', label: 'Cookies and similar technologies' },
  { id: 'third-party-services', label: 'Third-party services' },
  { id: 'how-information-is-used', label: 'How information is used' },
  { id: 'sharing-information', label: 'Sharing of information' },
  { id: 'international-processing', label: 'International data processing' },
  { id: 'data-retention', label: 'Data retention' },
  { id: 'security', label: 'Security' },
  { id: 'privacy-choices-and-requests', label: 'Your privacy choices and requests' },
  { id: 'childrens-privacy', label: "Children's privacy" },
  { id: 'external-websites', label: 'External websites' },
  { id: 'policy-changes', label: 'Changes to this Policy' },
  { id: 'privacy-contact', label: 'Contact' },
];

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      summary="A clear explanation of the information that may be processed when you visit Motion Deck, how it is used, and the choices available to you."
      sections={sections}
    >
      <section className="legal-section" id="who-operates-motion-deck">
        <h2><span>01</span> Who operates Motion Deck?</h2>
        <p>
          Motion Deck is an independently operated digital art gallery. This
          Privacy Policy explains what information may be processed when you
          visit the website, how it is used, and how you can contact us about
          privacy-related matters.
        </p>
        <p>
          Motion Deck is independently operated by an individual creator.
        </p>
        <p>
          For privacy questions, personal data requests, or other privacy-related
          concerns, contact:
        </p>
        <p className="legal-callout">
          <span>PRIVACY CONTACT</span>
          <a href="mailto:motiondeck.contact@gmail.com">
            motiondeck.contact@gmail.com
          </a>
        </p>
        <p>
          References to “Motion Deck”, “we”, “us”, or “our” in this Policy refer
          to the individual operating the Motion Deck website.
        </p>
      </section>

      <section className="legal-section" id="information-we-process">
        <h2><span>02</span> Information we collect or process</h2>

        <h3>A. Information you voluntarily provide</h3>
        <p>
          Motion Deck does not currently provide an account-registration system,
          newsletter subscription, or contact form.
        </p>
        <p>
          You may choose to contact us directly by email. When you do, we may
          receive and process:
        </p>
        <ul>
          <li>Your email address.</li>
          <li>Your name, if included in your message.</li>
          <li>The contents of your message.</li>
          <li>Attachments you voluntarily send.</li>
          <li>The date, time, and technical information contained in the email.</li>
        </ul>
        <p>
          We use this information only to respond to your enquiry, address
          privacy or copyright requests, manage correspondence, or deal with
          relevant legal matters.
        </p>
        <p>
          Please avoid including sensitive personal information unless it is
          genuinely necessary for your request.
        </p>

        <h3>B. Information processed when you visit the website</h3>
        <p>
          When Motion Deck is hosted through its hosting and content-delivery
          provider, certain technical information may be processed automatically
          to deliver the website and maintain its security.
        </p>
        <p>This may include:</p>
        <ul>
          <li>Internet Protocol (IP) address.</li>
          <li>Requested pages and website resources.</li>
          <li>Request timestamps.</li>
          <li>Browser and device configuration information.</li>
          <li>Traffic-routing and technical request information.</li>
          <li>Referring-page information, where provided by your browser.</li>
          <li>Security and diagnostic information.</li>
        </ul>
        <p>
          Vercel is the current hosting and deployment provider for Motion Deck.
          Vercel may process website-request information, including IP addresses,
          location information derived from IP addresses, system configuration,
          request timestamps, logs, and diagnostic data, to provide and secure
          its platform.
        </p>
        <p>
          We do not operate Vercel’s infrastructure or independently determine
          all information it processes or how long its systems retain it.
          Further information is available in{' '}
          <a
            href="https://vercel.com/legal/privacy-notice"
            target="_blank"
            rel="noreferrer"
          >
            Vercel’s Privacy Notice
          </a>.
        </p>
      </section>

      <section className="legal-section" id="information-not-collected">
        <h2><span>03</span> Information we do not currently collect through the website</h2>
        <p>
          In its current version, Motion Deck does not:
        </p>
        <ul>
          <li>Require visitor accounts or profiles.</li>
          <li>Collect payment information.</li>
          <li>Provide visitor-submitted contact forms.</li>
          <li>Operate a newsletter or mailing-list subscription.</li>
          <li>Integrate advertising networks.</li>
          <li>Use advertising or behavioural tracking pixels.</li>
          <li>Integrate third-party website analytics.</li>
          <li>Intentionally store visitor preferences in localStorage or sessionStorage.</li>
          <li>Sell or rent visitor personal information.</li>
        </ul>
        <p>
          These statements describe the current website implementation. They
          may change if new features or services are introduced.
        </p>
      </section>

      <section className="legal-section" id="cookies-and-similar-technologies">
        <h2><span>04</span> Cookies and similar technologies</h2>
        <p>
          The current Motion Deck application does not intentionally set its own
          cookies for analytics, advertising, profiling, or visitor preferences.
        </p>
        <p>
          The application was also found not to use localStorage or
          sessionStorage in the audited version.
        </p>
        <p>
          The current application code does not intentionally create or read
          cookies for analytics, advertising, profiling, or visitor preferences.
        </p>
        <p>
          Vercel may process technical request metadata and use platform-level
          security mechanisms as described in its Privacy Notice. These
          provider-side operations are separate from application-level
          analytics or advertising features, neither of which Motion Deck
          currently uses.
        </p>
        <p>
          The exact technical mechanisms used by the hosting platform may vary
          with its configuration and are controlled by the provider.
        </p>
        <p>
          For further details, see{' '}
          <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">
            Vercel’s Privacy Notice
          </a>.
        </p>
        <p>Motion Deck does not currently use advertising or analytics cookies.</p>
      </section>

      <section className="legal-section" id="third-party-services">
        <h2><span>05</span> Third-party services</h2>

        <h3>Vercel hosting and delivery</h3>
        <p>
          Vercel provides the hosting, deployment, and content-delivery
          infrastructure for this version of Motion Deck. Vercel may process
          technical information about visits to customer websites, including
          request data and information derived from IP addresses, to deliver
          content, maintain availability, diagnose issues, and protect its
          platform.
        </p>
        <p>
          Vercel operates infrastructure across multiple locations. Relevant
          technical information may therefore be processed in different
          countries under Vercel’s privacy and data-processing arrangements.
        </p>
        <p>
          See{' '}
          <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">
            Vercel’s Privacy Notice
          </a>.
        </p>

        <h3>Email provider</h3>
        <p>
          If you contact Motion Deck through our published Gmail address, your
          message will be handled through Google’s email services. Google may
          process information associated with that correspondence under its
          own policies.
        </p>
        <p>
          You can review{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
          >
            Google’s Privacy Policy
          </a>.
        </p>

        <h3>Self-hosted fonts</h3>
        <p>
          Motion Deck hosts its typography files on its own website. The current
          implementation uses locally served Manrope and Instrument Serif font
          files rather than requesting fonts from Google Fonts.
        </p>
        <p>
          We do not intentionally make third-party Google Fonts requests in the
          current implementation.
        </p>
      </section>

      <section className="legal-section" id="how-information-is-used">
        <h2><span>06</span> How information is used</h2>
        <p>Information processed in connection with Motion Deck may be used to:</p>
        <ul>
          <li>Deliver the website and its content.</li>
          <li>Maintain website availability and performance.</li>
          <li>Protect the website against malicious or abusive traffic.</li>
          <li>Diagnose technical problems.</li>
          <li>Respond to enquiries and privacy requests.</li>
          <li>Review copyright or intellectual-property complaints.</li>
          <li>Meet applicable legal obligations.</li>
        </ul>
        <p>
          We do not use visitor information for targeted advertising or sell
          personal information to advertisers.
        </p>
      </section>

      <section className="legal-section" id="sharing-information">
        <h2><span>07</span> Sharing of information</h2>
        <p>We do not sell or rent personal information.</p>
        <p>
          Information may be processed by service providers involved in
          operating the website or handling correspondence, including hosting,
          content-delivery, security, and email service providers.
        </p>
        <p>
          Information may also be disclosed where reasonably necessary to comply
          with applicable law, respond to valid legal requests, protect rights,
          or investigate security incidents.
        </p>
      </section>

      <section className="legal-section" id="international-processing">
        <h2><span>08</span> International data processing</h2>
        <p>
          Because website infrastructure and email services may operate across
          multiple countries, technical information and correspondence may be
          processed outside the country in which you access Motion Deck.
        </p>
        <p>
          Where applicable, such processing is subject to the privacy and
          data-processing arrangements of the relevant service providers and
          applicable legal requirements.
        </p>
      </section>

      <section className="legal-section" id="data-retention">
        <h2><span>09</span> Data retention</h2>
        <p>
          Motion Deck does not maintain a visitor account database or an
          application-level visitor profile system in its current version.
        </p>
        <p>
          Emails sent to us may be retained for as long as reasonably necessary
          to respond to the enquiry, maintain relevant correspondence, address
          complaints, or comply with legal obligations.
        </p>
        <p>
          Technical information processed by the hosting provider is subject to
          that provider’s operational practices, retention settings, and
          applicable policies.
        </p>
        <p>
          We do not claim to control the internal retention periods of
          third-party infrastructure providers.
        </p>
      </section>

      <section className="legal-section" id="security">
        <h2><span>10</span> Security</h2>
        <p>
          We take reasonable steps to protect the website and information
          voluntarily provided to us.
        </p>
        <p>These measures may include HTTPS delivery, appropriate hosting security settings, dependency maintenance, access controls, and security-related response headers.</p>
        <p>
          No internet transmission or storage system can be guaranteed to be
          completely secure.
        </p>
      </section>

      <section className="legal-section" id="privacy-choices-and-requests">
        <h2><span>11</span> Your privacy choices and requests</h2>
        <p>
          Depending on applicable law and its commencement, you may have rights
          relating to personal information, including requests for access,
          correction, deletion, or withdrawal of consent where consent is the
          basis for processing.
        </p>
        <p>
          To make a privacy-related request, contact:
        </p>
        <p className="legal-callout">
          <span>PRIVACY REQUESTS</span>
          <a href="mailto:motiondeck.contact@gmail.com">
            motiondeck.contact@gmail.com
          </a>
        </p>
        <p>
          Please describe your request clearly and provide enough information
          for us to understand and verify it.
        </p>
        <p>
          We will assess and respond to requests in accordance with applicable
          legal requirements.
        </p>
      </section>

      <section className="legal-section" id="childrens-privacy">
        <h2><span>12</span> Children’s privacy</h2>
        <p>
          Motion Deck is a digital art gallery and does not provide visitor
          accounts or intentionally request personal information from children
          through the website.
        </p>
        <p>We encourage parents and guardians to supervise children’s online activities.</p>
        <p>
          If you believe that a child has sent personal information to Motion
          Deck by email and would like it reviewed or deleted, contact us at
          the address above.
        </p>
      </section>

      <section className="legal-section" id="external-websites">
        <h2><span>13</span> External websites</h2>
        <p>
          Motion Deck may contain links to websites or resources operated by
          other parties.
        </p>
        <p>
          We are not responsible for the privacy practices, content, or security
          of external websites. Visitors should review the relevant external
          website’s privacy policy before providing personal information.
        </p>
      </section>

      <section className="legal-section" id="policy-changes">
        <h2><span>14</span> Changes to this Policy</h2>
        <p>
          This Privacy Policy may be updated when the website’s features,
          hosting configuration, service providers, or applicable legal
          requirements change.
        </p>
        <p>
          The latest version will be published on this page with an updated
          revision date.
        </p>
      </section>

      <section className="legal-section" id="privacy-contact">
        <h2><span>15</span> Contact</h2>
        <p>
          For questions about this Privacy Policy or the handling of information
          associated with Motion Deck:
        </p>
        <p className="legal-callout">
          <span>EMAIL</span>
          <a href="mailto:motiondeck.contact@gmail.com">
            motiondeck.contact@gmail.com
          </a>
        </p>
        <p className="legal-signoff">Motion Deck. An independent digital art gallery.</p>
      </section>
    </LegalPageLayout>
  );
}
