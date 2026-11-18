# News Article: @image_1, @ref_hero, or Just Upload It? Four New Video Families Speak Four Mutually Incompatible Reference Grammars (English)

"Animate this character with this product in the background" is one sentence — and on the models shipped this month it compiles four different ways: Kling 4.0 Flash wants numbered sigils (@image_N, @video_N, @name), PixVerse V6 wants declared names on typed reference slots, Vidu Q4 wants nothing but an upload list of up to 15 images and 3 audio tracks, and Gemini Omni 1.2 splits the question across separate modes. None of them parse each other's prompts. The syntax you write is part of the price you pay — in one family, literally.

---

### title
Four Reference Grammars, Zero Interop: How the November Video Models Make You Point at Things

### path
`four-reference-grammars-that-never-compile-across-models`

### description
Four November video families, four mutually incompatible reference grammars: @image_N, @ref_name, silent slots, role modes — only one charges per video.

### keyword
Kling 4.0 Flash reference syntax, PixVerse ref_name references, Vidu Q4 reference images, Gemini Omni character reference, AI video prompt porting, image video element references, FuseAI Tools

### content
(Full HTML for CMS `content` field.)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Four Reference Grammars, Zero Interop: How the November Video Models Make You Point at Things</title>
    <meta name="description" content="Four November video families, four mutually incompatible reference grammars: @image_N, @ref_name, silent slots, role modes — only one charges per video.">
    <link rel="canonical" href="https://www.fuseaitools.com/news/four-reference-grammars-that-never-compile-across-models">
