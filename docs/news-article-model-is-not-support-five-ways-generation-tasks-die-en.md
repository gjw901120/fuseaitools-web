# News Article: MODEL_IS_NOT_SUPPORT Is Only One of Four Doors — How November's New Models Refuse Work, and What Each Refusal Costs (English)

Every generation task on FuseAITools freezes its credits before the model ever sees the prompt — but a task can die at four different gates and one gate that never announces itself. The models shipped across October and November 2026 demonstrate all five refusal mechanics live: a DTO whitelist, a pricing no-match, a source-video reverse lookup, a vendor decline with refund, and a silent duration mismatch that bills anyway. Every mechanism below is from the live billing tables and service code notes.

---

### title
MODEL_IS_NOT_SUPPORT and Four Other Endings: The Refusal Mechanics of the New Video Models

### path
`model-is-not-support-five-ways-generation-tasks-die`

### description
A DTO whitelist, a pricing no-match, a vendor decline, a silent template mismatch: the November models refuse in five ways — and only one of them bills.

### keyword
MODEL_IS_NOT_SUPPORT error, Seedream 5.5 layer size limit, Gemini Omni extend resolution, Kling 4.0 Flash 1080p refund, PixVerse template_id billing, AI video task failure, FuseAI Tools

### content
(Full HTML for CMS `content` field.)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MODEL_IS_NOT_SUPPORT and Four Other Endings: The Refusal Mechanics of the New Video Models</title>
    <meta name="description" content="A DTO whitelist, a pricing no-match, a vendor decline, a silent template mismatch: the November models refuse in five ways — and only one of them bills.">
    <link rel="canonical" href="https://www.fuseaitools.com/news/model-is-not-support-five-ways-generation-tasks-die">
