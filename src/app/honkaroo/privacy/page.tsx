import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ClosingLawn, Contents, MenuPath, Note, PageTitle, Panel } from "@/components/DocPage";
import { EyeOffIcon, GearIcon, MailIcon, PhoneIcon, PlayIcon } from "@/components/icons";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { share } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Honkaroo privacy policy",
  description:
    "How the Honkaroo game and the Mintcab Games website handle data: progress stays on your phone, ads come from Google AdMob, no accounts, no analytics of our own, no cookies.",
  alternates: { canonical: site.routes.privacy },
  ...share("honkaroo", { title: "Honkaroo privacy policy", description: "How the Honkaroo game and the Mintcab Games website handle data: progress stays on your phone, ads come from Google AdMob, no accounts, no analytics of our own, no cookies.", path: site.routes.privacy }),
};

const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const GOOGLE_PARTNERS = "https://policies.google.com/technologies/partner-sites";
const GITHUB_PRIVACY = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";

const SECTIONS = [
  { id: "in-short", label: "In short" },
  { id: "who-we-are", label: "Who we are" },
  { id: "ads", label: "Ads from Google AdMob" },
  { id: "progress", label: "Your saved progress" },
  { id: "not-collected", label: "What we don’t collect" },
  { id: "children", label: "Children" },
  { id: "choices", label: "Your choices and rights" },
  { id: "website", label: "This website" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
] as const;

const SHORT = [
  { icon: PhoneIcon, text: "Your progress stays on your phone. Android’s backup can copy it to your own Google account; we never receive it." },
  { icon: PlayIcon, text: "Apart from Android’s backup of your progress, the only data that leaves the game goes to Google’s AdMob ad software: IDs such as your advertising ID, your IP address, how you use the game, and diagnostics. Google may share it with its advertising partners." },
  { icon: GearIcon, text: "Where Google’s consent form applies, you choose, and you can change your choice any time in the game’s Settings, under Privacy options." },
  { icon: EyeOffIcon, text: "No accounts, no analytics or crash reports of our own, no in-app purchases. This website has no cookies and no trackers." },
] as const;

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} rel="noreferrer">
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  const mail = <a href={`mailto:${site.email}?subject=${encodeURIComponent("Honkaroo privacy")}`}>{site.email}</a>;
  return (
    <>
      <SiteHeader current="privacy" />
      <main id="main">
        <PageTitle
          scene="privacy"
          title="Honkaroo privacy policy"
          meta={
            <>
              Effective: <time dateTime={site.privacyEffective.iso}>{site.privacyEffective.text}</time>
            </>
          }
          lead="For the Honkaroo game for Android and for this website. Written in plain words."
        />

        <div className="doc doc--lead-first">
          <Panel id="in-short" title="In short" className="doc__lead">
            <ul className="short-list">
              {SHORT.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <span className="short-list__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
              <li>
                <span className="short-list__icon" aria-hidden="true">
                  <MailIcon size={22} />
                </span>
                <span>Questions? Write to {mail}.</span>
              </li>
            </ul>
          </Panel>

          <aside className="doc__rail">
            <Contents items={SECTIONS} />
          </aside>

          <article className="paper doc__main prose" aria-label="The full policy">
            <h2 id="who-we-are">Who we are</h2>
            <p>
              Honkaroo is published by {site.publisher.name}. In this policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean {site.publisher.name}.
            </p>
            <p>
              This policy covers the Honkaroo app and this website. When you download Honkaroo from Google Play, Google handles that under its
              own terms and <Out href={GOOGLE_PRIVACY}>privacy policy</Out>.
            </p>

            <h2 id="ads">Ads from Google AdMob</h2>
            <p>
              Honkaroo shows ads from Google AdMob, a Google service: short videos you can choose to watch, and occasional ads between levels,
              after a win. Ads never interrupt a level. During a level, a video only plays if you choose to watch one. An optional video can
              give you extra hints, or extra bumps on a hard level.
            </p>
            <p>
              For advertising, analytics and fraud prevention, Google&rsquo;s ad software in the game automatically collects:
            </p>
            <ul>
              <li>
                identifiers: your phone&rsquo;s advertising ID, which you can reset or delete; the app set ID, which Android gives to apps
                from the same developer on your phone; and, if applicable, other identifiers related to accounts signed in on your phone;
              </li>
              <li>your IP address, which can be used to estimate your general location;</li>
              <li>how you interact with the game and its ads, such as app launches, taps and video views;</li>
              <li>
                diagnostic information about how the game and the ad software perform, such as crash logs, app launch time, hang rate and
                energy use;
              </li>
              <li>information about your phone, such as its model and Android version.</li>
            </ul>
            <p>
              This data is encrypted in transit. The ad software shares it with Google, and may also share it with Google&rsquo;s advertising
              partners. Where Google&rsquo;s consent form applies, the form lists those partners. Mintcab Games doesn&rsquo;t receive this
              data. Google uses it as described in its <Out href={GOOGLE_PRIVACY}>privacy policy</Out> and in{" "}
              <Out href={GOOGLE_PARTNERS}>How Google uses information from sites or apps that use our services</Out>.
            </p>
            <p>
              Whether ads are personalized depends on your choices. Where Google&rsquo;s consent form applies, for example in the European
              Economic Area, the United Kingdom and Switzerland, the game shows the form before your data is used for ads, and Google follows the choice
              you make there. You can change it any time:
            </p>
            <MenuPath label="Where to change your ad choice in the game" steps={["Honkaroo", "Settings", "Privacy options"]} />

            <h2 id="progress">Your saved progress</h2>
            <p>Your progress, stars and hints are saved on your phone.</p>
            <p>
              If Android&rsquo;s automatic backup is on, Android can copy them to your own Google account, so they can come back on a phone
              signed in to the same account. That backup is run by Google under its <Out href={GOOGLE_PRIVACY}>privacy policy</Out>; we never
              receive it. You can turn backup on or off in your phone&rsquo;s settings.
            </p>
            <p>To delete your progress, clear Honkaroo&rsquo;s data:</p>
            <MenuPath label="Where to clear Honkaroo's data" steps={["Settings", "Apps", "Honkaroo", "Storage", "Clear data"]} />
            <Note>
              <p>
                This permanently deletes your progress, stars and hints on that phone. Uninstalling isn&rsquo;t a reliable way to delete
                them, because Android backup may bring them back when you install Honkaroo again.
              </p>
            </Note>

            <h2 id="not-collected">What we don&rsquo;t collect</h2>
            <p>We run no server for Honkaroo, so nothing from the game reaches us. Apart from Google&rsquo;s ad software described above, the game has:</p>
            <ul>
              <li>no accounts and no login;</li>
              <li>no analytics of our own;</li>
              <li>no crash reporting of our own;</li>
              <li>no in-app purchases.</li>
            </ul>
            <p>We never receive personal data from the game, so we have none to sell.</p>

            <h2 id="children">Children</h2>
            <p>
              Honkaroo is made for players aged 13 and up. It is not directed at children under 13, and we don&rsquo;t knowingly collect
              their personal data. If you think a child under 13 has been playing, write to us and we&rsquo;ll explain how to clear the
              game&rsquo;s data and reset the phone&rsquo;s advertising ID.
            </p>

            <h2 id="choices">Your choices and rights</h2>
            <ul>
              <li>
                <strong>Change your ad choice:</strong> in the game&rsquo;s Settings, under Privacy options, where Google&rsquo;s consent form
                applies.
              </li>
              <li>
                <strong>Reset or delete your advertising ID:</strong> in your phone&rsquo;s settings, usually under Privacy, then Ads (on some
                phones: Google, then Ads).
              </li>
              <li>
                <strong>Delete your progress:</strong> clear Honkaroo&rsquo;s data, as shown above.
              </li>
              <li>
                <strong>Stop all data collection by the game:</strong> uninstall it.
              </li>
            </ul>
            <p>
              Because we hold no personal data about you, we have nothing to show you, correct or delete. For data Google holds about you,
              use Google&rsquo;s own tools, described in its <Out href={GOOGLE_PRIVACY}>privacy policy</Out>. Google&rsquo;s advertising partners
              have their own privacy policies, linked from the consent form where it applies. You can always write to us with a question. If
              you live in the European Economic Area, the United Kingdom or Switzerland, you also have the right to complain to your local
              data protection authority.
            </p>

            <h2 id="website">This website</h2>
            <p>
              This website has no cookies, no analytics and no trackers, and it loads nothing from other companies: even its fonts are
              served from the site itself.
            </p>
            <p>
              It is hosted on GitHub Pages. GitHub logs visitors&rsquo; IP addresses to keep the service secure, as described in{" "}
              <Out href={GITHUB_PRIVACY}>GitHub&rsquo;s privacy statement</Out>. We don&rsquo;t receive those logs.
            </p>

            <h2 id="changes">Changes to this policy</h2>
            <p>If the game or this website changes how data is handled, we&rsquo;ll update this page first and change the effective date at the top.</p>

            <h2 id="contact">Contact</h2>
            <p>
              Honkaroo is published by {site.publisher.name}.
              <br />
              Privacy contact: {mail}
            </p>
          </article>
        </div>

        <ClosingLawn title="Questions about privacy?" subject="Honkaroo privacy" text="Write to us. We’ll answer in plain words, like this page." />
      </main>
      <SiteFooter />
    </>
  );
}
