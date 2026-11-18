# News Article: Fifty-Six Rows in One Launch — What PixVerse V6's Full-Family Filing Reveals About Grid Design (English)

When a family arrives on the billing card all at once — seven lanes, four resolutions, two audio states, 56 priced rows — the grid becomes a design document. PixVerse V6's November filing shows three deliberate choices: audio promoted to a billing dimension instead of a price surcharge field, five lanes pinned to one identical sheet, and a "free dimensions" list longer than most families' priced ones.

---

### title
Fifty-Six Rows, Two Grids, Seven Lanes: Dissecting the PixVerse V6 Family Filing

### path
`pixverse-v6-family-filing-fifty-six-rows-dissected`

### description
PixVerse V6 arrived as a full family: seven lanes and 56 priced rows, with the audio switch promoted into a billing dimension and three fields priced at zero.

### keyword
PixVerse V6 pricing grid, PixVerse V6 Max credits, audio switch billing, AI video per-second pricing, PixVerse template pricing, multi reference video cost, FuseAI Tools

### content
(Full HTML for CMS `content` field.)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fifty-Six Rows, Two Grids, Seven Lanes: Dissecting the PixVerse V6 Family Filing</title>
    <meta name="description" content="PixVerse V6 arrived as a full family: seven lanes and 56 priced rows, with the audio switch promoted into a billing dimension and three fields priced at zero.">
    <link rel="canonical" href="https://www.fuseaitools.com/news/pixverse-v6-family-filing-fifty-six-rows-dissected">