</head>
<body style="margin:0;padding:0;background:#0b0c0f;background-image:radial-gradient(circle at 15% 0%, rgba(248,113,113,0.07) 0%, transparent 45%),radial-gradient(circle at 85% 100%, rgba(244,114,182,0.06) 0%, transparent 45%),linear-gradient(180deg, #151318 0%, #0b0c0f 100%);color:#d1d5db;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <article class="ai-model-comparison" itemscope itemtype="https://schema.org/Article" style="max-width:960px;margin:0 auto;padding:32px 20px 64px;">
        <header style="margin-bottom:40px;">
            <h1 itemprop="headline" style="font-size:2rem;line-height:1.25;color:#f9fafb;margin:0 0 16px;">Four Reference Grammars, Zero Interop: How the November Video Models Make You Point at Things</h1>
            <p style="color:#9ca3af;font-size:0.95rem;margin:0;">Published <time itemprop="datePublished" datetime="2026-11-18">November 18, 2026</time> · FuseAI Tools Editorial</p>
        </header>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Introduction: The Prompt Is Only Half the Instruction</h2>
            <p style="color:#d1d5db;">Reference-based generation — "take these assets and make them move together" — is the flagship capability of every family that shipped or expanded on 2026-11-16, and each family implemented it as its own private language. A reference prompt that works on <a href="https://www.fuseaitools.com/home/kling/4-0-flash-reference-to-video" style="color:#f87171;text-decoration:none;">Kling 4.0 Flash</a> is a syntax error waiting to happen on <a href="https://www.fuseaitools.com/home/pixverse/v6-reference-to-video" style="color:#f472b6;text-decoration:none;">PixVerse V6</a>, and both are meaningless to <a href="https://www.fuseaitools.com/home/vidu/q4-reference-to-video" style="color:#60a5fa;text-decoration:none;">Vidu Q4</a>, which asks you to point at nothing at all. This piece documents the four grammars side by side, because teams that port prompts between families are paying for the confusion twice: once in failed renders, once in a scene switch most people don't realize is billing them. Standard plan discounts — <strong style="color:#f9fafb;">Basic 82%, Pro 73%, Ultra 63%</strong> — apply equally across all four, so nothing below changes with your tier.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Grammar 1 — Kling's Three Sigils: Positional, Positional, Named</h2>
            <p style="color:#d1d5db;"><a href="https://www.fuseaitools.com/home/kling/4-0-flash-reference-to-video" style="color:#f87171;text-decoration:none;">Flash reference-to-video</a> is the most expressive and busiest: up to <strong style="color:#f9fafb;">10 images, 5 videos and 7 elements</strong> can ride one request, and the prompt addresses them with three different sigils — <strong style="color:#f9fafb;">@image_N and @video_N</strong> point at upload slots by ordinal, while <strong style="color:#f9fafb;">@name</strong> addresses a named element. Twenty-two reference assets and a small markup language per shot; the ordering of your upload list is part of your prompt text. It is also the only one of the four grammars with a price attached to a reference type: attaching any video flips the billing scene from no_video to with_video, <strong style="color:#f9fafb;">27→33 credits a second at 720p and 45→66 at 1080p</strong>.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Grammar 2 — PixVerse's Declared Names: Typed Slots, Unique Labels</h2>
            <p style="color:#d1d5db;"><a href="https://www.fuseaitools.com/home/pixverse/v6-reference-to-video" style="color:#f472b6;text-decoration:none;">V6 reference-to-video</a> takes 1–7 image references, but instead of ordinals each carries a declared <strong style="color:#f9fafb;">ref_name</strong> (unique within the request) plus a role type — subject or background — and the prompt addresses them as <strong style="color:#f9fafb;">@ref_name</strong>. Nothing is positional: reorder the uploads and the sentence still compiles, because the binding is the label, not the index. The meter, by contrast, is completely reference-blind: V6 reference lanes bill the same 8-grid as every other V6 model — 6 to 30 credits a second by resolution and the audio switch — so naming your references costs nothing and audio in them costs everything. Same @ prefix as Kling, entirely different language underneath: <em>@image_3 and @hero never collide, and never cross-translate.</em></p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Grammar 3 — Vidu's Silent Slots: Maximum Capacity, Zero Syntax</h2>
            <p style="color:#d1d5db;"><a href="https://www.fuseaitools.com/home/vidu/q4-reference-to-video" style="color:#60a5fa;text-decoration:none;">Vidu Q4 reference-to-video</a> rejects the whole premise of addressing: it accepts <strong style="color:#f9fafb;">1–15 reference images plus up to 3 reference audio tracks</strong> and a prompt that simply describes the scene — there is no @ anything. The trade for that silence is the card's largest reference budget by count, and its most peculiar billing: neither reference volume nor the audio switch moves its per-second price — 12 at 540p, 24 at 720p, 30 at 1080p, 48 at 2K and 96 at 4K, identical on the image-to-video twin. Porting from Kling to Vidu means deleting a markup language and trusting the description; porting from Vidu to anything means discovering your prose never actually said which image was the hero.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Grammar 4 — Gemini Omni's Role Modes: You Point by Choosing a Lane</h2>
            <p style="color:#d1d5db;"><a href="https://www.fuseaitools.com/home/gemini-omni/1-2" style="color:#34d399;text-decoration:none;">Gemini Omni 1.2</a> moves the addressing decision out of the prompt entirely. Its unified entry distinguishes modes: text, <strong style="color:#f9fafb;">reference images (up to 6)</strong>, <strong style="color:#f9fafb;">character references (up to 2)</strong>, first/last frame, and video edit. You don't say what an asset <em>is</em> inside the sentence — you declare it by selecting the mode, and the mode caps follow the role: six generic references or two characters, not eight of either. Billing stays reference-agnostic (9/15/18/39 a second by resolution), continuing the pattern that on this card, pointing costs nothing except where a family explicitly decided it does. The image side of the card keeps a fifth, plainer dialect — <a href="https://www.fuseaitools.com/home/seedream/5-5-image-to-image" style="color:#fbbf24;text-decoration:none;">Seedream 5.5 image-to-image</a> takes 1–10 images with no syntax at all.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Porting Cost: One 10-Second, 720p, Three-Image Shot on Four Grammars</h2>
            <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:0.92rem;">
                <thead>
                    <tr style="background:#1f2937;">
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:left;">Family (grammar)</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Rate / s</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">10 s, images only</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">+ 1 video ref</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Kling 4.0 Flash (sigils @image_N/@video_N/@name)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">27</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">270</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">+60</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">PixVerse V6 (declared @ref_name, typed)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">12</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">n/a</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Vidu Q4 (silent slots, 15 + 3 audio)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">24</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">240</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">n/a</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Gemini Omni 1.2 (role modes, 6 or 2)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">15</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">150</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">n/a</td>
                    </tr>
                    <tr style="background:#1f2937;">
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;">TOTAL (one of each)</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">78</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">780</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">60</td>
                    </tr>
                </tbody>
            </table>
            <p style="color:#d1d5db;margin-top:16px;">Column sums: 27+12+24+15 = 78, times ten seconds, is 780 — the cost of rendering one shot four ways to see which grammar survives your creative intent. The n/a cells are the grammar wall in miniature: video references exist in exactly one of the four dialects, which means <strong style="color:#f9fafb;">the Kling port of a reference reel literally has no translation</strong> — the video's motion must be described in prose the other three read as decoration. And the +60 row: on this card, one attached video ref on a 10-second 720p clip adds the equivalent of five extra seconds of PixVerse V6 720p render — the cheapest way on the four lanes to buy silence instead of syntax.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Pitfalls: Five Ways Grammars Bite Porters</h2>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Carrying @-sigils across families.</strong> @image_3 on PixVerse is an unknown label (its names are yours to declare); on Vidu and Omni it's punctuation noise the model was never trained to honor. Strip the markup, rewrite the intent.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Assuming upload order is harmless on Kling.</strong> Ordinal sigils make the list part of the language — reshuffle uploads without renumbering the prompt and @image_1 now means someone else.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Budgeting a video reference like an image reference.</strong> On Flash it's a scene switch: the same ten seconds jump from 270 to 330 list credits at 720p the moment one video attaches.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Overfilling Omni's character mode.</strong> Two characters is two, and role capacity is not interchangeable with the six-slot generic reference mode — the assets decide the mode, not your preference.</p>
            <p style="color:#d1d5db;"><strong style="color:#f9fafb;">Forgetting reference audio is a grammar too.</strong> Vidu's 3 audio slots carry no @ syntax and no price delta; Kling's audio-less video refs carry syntax and a surcharge. The same MP3 means different things — and different money — in each dialect.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Action Checklist: Multilingual Reference Pipelines</h2>
            <ul style="color:#d1d5db;padding-left:24px;line-height:1.9;">
                <li>Keep prompts in two layers: a grammar-free intent paragraph (ports anywhere) plus a per-family address block that is regenerated, never copied.</li>
                <li>Freeze upload ordering per job on Kling and store the ordinal map with the prompt; treat any list edit as a prompt edit.</li>
                <li>Declare ref_name labels with roles baked into the name (hero_person, bg_street) on V6 — the typed slot plus its own label is the only place this card lets you make intent machine-checkable.</li>
                <li>Price Kling ports with the scene switch in mind: ask "does anything still need to be a video reference?" before the +22% answers for you.</li>
                <li>When a shot needs more than six reference assets on Omni, split it across a mode change or a family — capacity is per-role, and no @-syntax rescue exists.</li>
            </ul>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">FAQ</h2>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Can I reuse one reference prompt across these models?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Only the descriptive half. Kling's @image_N/@video_N/@name, PixVerse's @ref_name, Vidu's no-syntax slot list and Omni's mode selection are four mutually unparseable ways of saying which asset is which — a prompt copied verbatim will at best ignore your pointing, at worst address assets that aren't there.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Which family actually bills for references?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">One: Kling 4.0 Flash, and only for video references — attaching any video moves the scene from no_video (27 at 720p) to with_video (33). At 1080p the video scene instead lands on the 66 extended row — refund risk included. PixVerse and Omni charge the same per-second rate whether you attach one reference or their contractual maximum.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: How many reference assets can one shot carry?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">By family: Vidu 15 images plus 3 audio; Kling 10 images plus 5 videos plus 7 elements; PixVerse 7 named image references; Gemini Omni 6 generic references or 2 character references depending on mode. Only Vidu and Kling mix media types in one request; only Kling charges extra for it.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Why does PixVerse use names instead of numbers?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Its references are typed (subject or background) and labeled at upload, so the prompt binds to a declared identity rather than a list position — reorder uploads and the sentence stays true. It trades Kling's larger, denser addressing budget for prompts that survive bookkeeping changes.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: What's the cheapest way to test which grammar fits my shot?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Render the same short clip per family at the lowest shared rung before committing: at 10 seconds and 720p the four lanes total 780 list credits (roughly 491 after Ultra's 63%) — less than two Flash 1080p attempts, and you learn which pointers survive as prose.</p></div>
            </div>
        </section>

        <section itemprop="articleSection" style="margin-bottom:0;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Closing: Write the Intent, Generate the Grammar</h2>
            <p style="color:#d1d5db;">Four families, four dialects, one trend: reference control is this generation's headline feature, and no vendor is converging on anyone else's syntax. The durable artifact in your pipeline is therefore not the prompt string but the <strong style="color:#f9fafb;">intent above it</strong> — assets, roles and relationships described plainly — with each family's addressing generated fresh from that spec at order time. All four grammars compile live on FuseAITools, from <a href="https://www.fuseaitools.com/home/pixverse/v6-reference-to-video" style="color:#f472b6;text-decoration:none;">12-credit V6 seconds</a> to <a href="https://www.fuseaitools.com/home/kling/4-0-flash-reference-to-video" style="color:#f87171;text-decoration:none;">33-credit with-video Flash ones</a>.</p>
        </section>
    </article>
</body>
</html>
```
