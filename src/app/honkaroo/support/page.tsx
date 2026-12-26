import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ClosingLawn, Contents, MenuPath, Note, PageTitle, Panel } from "@/components/DocPage";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { share } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Honkaroo support",
  description: "Answers about Honkaroo: saved progress, how to reset it, ads and ad choices, playing offline, settings, and how to reach Mintcab Games.",
  alternates: { canonical: site.routes.support },
  ...share("honkaroo", { title: "Honkaroo support", description: "Answers about Honkaroo: saved progress, how to reset it, ads and ad choices, playing offline, settings, and how to reach Mintcab Games.", path: site.routes.support }),
};

const GROUPS = [
  { id: "progress", label: "Your progress" },
  { id: "ads", label: "Ads and privacy" },
  { id: "playing", label: "Playing" },
  { id: "settings", label: "Settings and accessibility" },
] as const;

function Q({ id, q, children }: { id: string; q: string; children: ReactNode }) {
  return (
    <div className="faq__item" id={id}>
      <h3 className="faq__q">{q}</h3>
      <div className="faq__a prose">{children}</div>
    </div>
  );
}

export default function SupportPage() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("Honkaroo support")}`;
  return (
    <>
      <SiteHeader current="support" />
      <main id="main">
        <PageTitle
          scene="support"
          title="Honkaroo support"
          lead={
            <>
              Answers to the questions players ask most. Can&rsquo;t find yours? Write to <a href={mail}>{site.email}</a>.
            </>
          }
        />

        <div className="doc">
          <aside className="doc__rail">
            <Contents items={GROUPS} />
          </aside>

          <div className="doc__main">
            <Panel id="progress" title="Your progress">
              <div className="faq">
                <Q id="where-saved" q="Where is my progress saved?">
                  <p>
                    On your phone. Android&rsquo;s automatic backup can also copy it to your own Google account. There&rsquo;s no Honkaroo
                    account and no server of ours, so we never receive your progress.
                  </p>
                </Q>
                <Q id="new-phone" q="I got a new phone. Will my progress come back?">
                  <p>
                    It can. If Android backup is on, your progress can come back when you install Honkaroo on a phone signed in to the same
                    Google account. Backups are run by Android and Google, not by us, so we can&rsquo;t move or restore progress for you.
                  </p>
                </Q>
                <Q id="reset" q="How do I reset my progress?">
                  <p>There&rsquo;s no reset button in the game. To start over, clear Honkaroo&rsquo;s data in your phone&rsquo;s settings:</p>
                  <MenuPath label="Where to clear Honkaroo's data" steps={["Settings", "Apps", "Honkaroo", "Storage", "Clear data"]} />
                  <p className="faq__aside">The names can differ a little from phone to phone.</p>
                  <Note>
                    <p>Clearing data permanently deletes your progress, stars and hints on that phone. It can&rsquo;t be undone.</p>
                  </Note>
                  <p>
                    Uninstalling isn&rsquo;t a reliable reset: Android backup may bring your progress back when you install Honkaroo again.
                  </p>
                </Q>
              </div>
            </Panel>

            <Panel id="ads" title="Ads and privacy">
              <div className="faq">
                <Q id="why-ads" q="Why are there ads?">
                  <p>
                    Ads keep Honkaroo free to play. Want an extra hint? Watch a short video, only if you want to. Other ads only appear
                    between levels, never during one.
                  </p>
                </Q>
                <Q id="ad-choices" q="How do I change my ad choices?">
                  <p>
                    If Google&rsquo;s consent form applies where you live, open Settings in the game and tap <strong>Privacy options</strong>.
                    The form opens again, and you can change your choice.
                  </p>
                  <p>
                    On any Android phone you can also delete or reset your advertising ID in your phone&rsquo;s settings, usually under
                    Privacy, then Ads (on some phones: Google, then Ads).
                  </p>
                </Q>
                <Q id="data" q="Does Honkaroo collect my data?">
                  <p>
                    We don&rsquo;t. Honkaroo has no accounts, no server of ours, and no analytics or crash reporting of our own. The ads
                    come from Google AdMob, which collects your advertising ID, how you use the game and some device data, and may share it
                    with Google&rsquo;s advertising partners. The{" "}
                    <a href={site.routes.privacy}>privacy policy</a> explains it in plain words.
                  </p>
                </Q>
              </div>
            </Panel>

            <Panel id="playing" title="Playing">
              <div className="faq">
                <Q id="offline" q="Does Honkaroo work offline?">
                  <p>
                    Yes, you can play without an internet connection. All optional videos, for extra hints and extra bumps, need one, and
                    their buttons are hidden when no video is available.
                  </p>
                </Q>
                <Q id="stuck" q="I’m stuck on a level. What can I do?">
                  <p>
                    There&rsquo;s no timer, so take your time. Tap the gold hint button at the bottom of the screen, and the car to move next
                    lights up. You can restart a level any time with the round restart button at the top.
                  </p>
                  <p>Hard levels have a bump limit, shown on the bump counter, so look before you tap.</p>
                </Q>
                <Q id="stars" q="What do the stars mean?">
                  <p>
                    Clear a level with no bumps for <strong>Perfect</strong> and three stars. One or two bumps earn <strong>Great</strong> and
                    two stars, and three or more earn <strong>Cleared</strong> and one star.
                  </p>
                </Q>
                <Q id="release" q="When can I get Honkaroo?">
                  <p>
                    Honkaroo is coming soon to Google Play. Until then, you can <a href={site.routes.honkaroo}>play a level</a> right here in
                    your browser.
                  </p>
                </Q>
              </div>
            </Panel>

            <Panel id="settings" title="Settings and accessibility">
              <div className="faq">
                <Q id="settings-list" q="What can I change in Settings?">
                  <p>Tap the gear at the top right of the home screen. Settings has:</p>
                  <ul>
                    <li>
                      <strong>Music</strong> and <strong>Sound effects</strong> sliders, to set each volume.
                    </li>
                    <li>
                      A <strong>Vibration</strong> switch.
                    </li>
                    <li>
                      A <strong>Privacy policy</strong> button, which opens our <a href={site.routes.privacy}>privacy policy</a>.
                    </li>
                  </ul>
                  <p>And these accessibility switches:</p>
                  <ul>
                    <li>
                      <strong>Arrows on cars</strong> shows which way each car drives. It&rsquo;s on to start with.
                    </li>
                    <li>
                      <strong>Colorblind symbols</strong> adds a symbol to each car&rsquo;s roof. It&rsquo;s off to start with.
                    </li>
                    <li>
                      <strong>Reduce motion</strong> stops the wobble and shake, shortens the confetti, and keeps the home screen still.
                    </li>
                  </ul>
                  <p>Where Google&rsquo;s consent form applies, Settings also has the Privacy options button.</p>
                </Q>
                <Q id="colors" q="Do I need to tell colors apart to play?">
                  <p>No. A car&rsquo;s color never changes how it plays: every car simply drives the way it faces.</p>
                </Q>
              </div>
            </Panel>
          </div>
        </div>

        <ClosingLawn
          title="Still stuck?"
          subject="Honkaroo support"
          text="Write to us. Please tell us your phone model, your Android version, the level you’re on, and what happened."
        />
      </main>
      <SiteFooter />
    </>
  );
}
