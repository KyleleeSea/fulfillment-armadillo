# Fulfillment Armadillo — Website Copy Deck

Every string below is labeled by role and ordered to match the sections in `SPEC.md`.

> **Note:** the original Section 3 (a "trusted by" logo strip with invented company
> names) was cut from the site. Section numbering below is left unchanged so it still
> lines up with `SPEC.md`; there is simply no Section 3.
Drop-in ready: section headings here map 1:1 onto the section IDs in the build spec.

**Editorial notes for whoever builds the HTML**
- The animal metaphor is used exactly twice in this deck (Section 4 body, Section 11 body). Do not add more.
- No exclamation marks anywhere. Keep it that way.
- All headlines are under 9 words; all subheads are under 25 words. If you rewrite, hold that line.
- Numbers in Sections 4, 7 and 10 are modeled/benchmark figures and are labeled as such. Do not strip the qualifiers.

---

## Front matter

**Company one-liner**
The compression layer that sits in front of your frontier model.

**Boilerplate (25 words)**
Fulfillment Armadillo is a context compression layer for LLM applications. It dedupes, ranks, and re-encodes prompts in-line, cutting inference cost, latency, and wasted context window.

**Alternate hero headline options**
- Alt A: Your model is reading the same paragraph twice.
- Alt B: Send less context. Get the same answer.
- Alt C: The layer between your app and the bill.

---

## Section 1 — Sticky nav

- **Brand wordmark:** Fulfillment Armadillo
- **Nav link 1:** Product
- **Nav link 2:** How it works
- **Nav link 3:** Integrate
- **Nav link 4:** Pricing
- **Nav link 5:** Docs
- **Nav button (ghost):** Sign in
- **Nav button (primary):** Get an API key
- **Mobile toggle aria-label:** Open menu
- **Skip link:** Skip to content

---

## Section 2 — Hero (`#hero`)

- **Eyebrow:** CONTEXT COMPRESSION LAYER
- **Headline (`.hero__title`):** Shrink the prompt. Keep the meaning.
- **Subhead (`.hero__sub`):** We sit between your app and your model, compressing context before it costs you. Same answers, a third of the tokens, more window left.
- **Primary button:** Get an API key
- **Secondary button:** Read the docs
- **Under-button microcopy:** No card. 5M tokens free every month.

**Hero panel (`.hero__panel`) — terminal snippet**

Tab label: `terminal`

```
$ fa compress ./thread.json --profile balanced

  parse        48 messages · 12 retrieved documents · 54 chunks
  dedupe       -9,140 tok    17 near-duplicate chunks merged
  rank         -22,406 tok   31 chunks below relevance floor
  re-encode    -6,878 tok    summarized + pointer-referenced

  before       94,312 tokens
  after        25,888 tokens      3.64x     fidelity 0.981
  overhead     21 ms

  forwarded upstream · 168,112 tokens of window still free
```

---

## Section 4 — The problem (`#problem`)

- **Eyebrow:** THE PROBLEM
- **Heading:** You are paying to re-read the same tokens.
- **Subhead (optional, `.section__sub`):** Context windows got bigger. Nobody made prompts denser. The gap is your invoice.

**Body paragraph 1**
Retrieval fetches everything that scores above a threshold, not everything the model needs. Agents append every turn, every tool result, every stack trace. By turn twenty, the prompt is mostly sediment: the same policy doc pasted four times, six chunks that never get cited, a scrollback nobody reads.

**Body paragraph 2**
The frontier model bills you for all of it, then reads all of it, then answers a little slower for the trouble. An armadillo solves this by packing down. Your prompt should do the same thing before it leaves the building.

**Stats (`.stat`) — illustrative modeling, not audited fact**

| `.stat__num` | `.stat__label` |
|---|---|
| 41% | Duplicate or near-duplicate content in a typical RAG payload we profile |
| 3.2x | Typical context growth from turn 1 to turn 20 in agent traces |
| 68% | Share of retrieved chunks never cited in the answer, in our benchmarks |

- **Stats footnote:** Figures from internal profiling of customer-shaped workloads. Your numbers will differ. Measure yours before you believe ours.

---

## Section 5 — Product / features (`#product`)

- **Eyebrow:** THE PIPELINE
- **Heading:** Four passes. One much smaller prompt.
- **Subhead:** Every request runs the same deterministic pipeline. You control how aggressive it gets, per call or per route.

**Feature 1**
- **Title:** Semantic dedupe
- **Body:** We embed at chunk granularity and collapse near-duplicates that survive exact-match filtering. The paraphrased policy doc and its four reformatted copies become one.

**Feature 2**
- **Title:** Relevance ranking
- **Body:** A small cross-encoder scores every chunk against the live query and drops what falls under your floor. Set the floor by route, not by guesswork.

