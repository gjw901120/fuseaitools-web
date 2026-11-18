# News Article: Extension Lanes Don't Discount Anything — They Sell Seamlessness, and One Family Won't Sell It at 1080p at All (English)

PixVerse V6 and Gemini Omni 1.2 both ship extend lanes, and both bill the continuation at precisely the parent render's per-second rate — no discount, no penalty. What the two families disagree on is who decides the rate: PixVerse takes the resolution from your frontend form, while Omni reverse-looks it up from the source video you rendered days ago, which means a 1080p master has no extend price at all. Continuation is a render-time decision wearing an edit-time costume.

---

### title
The Extend Trap: Continuation Bills the Same Rate — Until the Source Resolution Says Otherwise

### path
`the-extend-trap-planning-continuation-before-the-render`

### description
Extend lanes bill differently from the renders they continue: Omni prices by the source's stored resolution, and 1080p masters have no extend price at all.

### keyword
Gemini Omni extend pricing, PixVerse V6 extend, AI video continuation cost, source resolution billing, Kling 4.0 Flash duration, extend vs re-render, FuseAI Tools

### content
(Full HTML for CMS `content` field.)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Extend Trap: Continuation Bills the Same Rate — Until the Source Resolution Says Otherwise</title>
    <meta name="description" content="Extend lanes bill differently from the renders they continue: Omni prices by the source's stored resolution, and 1080p masters have no extend price at all.">
    <link rel="canonical" href="https://www.fuseaitools.com/news/the-extend-trap-planning-continuation-before-the-render">