</head>
<body style="margin:0;padding:0;background:#0b0c0f;background-image:radial-gradient(circle at 15% 0%, rgba(248,113,113,0.07) 0%, transparent 45%),radial-gradient(circle at 85% 100%, rgba(96,165,250,0.06) 0%, transparent 45%),linear-gradient(180deg, #151318 0%, #0b0c0f 100%);color:#d1d5db;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <article class="ai-model-comparison" itemscope itemtype="https://schema.org/Article" style="max-width:960px;margin:0 auto;padding:32px 20px 64px;">
        <header style="margin-bottom:40px;">
            <h1 itemprop="headline" style="font-size:2rem;line-height:1.25;color:#f9fafb;margin:0 0 16px;">MODEL_IS_NOT_SUPPORT and Four Other Endings: The Refusal Mechanics of the New Video Models</h1>
            <p style="color:#9ca3af;font-size:0.95rem;margin:0;">Published <time itemprop="datePublished" datetime="2026-11-18">November 18, 2026</time> · FuseAI Tools Editorial</p>
        </header>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Introduction: The Freeze Happens First, Then the Interrogation</h2>
            <p style="color:#d1d5db;">Billing on this platform runs on a freeze-then-settle clock: the moment a request is filed, <strong style="color:#f9fafb;">credits are computed and frozen</strong>; a successful callback spends the freeze, a failed one thaws it back. What that means in practice is that "did my job fail?" and "did my credits fail?" are two separate questions with five different answers on the models shipped this month. Three of the five refusal gates are genuinely free — the job dies before a credit moves. One dies expensive and comes back whole. And one never dies at all, which is the problem. This piece walks each gate with the exact November models that demonstrate it; list credits throughout, with the standing <strong style="color:#f9fafb;">Basic 82%, Pro 73%, Ultra 63%</strong> plan discounts applying to whatever actually bills.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Gate 1 — The DTO Whitelist: Rejected at the Door</h2>
            <p style="color:#d1d5db;">The cheapest death is at request validation, before billing is consulted. <a href="https://www.fuseaitools.com/home/seedream/5-5-layer-decomposition" style="color:#f472b6;text-decoration:none;">Seedream 5.5 layer decomposition</a> sizes accept <strong style="color:#f9fafb;">1K, 1.5K and 2K only — auto is refused</strong>, because on a decomposition job an automatic size makes the cost unknowable before the freeze, and the card refuses to guess: 6, 6 and 12 credits per image on the three rungs. The same whitelist logic killed a 1080p row on Grok's video-1.5 preview before it ever got a price. The tell is an instant parameter error; nothing is frozen, nothing is refunded, because nothing happened. Design consequence: on every gated model, <em>the required fields exist because free variants of them have unpredictable cost</em>.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Gate 2 — The Pricing No-Match: MODEL_IS_NOT_SUPPORT Proper</h2>
            <p style="color:#d1d5db;">Pass validation and you reach the rule table, where every job must find its row — model, duration, quality, scene — or throw <strong style="color:#f9fafb;">MODEL_IS_NOT_SUPPORT</strong>. Two November patterns produce this. <a href="https://www.fuseaitools.com/home/gemini-omni/extend" style="color:#60a5fa;text-decoration:none;">Gemini Omni extend</a> prices only its 360p (9 a second) and 720p (15) rows: ask it to continue a clip and the resolution is <em>inherited by reverse lookup</em> — task_id to pricing rule to quality — so extending a 1080p or 4K source finds no row and dies here, even though every input you sent was legal. <a href="https://www.fuseaitools.com/home/grok/upscale" style="color:#fbbf24;text-decoration:none;">Grok upscale</a> is the explicit version: exactly three legal (source → target) combinations are on the card, and the frontend locks the dropdowns to them — a 720p source may only go to 1080p, and a 1080p source may not upscale at all. No credits move: the freeze computation itself is what refused you.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Gate 3 — The Vendor Decline: Expensive Death, Full Resurrection</h2>
            <p style="color:#d1d5db;">Some requests clear both platform gates and are rejected downstream by the model vendor itself — and the platform's newest flagship is a deliberate specimen of this ending. <a href="https://www.fuseaitools.com/home/kling/4-0-flash-keyframe-to-video" style="color:#f87171;text-decoration:none;">Kling 4.0 Flash</a> bills 45 a second at 720p and <strong style="color:#f9fafb;">66 at 1080p — a row the vendor's own documentation does not list</strong>; the card carries it as an extension of the user-specified tier. A 10-second 1080p order freezes 660 credits, the vendor may simply decline it, the task fails, and <strong style="color:#f9fafb;">the 660 thaws back whole</strong>. The money is fully safe and the schedule is not: the failure arrives after queue time, at vendor hours, not at validation speed. This is the gate that separates "did I lose credits?" from "did I lose the afternoon?"</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Gate 4 — The Silent One: template_id and the Bill That Matches Nothing</h2>
            <p style="color:#d1d5db;">The fifth failure has no error code. On <a href="https://www.fuseaitools.com/home/pixverse/v6-image-to-video" style="color:#f472b6;text-decoration:none;">PixVerse V6 image-to-video</a>, passing a <strong style="color:#f9fafb;">template_id makes the vendor render the template's fixed duration — your duration field is not forwarded — but billing still multiplies the per-second rate by the duration your frontend selected</strong>. Nothing fails: you pay 12 a second for the 10 seconds you ordered and receive the template's own cut, whatever length that is. Every other gate in this article protects the wallet and threatens the deadline; this one protects neither measurement, and it is the only November refusal-mechanic that actually spends credits. It isn't a bug — it's an invoice clock and a production clock that were never wired to each other.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">The Five Gates as a Ledger: One Attempt Each</h2>
            <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:0.92rem;">
                <thead>
                    <tr style="background:#1f2937;">
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:left;">Gate (example attempt)</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Job at list</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Credits frozen</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Credits spent</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">1 · Seedream 5.5 layer, 2K with size=auto</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">12</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">0</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">0</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">2 · Omni extend, 5 s from a 1080p source</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">75</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">0</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">0</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">3 · Kling Flash, 10 s at 1080p, vendor declines</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">660</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">660</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">0</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">4 · PixVerse V6, 10 s 720p, template_id attached</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">5 · Control: same V6 job, no template, succeeds</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                    </tr>
                    <tr style="background:#1f2937;">
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;">TOTAL (all five attempts)</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">987</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">900</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">240</td>
                    </tr>
                </tbody>
            </table>
            <p style="color:#d1d5db;margin-top:16px;">The shape of the ledger is the article: <strong style="color:#f9fafb;">four of five rows are failures, and only the vendor-decline row ever froze anything — yet the template row is the only failure that spent</strong>. The 75 in gate 2 is the price the job <em>would</em> have carried at the 720p extend rate; it never existed as a rule for a 1080p source, which is precisely why no-match throws. Failure cost is measured in hours, not credits — except at gate 4, where it's measured in both.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Pitfalls: Five Ways Teams Misread Refusals</h2>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Treating MODEL_IS_NOT_SUPPORT as "the model is broken."</strong> On <a href="https://www.fuseaitools.com/home/gemini-omni/1-2" style="color:#60a5fa;text-decoration:none;">Omni extend</a> it usually means your <em>source</em> carries an unpriceable resolution — the input you can't see in the form, inherited by lookup, is the illegal one.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Scheduling vendor-declinable rows against deadlines.</strong> Flash 1080p refunds in full and in late-arriving full: budget the 720p row at 45 and treat 66 as refund-or-surprise, never as the delivery path.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Assuming a parameter error cost something.</strong> Whitelist deaths at gate 1 are free; retry immediately with a legal value. Only jobs that reached a freeze can leave money behind — and only successful ones do.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Forcing resolution compatibility between generations.</strong> A 4K Omni clip extends at no price because none exists; the pipeline answer is to render extendable shots at 720p in the first place, or finish at 1080p and accept stitching.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Trusting the duration field when a template is attached.</strong> On V6, template_id overrides what the vendor produces while your duration still drives what you're charged — the one gate where the invoice and the artifact legitimately disagree.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Action Checklist: Failing Cheaply on Purpose</h2>
            <ul style="color:#d1d5db;padding-left:24px;line-height:1.9;">
                <li>Read the gate from the latency: instant parameter error = whitelist (free), instant MODEL_IS_NOT_SUPPORT = pricing no-match (free), late failure after queueing = vendor decline (refunded), no failure at all = check the artifact against the invoice.</li>
                <li>Before extending any clip, check the source's stored resolution — 1080p and 4K Omni sources have no extend row and never will at these rates.</li>
                <li>Never order Seedream layer decomposition with implicit sizing: pick 1K, 1.5K or 2K explicitly; the 6/6/12 ladder only exists for the three named rungs.</li>
                <li>Put a second, priceable render (Flash 720p, Omni 30/s silent) in the schedule beside every Flash 1080p attempt the deadline can't lose.</li>
                <li>When template_id is in play, read the template's duration first and set your billing duration field to match it — the meter follows the form, not the film.</li>
            </ul>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">FAQ</h2>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: What does MODEL_IS_NOT_SUPPORT actually mean?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Your request passed field validation but no billing rule matches its dimensions — typically a resolution the card doesn't price. On Gemini Omni extend it fires when the <em>source video</em> is 1080p or 4K, because extend inherits resolution by reverse lookup and only 360p and 720p rows exist. No credits are charged; the job never froze.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: If Kling 4.0 Flash 1080p fails, do I lose the 660 credits?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">No. The 660 is frozen when the request is filed, and a vendor decline fails the task and thaws the full amount back. The genuine loss is time: declines arrive after queueing, so anything that must ship on schedule renders at the documented 720p row (45 a second) with 1080p as an optional upgrade attempt beside it.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Why does Seedream 5.5 layer decomposition reject size=auto?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Because the card prices per image at fixed rungs — 6, 6 and 12 credits for 1K, 1.5K, 2K — and an automatic size makes the cost unknowable before the credit freeze. The DTO whitelist refuses auto rather than freeze an estimate; explicit sizing is a billing guarantee, not a preference.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Does template_id change what I pay on PixVerse V6?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Only through your own form values. Billing is per second × the duration you select (12/s at 720p silent), while a template makes the vendor render its own fixed length instead of yours. Nothing errors; to keep invoice and output consistent, set your duration to the template's actual length before ordering.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Which failure gate is the expensive one?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">For credits, none — whitelist and no-match deaths never freeze, and vendor declines refund in full. The expensive gates cost time (a late vendor decline on a 660-credit job) and truth (the template mismatch, the only one of the five that spends money against an artifact you didn't order by length).</p></div>
            </div>
        </section>

        <section itemprop="articleSection" style="margin-bottom:0;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Closing: Errors Are a Design Surface</h2>
            <p style="color:#d1d5db;">Read the five gates together and they're a map of what each team decided to guarantee: the whitelist guarantees a known price, the rule table guarantees a defined meter, the refund path guarantees the freeze is a promise not a payment — and the template row is the honest edge of that map, where production time and billing time simply track different clocks. <strong style="color:#f9fafb;">Every gate you can name is a gate that can't surprise you.</strong> All models above bill live on FuseAITools, from <a href="https://www.fuseaitools.com/home/seedream/5-5-layer-decomposition" style="color:#f472b6;text-decoration:none;">6-credit decompositions</a> to <a href="https://www.fuseaitools.com/home/kling/4-0-flash-keyframe-to-video" style="color:#f87171;text-decoration:none;">45-credit seconds</a>.</p>
        </section>
    </article>
</body>
</html>
```