**Feature 3**
- **Title:** Lossless-ish re-encoding
- **Body:** Verbatim spans stay verbatim; the connective tissue gets summarized and pointer-referenced. We report a fidelity score per request so you can see exactly what got traded.

**Feature 4**
- **Title:** Cache-aware chunking
- **Body:** Compression that rewrites your prefix destroys your prompt cache. We pin stable prefixes, compress only the tail, and keep upstream cache hits intact.

**Feature 5**
- **Title:** Model-agnostic routing
- **Body:** One base URL in front of every provider you already call. Swap the upstream model without touching the compression config.

**Feature 6**
- **Title:** Observability and evals
- **Body:** Per-request traces show what was dropped, merged, or rewritten, with token counts at each stage. Replay any production request against a new profile before you ship it.

---

## Section 6 — How it works (`#how`)

- **Eyebrow:** HOW IT WORKS
- **Heading:** Three lines of config. No rewrite.
- **Subhead:** You keep your SDK, your model, your prompts, and your evals. Only the base URL moves.

**Step 1**
- **Number:** 01
- **Title:** Point your SDK at us
- **Body:** Override `base_url` in the client you already use and set your key. No proxy to run, no wrapper library to adopt, no change to your request shape.

**Step 2**
- **Number:** 02
- **Title:** We compress in-line
- **Body:** Dedupe, rank, re-encode, verify. The whole pass runs in tens of milliseconds and returns a fidelity score with every request.

**Step 3**
- **Number:** 03
- **Title:** We forward to your model
- **Body:** The compressed payload goes upstream to whichever model you named. The response comes back untouched, plus usage metadata showing what you saved.

- **How visual caption (`.how__visual`):** your app → compression pass → your model. Streaming preserved end to end.

---

## Section 7 — Metrics band, dark (`#metrics`)

- **Eyebrow (optional):** BENCHMARK SNAPSHOT

| `.metric__num` | `.metric__label` |
|---|---|
| 3.6x | Median compression ratio on mixed RAG and agent traffic |
| 58% | Median reduction in upstream inference spend |
| 21 ms | Added p50 latency per request |
| 412B | Tokens compressed to date |

- **Footnote (one line, honest):** Benchmark figures from our own eval suite over mixed customer-shaped workloads, not a guarantee — p99 overhead is 74 ms and results vary by payload.

---

## Section 8 — Integrate / code tabs (`#integrate`)

- **Eyebrow:** INTEGRATE
- **Heading:** Change the base URL. Ship.
- **Subhead:** Works with your existing SDK — anything that speaks the OpenAI chat completions shape talks to us unmodified.
- **Arrow link:** Full API reference

**Tab labels (`.codetab`):** `python` · `typescript` · `curl`
(default active: `python`)

**Code sample — Python**

```python
import os
from openai import OpenAI          # your existing client, unchanged

client = OpenAI(
    base_url="https://api.fulfillmentarmadillo.com/v1",
    api_key=os.environ["FA_API_KEY"],
    default_headers={"x-fa-profile": "balanced"},
)

resp = client.chat.completions.create(
    model="gpt-4o",                # we forward upstream, untouched
    messages=messages,             # 94,312 tokens going in
)

print(resp.usage.prompt_tokens)    # 25888
print(resp.usage.fa_ratio)         # 3.64
print(resp.usage.fa_fidelity)      # 0.981
```

**Code sample — TypeScript**

```ts
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.fulfillmentarmadillo.com/v1",
  apiKey: process.env.FA_API_KEY,
  defaultHeaders: { "x-fa-profile": "aggressive" },
});

const resp = await client.chat.completions.create({
  model: "gpt-4o",
  messages,
  stream: true,                    // streaming passes straight through
});

for await (const chunk of resp) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
}
```

**Code sample — cURL**

```bash
curl https://api.fulfillmentarmadillo.com/v1/chat/completions \
  -H "Authorization: Bearer $FA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "x-fa-profile: conservative" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a support agent."},
      {"role": "user",   "content": "<94k tokens of retrieved context>"}
    ]
  }'

# response headers
# x-fa-tokens-in: 94312
# x-fa-tokens-out: 25888
# x-fa-fidelity: 0.981
```

- **Below-code microcopy:** Three profiles ship by default — `conservative`, `balanced`, `aggressive`. Set one per route, or tune the floor yourself.

---

## Section 9 — Use cases (`#usecases`)

- **Eyebrow:** WHERE IT PAYS
- **Heading:** Where compression pays for itself.
- **Subhead (optional):** The bigger and messier the payload, the more there is to take out of it.