</head>
<body style="margin:0;padding:0;background:#0b0c0f;background-image:radial-gradient(circle at 15% 0%, rgba(96,165,250,0.07) 0%, transparent 45%),radial-gradient(circle at 85% 100%, rgba(52,211,153,0.06) 0%, transparent 45%),linear-gradient(180deg, #151318 0%, #0b0c0f 100%);color:#d1d5db;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <article class="ai-model-comparison" itemscope itemtype="https://schema.org/Article" style="max-width:960px;margin:0 auto;padding:32px 20px 64px;">
        <header style="margin-bottom:40px;">
            <h1 itemprop="headline" style="font-size:2rem;line-height:1.25;color:#f9fafb;margin:0 0 16px;">The Extend Trap: Continuation Bills the Same Rate — Until the Source Resolution Says Otherwise</h1>
            <p style="color:#9ca3af;font-size:0.95rem;margin:0;">Published <time itemprop="datePublished" datetime="2026-11-18">November 18, 2026</time> · FuseAI Tools Editorial</p>
        </header>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Introduction: The Lane Everyone Prices Wrong</h2>
            <p style="color:#d1d5db;">Every generation cap on the card — 15 seconds on <a href="https://www.fuseaitools.com/home/gemini-omni/1-2" style="color:#60a5fa;text-decoration:none;">Gemini Omni 1.2</a> and <a href="https://www.fuseaitools.com/home/pixverse/v6-text-to-video" style="color:#f472b6;text-decoration:none;">PixVerse V6</a>, 16 on Vidu Q4 — creates demand for a second bite: the extend lane, which continues an existing clip. Teams budget for it the way they budget for bulk discounts, and the card does not agree. This piece prices what continuation actually costs on the two November families that sell it, and the one structural trap hidden inside the billing mechanic: <strong style="color:#f9fafb;">on Omni, an extension inherits its price per second from the resolution of a video you already rendered</strong>, and 1080p and 4K masters have no extension price at any rate. The standing <strong style="color:#f9fafb;">Basic 82%, Pro 73%, Ultra 63%</strong> plan discounts apply to all of it, and change none of the structure.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 1 — Extension Is Not Cheaper: The Rate Is the Parent's Rate</h2>
            <p style="color:#d1d5db;">Start with the myth. Omni 1.2's core grid bills 9/15/18/39 credits a second by resolution; its <a href="https://www.fuseaitools.com/home/gemini-omni/extend" style="color:#34d399;text-decoration:none;">extend lane</a> bills <strong style="color:#f9fafb;">the same 9 and 15</strong> on the two resolutions it supports. V6's extend lane bills the same grid as its text and image siblings — <strong style="color:#f9fafb;">6/9 through 24/30 by resolution and audio</strong> — while the two Max lanes carry their own higher one. Do the 20-second arithmetic on a 720p silent Omni piece: a 15-second core render is 225 credits, a 5-second extension is 75, total 300 — exactly 20 × 15, the flat rate as if the cap didn't exist. <strong style="color:#f9fafb;">Extension buys continuity at par value, never a discount.</strong> What you're paying the same money for is the model's own memory: motion, framing and subject carried across the seam instead of restarted.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 2 — Two Philosophies: Declared Quality vs Inherited Quality</h2>
            <p style="color:#d1d5db;">Here the families split. V6's extend lane takes <em>quality from your frontend form</em>: you state the resolution, you pay that row, like any other job. Omni's extend takes <em>quality from the past</em>: the platform resolves the source task's stored pricing rule to find what resolution the original really was, and bills that row — for you that means the form asks nothing, promises nothing, and two of the four master resolutions simply have no row to find. The same philosophical choice decides the failure mode: declared quality can be wrong about your footage; inherited quality can be right about a dead end. On this card, inheritance is the one that throws <strong style="color:#f9fafb;">MODEL_IS_NOT_SUPPORT</strong> — silently converting an editorial plan into a rendering-policy problem.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 3 — The Dead Zone: 1080p and 4K Are Terminal Masters</h2>
            <p style="color:#d1d5db;">A 4K Omni master bills 39 a second and looks like the premium choice until the edit asks for six more seconds. There is no way to buy them: the extend grid stops at 720p — 9 and 15 credits a second exist there and nowhere above — so the 585-credit 15-second 4K clip is <em>final at 15 seconds</em>. The workarounds all cost the thing they save: re-render the whole 20 seconds at 720p and lose the ceiling, render a second 5-second 1080p core job and stitch two invoices plus one seam, or move the shot to <a href="https://www.fuseaitools.com/home/kling/4-0-flash-keyframe-to-video" style="color:#f87171;text-decoration:none;">Kling 4.0 Flash</a>, whose entire premium — <strong style="color:#f9fafb;">45 a second for a single unbroken 20-second take</strong> — is this dead zone monetized. The card is not subtle: on Omni, 1080p and 4K are <strong style="color:#f9fafb;">terminal resolutions</strong>, priced as finished things.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 4 — The Duration Field Means Something Different Here</h2>
            <p style="color:#d1d5db;">On core lanes, duration is the length of the thing you get. On <a href="https://www.fuseaitools.com/home/pixverse/v6-extend" style="color:#f472b6;text-decoration:none;">extend lanes</a> it's the length of the <em>addition</em>: Omni accepts 3–10 on an extension — so a single hop takes a 15-second master to at most 25, and the bill is 3–10 seconds at the inherited rate, not the final clip's full length. Chaining is where economics get existential: each hop re-rates against the new source, and on Omni every hop after the first is still priced as if the pipeline had never upscaled — a 720p original locks 15 a second for the whole genealogy. <a href="https://www.fuseaitools.com/home/vidu/q4-reference-to-video" style="color:#60a5fa;text-decoration:none;">Vidu Q4</a>, note, ships no extend lane at all: its 16-second cap is the hard word.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">The 20-Second Question, Priced Four Ways</h2>
            <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:0.92rem;">
                <thead>
                    <tr style="background:#1f2937;">
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:left;">Path to 20 s at 720p</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Jobs</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Billed seconds</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Credits</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Omni 1.2: 15 s core + 5 s extend</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">2</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">20</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">300</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Omni 1.2: 15 s core + fresh 5 s render, stitched</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">2</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">20</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">300</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 silent: 15 s core + 5 s extend</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">2</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">20</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">240</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Kling 4.0 Flash: one 20 s keyframe take</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">1</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">20</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">900</td>
                    </tr>
                    <tr style="background:#1f2937;">
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;">TOTAL (all four paths)</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">7</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">80</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">1,740</td>
                    </tr>
                </tbody>
            </table>
            <p style="color:#d1d5db;margin-top:16px;">Two readings, both true. Rows one and two are the same price — <strong style="color:#f9fafb;">the extension market sells seamlessness for free and charges you only for seconds</strong> — so on Omni you take the extend lane every time the model is allowed to remember. Row four is the dead zone's mirror price: 900 credits, three times the stitched total, for one job, no seam, and a vendor who has promised nothing at 1080p. Budget accordingly: the question is never "is extension worth it?" but "was my master made at an extendable resolution?"</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Pitfalls: Five Ways to Get Extension Wrong</h2>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Budgeting continuation as a discount tier.</strong> Both families bill extension at the parent rate; the only cheaper "continuation" on the card is not rendering the extra seconds at all.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Masters-first, extends-later pipelines.</strong> On Omni the extension rate is fixed by the master's stored resolution — a 1080p idea made at 1080p is a 15-second idea, permanently. Decide "extendable or terminal" before the first render, not after the cut.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Reading extend duration as final length.</strong> 3–10 on the form means 3–10 <em>added</em> seconds: a 15-second master plus a 10-second extension is a 25-second clip billed for ten.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Assuming every family continues at all.</strong> Vidu Q4 stops at 16; Kling's answer to time is Flash's single 20-second take, not an extension lane. A shot list that implies continuation has already picked its family.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Chaining hops without re-checking the rate.</strong> Each extension prices against its own source; multi-hop stories can quietly lock a whole sequence to a first-render decision made weeks earlier.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Action Checklist: Continuation-Aware Rendering</h2>
            <ul style="color:#d1d5db;padding-left:24px;line-height:1.9;">
                <li>Tag every shot at storyboarding time: TERMINAL (final cut length ≤ cap, render at best resolution) or OPEN (may extend, render ≤ 720p on Omni).</li>
                <li>Take the extend lane whenever it exists — same credits, fewer seams, and the model's own motion memory instead of a fresh render's amnesia.</li>
                <li>For >15-second ambitions at the top of a resolution ladder, price Kling Flash's single take (45–66 a second) against a stitched 720p pipeline before defaulting to either.</li>
                <li>On V6, use the declared-quality contract to your advantage: extend pricing is yours to choose at order time, so 1080p continuations are sellable, not dead ends.</li>
                <li>Write the master's resolution into the shot's filename — on inherited-rate families, the archive <em>is</em> the price list.</li>
            </ul>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">FAQ</h2>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Is extending a clip cheaper than rendering the extra seconds fresh?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">No — identical. A 5-second extension on a 720p Gemini Omni master bills 75 credits, exactly what a fresh 5-second core render bills (both are 5 × 15). Extension buys the model's continuity across the seam at par value; the savings are editorial, not financial.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Why can't I extend my 4K Omni clip?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Because the extend grid carries only two rows — 9 credits a second for 360p sources and 15 for 720p — and the rate is looked up from the source video's stored resolution, not chosen on the form. A 1080p or 4K master finds no row and the task fails with MODEL_IS_NOT_SUPPORT before credits freeze. 4K on that family is a finishing resolution, not a continuing one.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Does PixVerse charge extension differently?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Same seconds, different contract. V6's extend lane bills the shared family grid — 6 to 30 credits a second by resolution and audio state — but the resolution comes from your form, not from the source file's history, so an extension at 1080p is priceable and orderable. That declared-quality choice is the structural difference between the two November extend lanes.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: How long can one Omni sequence get through chaining?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Each hop adds 3–10 seconds to its source at the inherited per-second rate, so a 720p master extended three times at ten seconds each reaches 45 seconds for 45 × 15 = 675 list credits — the flat rate all the way up. The practical limits are the model's coherence and your tolerance for compounding artifacts, both of which arrive long before the billing table objects.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: When is Kling Flash the right answer instead of extending?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">When the shot must be one unbroken take and 15 seconds won't hold it: Flash renders up to 20 seconds as a single job at 45 a second at 720p (900 list, about 567 after Ultra's 63% discount). You pay 3× a stitched Omni pipeline for one invoice, zero seams and no continuation policy — which is precisely what the premium is selling.</p></div>
            </div>
        </section>

        <section itemprop="articleSection" style="margin-bottom:0;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Closing: The Meter Remembers What the Edit Forgot</h2>
            <p style="color:#d1d5db;">Extension lanes are the card's clearest lesson in inherited pricing: the past tense of your render history is the present tense of your bill. On V6 you still hold the pen — declare the quality, pay the row; on Omni <strong style="color:#f9fafb;">the master you finished last week is quoting you today</strong>, and 1080p masters quote nothing because nothing is for sale. Make continuation a storyboard column and the trap stops springing. Both extend lanes, all four core resolutions and the Flash alternative bill live on FuseAITools.</p>
        </section>
    </article>
</body>
</html>
```