</head>
<body style="margin:0;padding:0;background:#0b0c0f;background-image:radial-gradient(circle at 15% 0%, rgba(244,114,182,0.08) 0%, transparent 45%),radial-gradient(circle at 85% 100%, rgba(96,165,250,0.06) 0%, transparent 45%),linear-gradient(180deg, #151318 0%, #0b0c0f 100%);color:#d1d5db;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <article class="ai-model-comparison" itemscope itemtype="https://schema.org/Article" style="max-width:960px;margin:0 auto;padding:32px 20px 64px;">
        <header style="margin-bottom:40px;">
            <h1 itemprop="headline" style="font-size:2rem;line-height:1.25;color:#f9fafb;margin:0 0 16px;">Fifty-Six Rows, Two Grids, Seven Lanes: Dissecting the PixVerse V6 Family Filing</h1>
            <p style="color:#9ca3af;font-size:0.95rem;margin:0;">Published <time itemprop="datePublished" datetime="2026-11-18">November 18, 2026</time> · FuseAI Tools Editorial</p>
        </header>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Introduction: A Family Files Itself in One Day</h2>
            <p style="color:#d1d5db;">Most model launches reach the billing card one lane at a time. On November 16, PixVerse V6 arrived as a completed taxonomy: a new category carrying <strong style="color:#f9fafb;">seven models — five V6 lanes and two V6 Max lanes</strong> — each priced on an identical eight-step matrix of four resolutions times two audio states. Fifty-six rule rows describing one product surface, and the redundancy is the point: when <a href="https://www.fuseaitools.com/home/pixverse/v6-text-to-video" style="color:#f472b6;text-decoration:none;">text-to-video</a>, <a href="https://www.fuseaitools.com/home/pixverse/v6-image-to-video" style="color:#60a5fa;text-decoration:none;">image-to-video</a>, <a href="https://www.fuseaitools.com/home/pixverse/v6-transition" style="color:#34d399;text-decoration:none;">transition</a>, <a href="https://www.fuseaitools.com/home/pixverse/v6-extend" style="color:#fbbf24;text-decoration:none;">extend</a> and <a href="https://www.fuseaitools.com/home/pixverse/v6-reference-to-video" style="color:#f87171;text-decoration:none;">reference</a> all bill the same 6-through-30 credits a second, the grid is telling you the lanes are views of one engine, not five engines. Everything on the standing <strong style="color:#f9fafb;">Basic 82%, Pro 73%, Ultra 63%</strong> plan discounts multiplies over this structure without touching it. This piece reads the filing the way a schema review reads a migration: what the rows repeat, what they pair, and what they deliberately leave unpriced.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 1 — Audio Became a Scene Dimension, Not a Surcharge Field</h2>
            <p style="color:#d1d5db;">The structural decision most families fudge: V6 doesn't add a number when you flip the sound switch — it <em>selects a different row</em>. The audio toggle maps to the billing rule's scene key (<code>with_audio</code> / <code>no_audio</code>), so the eight steps per lane are really two parallel four-step ladders: silent 6/9/12/24 and audio 9/12/15/30 by rising resolution. Mechanically nothing about the total changes versus a surcharge formula — the deltas are a flat +3 through 720p and +6 at 1080p — but architecturally it means every audio state is individually addressable, individually auditable, and can be repriced per cell without touching its silent twin. It also means a quote is never ambiguous about sound state: the rate row itself records which one you bought. The <a href="https://www.fuseaitools.com/home/pixverse/max-text-to-video" style="color:#f472b6;text-decoration:none;">Max lanes</a> run the identical shape one tier up (9/12/15/30 silent, 12/15/21/36 audio), and its premium over V6 is deliberately uneven — 1.5× at 360p silent, 1.25× at 1080p silent, and the sheet's steepest audio jump, 720p at 15→21, a 40% step that reads like Max's selling point is sound at delivery resolution.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 2 — The Free List Is the Feature List</h2>
            <p style="color:#d1d5db;">Read the filing's negatives and the product appears. Three inputs are explicitly documented as <em>not affecting price</em>: aspect ratio, seed, and the multi-clip switch. Frame shape is free across all 56 rows — a 9:16 vertical short and a 16:9 widescreen cost the identical cell. Reproducibility is free: <a href="https://www.fuseaitools.com/home/pixverse/max-image-to-video" style="color:#60a5fa;text-decoration:none;">pinning a seed</a> to re-run a take costs what the first run cost, on V6 and Max alike. And multi-clip construction — chaining clips inside one job — is free as a flag, billed at duration rather than as a feature. Reference volume is likewise a capability, not a meter: the reference lane takes up to seven named assets (<code>@ref_name</code> syntax, subject or background typed) at the same per-second cell as a bare prompt. The one input that <em>does</em> stretch beyond the grid is contractual, not financial: the image lane's optional <code>template_id</code> effects presets change what your duration number means — the render follows the template's fixed length while the invoice still multiplies your submitted seconds, the filing's single most under-read row annotation.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 3 — Duration: a One-Second Floor Nobody Else Offers</h2>
            <p style="color:#d1d5db;">V6's slider runs <strong style="color:#f9fafb;">1 to 15 seconds</strong> — the only floor-at-one among the November video families, against 3–16 on Vidu Q4, 3–15 on Gemini Omni 1.2 and 3–20 on Kling 4.0 Flash. With per-second billing that turns into a real product: a one-second 360p test costs 6 credits, the cheapest legal video job any of the new families will quote, and the natural unit for prompt and seed iteration before a lane earns its 1080p budget. The extend lane completes the picture in the family's chosen philosophy: quality is <em>declared</em> on the form and passed straight through — unlike Omni's extend, which reverse-looks the rate up from the source video's stored resolution and dead-ends at 1080p — so a V6 continuation at 1080p is orderable at 24/30, and the vendor-required seed rides along for free. Seven lanes, one duration contract, one grid each: the filing is unusually honest about treating generation, editing and continuation as the same thing at different inputs.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">The Grid as an Invoice: One 8-Second 720p Silent Clip, Seven Lanes</h2>
            <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:0.92rem;">
                <thead>
                    <tr style="background:#1f2937;">
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:left;">Lane (8 s, 720p silent)</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Credits / s</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">8-second job</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 text-to-video</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">12</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">96</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 image-to-video (template-capable)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">12</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">96</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 transition (first + last frame)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">12</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">96</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 extend (declared quality)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">12</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">96</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 reference-to-video (≤7 assets)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">12</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">96</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 Max text-to-video</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">15</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">V6 Max image-to-video (single image)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">15</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                    </tr>
                    <tr style="background:#1f2937;">
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;">TOTAL (seven lanes)</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">90</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">720</td>
                    </tr>
                </tbody>
            </table>
            <p style="color:#d1d5db;margin-top:16px;">Five identical rows and two identical rows — the invoice version of the filing's thesis that lanes are not prices. Running the same shot through all seven costs <strong style="color:#f9fafb;">720 credits at list, 453.6 after Ultra's 63%</strong>, and the whole spread between the cheapest and priciest lane is 24 credits on an eight-second clip. When a family files like this, lane choice is a quality decision with a 1.5× ceiling on its band, not a budget decision — which is exactly what the repeated V6 sheet across forty of the 56 rows is designed to communicate.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Action Checklist: Working the New Grid</h2>
            <ul style="color:#d1d5db;padding-left:24px;line-height:1.9;">
                <li>Iterate at the floor: one-second, 360-pixel prompt and seed probes cost 6 credits a try — cheaper than one bad second of anyone else's 3-second minimum.</li>
                <li>Treat audio as a resolution trade: +3 a second buys V6 sound through 720p, while the same +3 buys only 360p→540p of silent pixels; decide which axis your delivery actually needs.</li>
                <li>Put the odd cell on your radar: Max 720p with audio jumps 15→21, a 40% premium — if you're paying Max rates for 720p sound, verify the shot needs the Max engine and not just the louder toggle.</li>
                <li>On template jobs, sync the duration slider to the preset's fixed length before submitting — the invoice follows your number, not the render's.</li>
                <li>Budget reference work by seconds, not assets: seven named references cost the same cell as none, so art-direction density is free leverage inside a fixed clip length.</li>
            </ul>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">FAQ</h2>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Why does one family need 56 price rows?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Because the grid is stored per model: seven lanes × four resolutions × two audio states = 56 rules, even though only two distinct sheets exist (V6's 6–30 and Max's 9–36 per second). The repetition is deliberate redundancy — it lets any single cell be audited or repriced without disturbing its twins, and it records the audio state on the rate row itself rather than in a surcharge formula.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Is V6 Max a fixed multiplier over V6?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">No — the premium varies by cell. Silent steps run 1.5× at 360p (6→9), 1.33× at 540p, 1.25× at 720p and 1080p (24→30); audio steps run 1.33×, 1.25×, 1.4× and 1.2×. The steepest audio jump is 720p (15→21), while the largest absolute premium, +6 a second, is shared by the 720p audio and both 1080p steps — which suggests Max is positioned hardest exactly where social-format sound work lives.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: What inputs never change a V6 bill?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Three are documented as non-pricing: aspect ratio (any frame shape, same cell), seed (rerolls and reproducibility cost the original rate), and the multi-clip switch (chained clips inside a job bill through duration, not as a feature). Reference count behaves the same way — up to seven named assets stay inside the chosen cell. Only resolution, audio state and seconds move the total.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: How is V6's extend lane different from Omni's?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">By philosophy of who sets the rate. V6 extend takes quality from your form and passes it to the vendor as declared — a 1080p continuation is simply orderable at the 24/30 cells, with seed required by the vendor but never priced. Omni's extend inherits quality by reverse-looking up the source video's stored rate row, which caps continuations at 720p: its grid has no 1080p or 4K extend row to find.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: What does the one-second minimum actually save?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">It converts iteration cost into probe cost: a 360p silent second is 6 list credits (about 3.8 at Ultra), so a full prompt-and-seed sweep of ten attempts lands near 60 credits — under one second of Kling 4.0 Flash's 66-credit 1080p take. Every family on the November card starts its slider at 3 except V6; that single rung of difference is a workflow statement about how most video work should actually begin.</p></div>
            </div>
        </section>

        <section itemprop="articleSection" style="margin-bottom:0;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Closing: Filings Are Arguments</h2>
            <p style="color:#d1d5db;">Fifty-six rows is an argument that lanes are one engine, that sound is a state and not a toll, and that frame shape, seeds and clip-chaining aren't billable events. Whether or not the vendor intended the rhetoric, the practical reading for buyers is unusually clean: <strong style="color:#f9fafb;">on this family you can only be surprised by resolution, audio and seconds</strong> — every other knob on the form is documented scenery. Price your pipelines by those three and the rest of the grid is navigation. PixVerse V6 and V6 Max, all seven lanes and their full 8-step sheets, bill live on FuseAITools.</p>
        </section>
    </article>
</body>
</html>
```