**Card 1**
- **Title:** RAG pipelines
- **Body:** Top-k retrieval over-fetches by design. We cut the chunks that never get cited and merge the ones that say the same thing twice.

**Card 2**
- **Title:** Long-running agents
- **Body:** Scrollback grows every turn and most of it is dead tool output. We compress the tail and leave the system prefix cacheable.

**Card 3**
- **Title:** Code assistants
- **Body:** Whole-repo context is mostly imports, boilerplate, and files unrelated to the edit. Verbatim spans stay verbatim; everything else packs down.

**Card 4**
- **Title:** Document Q&A
- **Body:** Hundred-page PDFs carry the same disclaimer on every page. Dedupe alone typically pays for the request.

**Card 5**
- **Title:** Customer support
- **Body:** Ticket history, macros, and knowledge base articles overlap heavily. Compressed threads leave room for the parts a human actually wrote.

**Card 6**
- **Title:** Batch and eval jobs
- **Body:** Ten thousand near-identical prompts is where a 3x ratio stops being a rounding error. Run offline jobs at bulk rates.

---

## Section 10 — Pricing (`#pricing`)

- **Eyebrow:** PRICING
- **Heading:** Pay for tokens removed, not tokens stored.
- **Subhead:** Metered on the tokens we take out of your prompt. If we do not compress it, you are not billed for it.

**Tier 1 — Developer**
- **Name:** Developer
- **Price:** $0
- **Price sublabel:** 5M compressed tokens per month
- **Positioning line:** Enough to prove the ratio on a real workload.
- **Bullets:**
  - 5M compressed tokens monthly, then $0.40 per million
  - All three compression profiles
  - Per-request traces, 7-day retention
  - Community Slack support
- **CTA label:** Get an API key

**Tier 2 — Scale** *(FEATURED — apply `.tier--featured`; badge text: "Most teams start here")*
- **Name:** Scale
- **Price:** $0.28
- **Price sublabel:** per million compressed tokens
- **Positioning line:** Production traffic, tuned profiles, and someone to page.
- **Bullets:**
  - Volume pricing from 250M tokens per month
  - Custom relevance floors per route
  - Replay and offline eval against production traces
  - 99.9% uptime SLA, 90-day trace retention
  - Email and shared-channel support, 4-hour response
- **CTA label:** Start on Scale

**Tier 3 — Enterprise**
- **Name:** Enterprise
- **Price:** Custom
- **Price sublabel:** annual, volume-committed
- **Positioning line:** For workloads with auditors attached.
- **Bullets:**
  - Dedicated or in-VPC deployment
  - Regional processing and zero-retention mode
  - Fine-tuned ranking models on your corpus
  - Security review, DPA, and custom terms
  - Named engineer, 1-hour response
- **CTA label:** Talk to engineering

- **Pricing footnote:** Compressed tokens means tokens removed from the prompt, measured before forwarding. Upstream model spend stays on your own provider bill.

---

## Section 11 — Security strip (`#security`)

- **Eyebrow:** SECURITY
- **Heading:** Your context never becomes our training data.
- **Body (one line):** Payloads are processed in memory, dropped after the response, and never used for training — armor first, like the name suggests.

**Badges (`.badge`) — phrased as posture, not completed audits**
1. SOC 2 Type II audit in progress
2. GDPR-aligned data handling, DPA available
3. Zero-retention mode on request
4. TLS 1.3 in transit, AES-256 at rest
5. US and EU regional processing

- **Badge footnote (optional):** Current subprocessor list, architecture notes, and audit status live in the trust center.
- **Arrow link:** Visit the trust center

---

## Section 12 — Final CTA (`#cta`)

- **Heading:** Compress your first prompt in five minutes.
- **Subhead:** Point one client at a new base URL and read the ratio off the response. Roll back by changing it back.
- **Primary button:** Get an API key
- **Secondary button:** Talk to engineering
- **Microcopy under buttons:** 5M tokens free monthly. No card, no sales call, no minimum.

---

## Section 13 — Footer

**Company descriptor (one line):**
Context compression for teams that read their inference bill.

**Column 1 — Product**
- Overview
- How it works
- Pricing
- Changelog
- Status

**Column 2 — Developers**
- Documentation
- API reference
- SDKs and clients
- Compression profiles
- Benchmarks

**Column 3 — Company**
- About
- Careers
- Blog
- Customers
- Contact

**Column 4 — Legal**
- Privacy policy
- Terms of service
- Data processing addendum
- Subprocessors
- Trust center

**Footer base (`.footer__base`):**
- **Copyright:** © 2026 Fulfillment Armadillo, Inc. All rights reserved.
- **Right-side note:** Built in Seattle. Running in us-west-2, eu-central-1.
