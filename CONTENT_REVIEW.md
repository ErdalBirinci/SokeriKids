# Content Review

This file lists every health-related sentence next to the closed fact (F1-F8) it relies on, for every enabled
language. It also contains the review checklists for a pediatric diabetes professional and for native-speaker
reviewers.

Health statements may only come from the closed list in `content/i18n/en/facts.js`. Anything that is not on the
list must not ship. If a new health statement seems necessary, log it in DECISIONS.md as "NEEDS EXPERT REVIEW".

## Closed fact list (English)

| Id | Fact |
|----|------|
| F1 | Type 1 diabetes means the body does not make enough insulin on its own. Insulin helps the body use sugar for energy. |
| F2 | Type 1 diabetes is not caused by anything a child did, ate or did not do. |
| F3 | You cannot catch type 1 diabetes from someone. You cannot give it to anyone. |
| F4 | Type 1 diabetes is nobody's fault. It is not the child's fault and not the parents' fault. |
| F5 | A child with type 1 diabetes has a diabetes team and a care plan. Grown-ups help follow the plan. |
| F6 | Sometimes blood sugar goes low. The body can feel wobbly, shaky, hungry, tired, grumpy or dizzy. The child tells a grown-up right away, and they follow the plan together. |
| F7 | All feelings are normal. You can talk about every feeling. |
| F8 | With support and planning from their team, kids with type 1 diabetes can go to school, play, do sports and spend time with friends. |

## English: health sentences by key

| File | Key | Relies on |
|------|-----|-----------|
| facts | f1 | F1 |
| facts | f2 | F2 |
| facts | f3 | F3 |
| facts | f4 | F4 |
| facts | f5 | F5 |
| facts | f6 | F6 |
| facts | f7 | F7 |
| facts | f8 | F8 |
| storyA | versions.3-5.pages.1 | F6 (body feels wobbly and shaky) |
| storyA | versions.3-5.pages.2 | F6 (tells a grown-up right away, follows plan) |
| storyA | versions.3-5.pages.3 | F5 + F6 (follows plan together, rests) |
| storyA | versions.3-5.pages.4 | F6 (body feels strong again) |
| storyA | versions.6-8.pages.1 | F6 (shaky, tired, wobbly, grumpy) |
| storyA | versions.6-8.pages.3 | F6 (tells a grown-up right away) |
| storyA | versions.6-8.pages.4 | F5 + F6 (grown-up listens, follow plan together) |
| storyA | versions.6-8.pages.7 | F6 (tells a grown-up, follows plan) |
| storyA | versions.9-12.pages.1 | F6 (shaky, heavy, wobbly, grumpy, tired) |
| storyA | versions.9-12.pages.3 | F6 (tells a grown-up right away) |
| storyA | versions.9-12.pages.4 | F5 + F6 (follows plan together, rests) |
| storyA | versions.9-12.pages.10 | F6 (tells a grown-up, follows plan together) |
| storyB | versions.6-8.pages.1 | F1 (body does not make enough of a helper on its own; helper uses sugar for energy) |
| storyB | versions.6-8.pages.2 | F3 |
| storyB | versions.6-8.pages.3 | F2 + F4 |
| storyB | versions.6-8.pages.4 | F5 |
| storyB | versions.6-8.pages.5 | F8 |
| storyB | versions.9-12.pages.1 | F1 (same wording as above) |
| storyB | versions.9-12.pages.2 | F2 |
| storyB | versions.9-12.pages.3 | F3 |
| storyB | versions.9-12.pages.4 | F4 |
| storyB | versions.9-12.pages.5 | F5 |
| storyB | versions.9-12.pages.6 | F8 |
| guide | 1.welcome | F7 (feelings are normal) |
| guide | 2.what-to-say examples 3-5 | F5, F2 + F4, F8 (play, cuddle) |
| guide | 2.what-to-say examples 6-8 | F1, F2 + F4, F5, F7 |
| guide | 2.what-to-say examples 9-12 | F1, F2 + F3, F5, F8 |
| guide | 3.feelings-parents | F4 (nobody's fault) |
| guide | 4.siblings | F2 (not caused by anything anyone did) |
| guide | 7.team-questions | no health statement (questions to ask the team) |
| school | teacher | no health statement (follow the written plan, contact family or emergency services) |
| school | sibling.facts | F1, F2, F3, F4, F8 |
| school | classPoster.facts | F1, F2, F3, F4, F5, F8 |
| school | bagList | no health statement (fill in with the diabetes team) |
| ui | about.notText | safety statement (not medical advice) |
| ui | disclaimer | safety statement (not medical advice) |

## Translated languages

Each enabled language adds its own table below with the keys for that language (same keys, same facts).
The `verify.mjs` V4 lint is a safety net and never replaces native review.

### Türkçe (tr) - health sentences by key

Native review: not yet done (`nativeReviewed: false`). Character names: Titri (Wobbly), Pırıl (Sparky).

| File | Key | Relies on |
|------|-----|-----------|
| facts | f1 | F1 |
| facts | f2 | F2 |
| facts | f3 | F3 |
| facts | f4 | F4 |
| facts | f5 | F5 |
| facts | f6 | F6 |
| facts | f7 | F7 |
| facts | f8 | F8 |
| storyA | versions.3-5.pages.1 | F6 (titrek ve halsiz) |
| storyA | versions.3-5.pages.2 | F6 (hemen yetişkine söyler, planı izler) |
| storyA | versions.3-5.pages.3 | F5 + F6 (birlikte planı izler, dinlenir) |
| storyA | versions.3-5.pages.4 | F6 (vücut yeniden güçlü hisseder) |
| storyA | versions.6-8.pages.1 | F6 (eller titrer, bacaklar yorgun, halsiz, huysuz) |
| storyA | versions.6-8.pages.3 | F6 (hemen yetişkine söyler) |
| storyA | versions.6-8.pages.4 | F5 + F6 (yetişkin dinler, birlikte planı izlerler) |
| storyA | versions.6-8.pages.7 | F6 (bir yetişkine söyler, planı izler) |
| storyA | versions.9-12.pages.1 | F6 (eller titrer, bacaklar ağırlaşır, halsiz, huysuz, yorgun) |
| storyA | versions.9-12.pages.3 | F6 (hemen yetişkine söyler) |
| storyA | versions.9-12.pages.4 | F5 + F6 (birlikte planı izlerler, dinlenir) |
| storyA | versions.9-12.pages.10 | F6 (bir yetişkine söyler, birlikte planı izlerler) |
| storyB | versions.6-8.pages.1 | F1 (özel bir yardımcı; enerji için şeker) |
| storyB | versions.6-8.pages.2 | F3 |
| storyB | versions.6-8.pages.3 | F2 + F4 |
| storyB | versions.6-8.pages.4 | F5 |
| storyB | versions.6-8.pages.5 | F8 |
| storyB | versions.9-12.pages.1 | F1 (aynı ifade) |
| storyB | versions.9-12.pages.2 | F2 |
| storyB | versions.9-12.pages.3 | F3 |
| storyB | versions.9-12.pages.4 | F4 |
| storyB | versions.9-12.pages.5 | F5 |
| storyB | versions.9-12.pages.6 | F8 |
| guide | 1.welcome | F7 (duygular normaldir) |
| guide | 2.what-to-say examples 3-5 | F5, F2 + F4, F8 (oyun, sarılma) |
| guide | 2.what-to-say examples 6-8 | F1, F2 + F4, F5, F7 |
| guide | 2.what-to-say examples 9-12 | F1, F2 + F3, F5, F8 |
| guide | 3.feelings-parents | F4 (kimsenin suçu değil) |
| guide | 4.siblings | F2 (kimsenin yaptığı bir şey sebep olmadı) |
| guide | 7.team-questions | no health statement (questions to the team) |
| school | teacher | no health statement (written plan, family or emergency services) |
| school | sibling.facts | F1, F2, F3, F4, F8 |
| school | classPoster.facts | F1, F2, F3, F4, F5, F8 |
| school | bagList | no health statement (fill in with the diabetes team) |
| ui | about.notText | safety statement (not medical advice) |
| ui | disclaimer | safety statement (not medical advice) |

Gendered-form and wording decisions (tr):
- Turkish has no grammatical gender; no gendered first-person forms or pronouns exist. Names Titri and Pırıl are used without pronouns as required; the guide uses plural or neutral address ("yetişkinler", "aileden ve arkadaşlardan").
- Fact F1 outside `facts.js` uses "özel bir yardımcı" (special helper) as decided in D13; the insulin word appears only in `facts.js`.
- Everyday term for blood sugar: "kan şekeri" (F6 and About).
- "Grandparent and caregiver card" is rendered as "Aile büyükleri ve bakım veren kartı" to avoid assuming a family structure.
- Byline is "Anlatan: {name}" so the name stands alone with no case ending.
- Rests on L1-L14 lint (`scripts/lint-terms/tr.js`): no "hasta", "şeker hastası", "diyabetik", "tedavi", "iyileşir", "geçer" etc. in the content.

### Español (es) - health sentences by key

Native review: not yet done (`nativeReviewed: false`). Character names: Wobbly and Sparky (no pronouns or gendered articles).

| File | Key | Relies on |
|------|-----|-----------|
| facts | f1 | F1 |
| facts | f2 | F2 |
| facts | f3 | F3 |
| facts | f4 | F4 |
| facts | f5 | F5 |
| facts | f6 | F6 |
| facts | f7 | F7 |
| facts | f8 | F8 |
| storyA | versions.3-5.pages.1 | F6 (cuerpo flojo y tembloroso) |
| storyA | versions.3-5.pages.2 | F6 (avisa a su persona adulta, siguen el plan) |
| storyA | versions.3-5.pages.3 | F5 + F6 (plan en equipo, descansa) |
| storyA | versions.6-8.pages.1 | F6 (manos tiemblan, piernas cansadas, flojera, mal humor) |
| storyA | versions.6-8.pages.3 | F6 (avisa enseguida a su persona adulta) |
| storyA | versions.6-8.pages.4 | F5 + F6 (la persona adulta escucha, plan en equipo) |
| storyA | versions.6-8.pages.7 | F6 (avisa a una persona adulta, sigue el plan) |
| storyA | versions.9-12.pages.1 | F6 (manos tiemblan, piernas pesan, flojera, mal humor, cansancio) |
| storyA | versions.9-12.pages.3 | F6 (avisa enseguida, mantiene la calma) |
| storyA | versions.9-12.pages.4 | F5 + F6 (plan en equipo, descansa) |
| storyA | versions.9-12.pages.10 | F6 (avisa a una persona adulta, sigue el plan en equipo) |
| storyB | versions.6-8.pages.1 | F1 (ayuda especial; azúcar para tener energía) |
| storyB | versions.6-8.pages.2 | F3 |
| storyB | versions.6-8.pages.3 | F2 + F4 |
| storyB | versions.6-8.pages.4 | F5 |
| storyB | versions.6-8.pages.5 | F8 |
| storyB | versions.9-12.pages.1 | F1 (misma formulación) |
| storyB | versions.9-12.pages.2 | F2 |
| storyB | versions.9-12.pages.3 | F3 |
| storyB | versions.9-12.pages.4 | F4 |
| storyB | versions.9-12.pages.5 | F5 |
| storyB | versions.9-12.pages.6 | F8 |
| guide | 1.welcome | F7 (las emociones son normales) |
| guide | 2.what-to-say examples 3-5 | F5, F2 + F4, F8 (jugar, abrazos) |
| guide | 2.what-to-say examples 6-8 | F1, F2 + F4, F5, F7 |
| guide | 2.what-to-say examples 9-12 | F1, F2 + F3, F5, F8 |
| guide | 3.feelings-parents | F4 (no es culpa de nadie) |
| guide | 4.siblings | F2 (no aparece por nada que nadie haya hecho) |
| guide | 7.team-questions | no health statement (questions to the team) |
| school | teacher | no health statement (written plan, family or emergency services) |
| school | sibling.facts | F1, F2, F3, F4, F8 |
| school | classPoster.facts | F1, F2, F3, F4, F5, F8 |
| school | bagList | no health statement (fill in with the diabetes team) |
| ui | about.notText | safety statement (not medical advice) |
| ui | disclaimer | safety statement (not medical advice) |

Gendered-form and wording decisions (es):
- No first-person gendered adjectives or participles: feelings cards use nouns (Alegria, Orgullo, Valentia, Calma, Ilusion, Timidez, Preocupacion, Miedo, Enfado, Tristeza, Cansancio, Frustracion); first-person lines use verbs and nouns ("Me ha dado orgullo", "He tenido alegria", "He notado flojera y cansancio", "Puedo sentir orgullo").
- "juntos" (gendered first-person plural) is replaced by "en equipo" or "en familia" everywhere.
- People: "personas adultas", "la criatura", "las madres y los padres", "hermanos y hermanas", "amigos y amigas", "abuelas, abuelos y personas cuidadoras", "equipo docente". No "nino/otro" generic singular.
- Wobbly and Sparky: no pronouns and no articles. "Wobbly tiene una forma blanda y redonda", "Sparky tiene forma de estrella pequena"; labels "Wobbly, nube blanda y amistosa", "Sparky, estrella guia amistosa".
- Facts F1 outside `facts.js` use "ayuda especial" (special helper) as decided in D13; "insulina" only in `facts.js`.
- Everyday term: "el azucar en la sangre". Byline: "Lo cuenta: {name}" (name stands alone).

### Français (fr) - health sentences by key

Native review: not yet done (`nativeReviewed: false`). Character names: Wobbly and Sparky (no pronouns or gendered articles).

| File | Key | Relies on |
|------|-----|-----------|
| facts | f1 | F1 |
| facts | f2 | F2 |
| facts | f3 | F3 |
| facts | f4 | F4 |
| facts | f5 | F5 |
| facts | f6 | F6 |
| facts | f7 | F7 |
| facts | f8 | F8 |
| storyA | versions.3-5.pages.1 | F6 (corps tout mou et tremblant) |
| storyA | versions.3-5.pages.2 | F6 (previent l'adulte, suit le plan) |
| storyA | versions.3-5.pages.3 | F5 + F6 (plan suivi ensemble, pause au calme) |
| storyA | versions.6-8.pages.1 | F6 (mains tremblantes, jambes lourdes, corps tout mou, mauvaise humeur) |
| storyA | versions.6-8.pages.3 | F6 (previent tout de suite un adulte) |
| storyA | versions.6-8.pages.4 | F5 + F6 (l'adulte ecoute, plan suivi ensemble) |
| storyA | versions.6-8.pages.7 | F6 (previent un adulte, suit le plan) |
| storyA | versions.9-12.pages.1 | F6 (mains tremblantes, jambes lourdes, corps tout mou, mauvaise humeur, fatigue) |
| storyA | versions.9-12.pages.3 | F6 (previent tout de suite un adulte) |
| storyA | versions.9-12.pages.4 | F5 + F6 (plan suivi ensemble, repos) |
| storyA | versions.9-12.pages.10 | F6 (previent un adulte, suit le plan ensemble) |
| storyB | versions.6-8.pages.1 | F1 (aide speciale; sucre pour l'energie) |
| storyB | versions.6-8.pages.2 | F3 |
| storyB | versions.6-8.pages.3 | F2 + F4 |
| storyB | versions.6-8.pages.4 | F5 |
| storyB | versions.6-8.pages.5 | F8 |
| storyB | versions.9-12.pages.1 | F1 (meme formulation) |
| storyB | versions.9-12.pages.2 | F2 |
| storyB | versions.9-12.pages.3 | F3 |
| storyB | versions.9-12.pages.4 | F4 |
| storyB | versions.9-12.pages.5 | F5 |
| storyB | versions.9-12.pages.6 | F8 |
| guide | 1.welcome | F7 (les emotions sont normales) |
| guide | 2.what-to-say examples 3-5 | F5, F2 + F4, F8 (jouer, calins) |
| guide | 2.what-to-say examples 6-8 | F1, F2 + F4, F5, F7 |
| guide | 2.what-to-say examples 9-12 | F1, F2 + F3, F5, F8 |
| guide | 3.feelings-parents | F4 (la faute de personne) |
| guide | 4.siblings | F2 (cause par rien de ce que fait ou a fait quiconque) |
| guide | 7.team-questions | no health statement (questions to the team) |
| school | teacher | no health statement (written plan, family or emergency services) |
| school | sibling.facts | F1, F2, F3, F4, F8 |
| school | classPoster.facts | F1, F2, F3, F4, F5, F8 |
| school | bagList | no health statement (fill in with the diabetes team) |
| ui | about.notText | safety statement (not medical advice) |
| ui | disclaimer | safety statement (not medical advice) |

Gendered-form and wording decisions (fr):
- Feeling words and face labels are nouns (Joie, Fierte, Courage, Calme, Enthousiasme, Timidite, Inquietude, Peur, Colere, Tristesse, Fatigue, Frustration).
- No first-person gendered participle or adjective: certificates use "J'ai montre du courage", "J'ai fait preuve de patience"; the story uses "J'ai ressenti de la fierte", "J'ai pris un moment de repos", "mon corps a retrouve sa force", never "je suis content(e)" or "je me suis repose(e)".
- Wobbly and Sparky never take a pronoun or a gendered article and are never described with a predicate adjective: "Wobbly a une forme douce et ronde", "Wobbly m'a dit bonjour", "Sparky a une forme de petite etoile", "Sparky m'a demande"; all verbs with Wobbly/Sparky use avoir (no participle agreement).
- People: "les adultes", "un adulte", "une personne adulte", "l'enfant", "les parents", "les freres et soeurs", "les amis et amies", "l'equipe pedagogique", "les grands-parents et les proches". The "you are not alone" opening is rephrased as "d'autres familles vivent la meme chose".
- Facts F1 outside `facts.js` use "aide speciale" (special helper) per D13; "insuline" only in `facts.js`.
- Everyday term: "le sucre dans le sang". Byline: "Raconté par : {name}" (name stands alone).
- Typography: narrow no-break spaces (U+202F) before ? ! : ; in every French string.

### Deutsch (de) - health sentences by key

Native review: not yet done (`nativeReviewed: false`). Character names: Wobbly and Sparky (no pronouns or articles).

| File | Key | Relies on |
|------|-----|-----------|
| facts | f1 | F1 |
| facts | f2 | F2 |
| facts | f3 | F3 |
| facts | f4 | F4 |
| facts | f5 | F5 |
| facts | f6 | F6 |
| facts | f7 | F7 |
| facts | f8 | F8 |
| storyA | versions.3-5.pages.1 | F6 (Körper wackelig und zittrig) |
| storyA | versions.3-5.pages.2 | F6 (sagt es sofort einer erwachsenen Person, befolgt den Plan) |
| storyA | versions.3-5.pages.3 | F5 + F6 (Plan gemeinsam befolgt, ruhige Pause) |
| storyA | versions.6-8.pages.1 | F6 (Hände zittern, Beine müde, wackelig, gereizt) |
| storyA | versions.6-8.pages.3 | F6 (sagt es sofort einer erwachsenen Person) |
| storyA | versions.6-8.pages.4 | F5 + F6 (erwachsene Person hört zu, Plan gemeinsam befolgt) |
| storyA | versions.6-8.pages.7 | F6 (sagt es einer erwachsenen Person, befolgt den Plan) |
| storyA | versions.9-12.pages.1 | F6 (Hände zittern, Beine schwer, wackelig, gereizt, müde) |
| storyA | versions.9-12.pages.3 | F6 (sagt es sofort einer erwachsenen Person) |
| storyA | versions.9-12.pages.4 | F5 + F6 (Plan gemeinsam befolgt, ruht sich aus) |
| storyA | versions.9-12.pages.10 | F6 (sagt es einer erwachsenen Person, befolgt den Plan gemeinsam) |
| storyB | versions.6-8.pages.1 | F1 (besondere Hilfe; Zucker als Energie) |
| storyB | versions.6-8.pages.2 | F3 |
| storyB | versions.6-8.pages.3 | F2 + F4 |
| storyB | versions.6-8.pages.4 | F5 |
| storyB | versions.6-8.pages.5 | F8 |
| storyB | versions.9-12.pages.1 | F1 (gleiche Formulierung) |
| storyB | versions.9-12.pages.2 | F2 |
| storyB | versions.9-12.pages.3 | F3 |
| storyB | versions.9-12.pages.4 | F4 |
| storyB | versions.9-12.pages.5 | F5 |
| storyB | versions.9-12.pages.6 | F8 |
| guide | 1.welcome | F7 (Gefühle sind normal) |
| guide | 2.what-to-say examples 3-5 | F5, F2 + F4, F8 (spielen, kuscheln) |
| guide | 2.what-to-say examples 6-8 | F1, F2 + F4, F5, F7 |
| guide | 2.what-to-say examples 9-12 | F1, F2 + F3, F5, F8 |
| guide | 3.feelings-parents | F4 (niemandes Schuld) |
| guide | 4.siblings | F2 (nicht durch etwas verursacht, das jemand getan hat) |
| guide | 7.team-questions | no health statement (questions to the team) |
| school | teacher | no health statement (written plan, family or emergency services) |
| school | sibling.facts | F1, F2, F3, F4, F8 |
| school | classPoster.facts | F1, F2, F3, F4, F5, F8 |
| school | bagList | no health statement (fill in with the diabetes team) |
| ui | about.notText | safety statement (not medical advice) |
| ui | disclaimer | safety statement (not medical advice) |

Gendered-form and wording decisions (de):
- Feeling words and face labels are nouns (Freude, Stolz, Mut, Ruhe, Aufregung, Schüchternheit, Sorge, Angst, Wut, Traurigkeit, Müdigkeit, Frustration); no declinable first-person adjective or noun is used.
- Certificates avoid gendered nouns ("Ich habe einer erwachsenen Person gesagt...", "Heute habe ich Geduld gezeigt").
- Wobbly and Sparky take no pronoun and no article: "Wobbly hat eine weiche, runde Form", "Wobbly hat mir Hallo gesagt", "Sparky hat die Form eines kleinen Sterns", "Sparky hat mich gefragt"; labels "Wobbly, weiche, freundliche Wolke", "Sparky, freundlicher Leitstern".
- People: "Erwachsene", "eine erwachsene Person", "das Kind", "die Eltern", "die Geschwister", "Bruder oder Schwester", "Freunde und Freundinnen", "Lehrkräfte", "Betreuungspersonen", "Großeltern". Avoided: "der Freund", "der Lehrer", "der Patient", "der Diabetiker".
- Facts F1 outside `facts.js` use "eine besondere Hilfe" (special helper) per D13; "Insulin" only in `facts.js`.
- Everyday term: "Blutzucker". Byline: "Erzählt von: {name}" (name stands alone).
- Word search words use German uppercase with Ä, Ö, Ü and never ß ("LÄCHELN", "GLÜCK").

### Suomi (fi) - health sentences by key

Native review: not yet done (`nativeReviewed: false`). Character names: Wobbly and Sparky (no grammatical gender in Finnish; no pronouns or articles for them).

| File | Key | Relies on |
|------|-----|-----------|
| facts | f1 | F1 |
| facts | f2 | F2 |
| facts | f3 | F3 |
| facts | f4 | F4 |
| facts | f5 | F5 |
| facts | f6 | F6 |
| facts | f7 | F7 |
| facts | f8 | F8 |
| storyA | versions.3-5.pages.1 | F6 (keho tuntuu huter alta, Wobbly) |
| storyA | versions.3-5.pages.2 | F6 (kertoo heti aikuiselle) |
| storyA | versions.3-5.pages.3 | F5 + F6 (noudattaa suunnitelmaa yhdessä, lepää) |
| storyA | versions.6-8.pages.1 | F6 (kädet tärisivät, jalat väsyneet, hutera, ärtynyt) |
| storyA | versions.6-8.pages.3 | F6 (kertoo heti aikuiselle) |
| storyA | versions.6-8.pages.4 | F5 + F6 (aikuinen kuuntelee, noudattaa suunnitelmaa yhdessä) |
| storyA | versions.6-8.pages.8 | F6 (kertoo aikuiselle, noudattaa suunnitelmaa) |
| storyA | versions.9-12.pages.1 | F6 (samat oireet) |
| storyA | versions.9-12.pages.3 | F6 (kertoo heti aikuiselle) |
| storyA | versions.9-12.pages.4 | F5 + F6 (noudattaa suunnitelmaa yhdessä) |
| storyA | versions.9-12.pages.10 | F6 (kertoo aikuiselle, noudattaa suunnitelmaa yhdessä) |
| storyB | versions.6-8.pages.1 | F1 (erityinen apulainen; sokeri energiana) |
| storyB | versions.6-8.pages.2 | F3 |
| storyB | versions.6-8.pages.3 | F2 + F4 |
| storyB | versions.6-8.pages.4 | F5 |
| storyB | versions.6-8.pages.5 | F8 |
| storyB | versions.9-12.pages.1 | F1 (sama muotoilu) |
| storyB | versions.9-12.pages.2 | F2 |
| storyB | versions.9-12.pages.3 | F3 |
| storyB | versions.9-12.pages.4 | F4 |
| storyB | versions.9-12.pages.5 | F5 |
| storyB | versions.9-12.pages.6 | F8 |
| guide | 1.welcome | F7 (tunteet ovat normaaleja) |
| guide | 2.what-to-say examples 3-5 | F5, F2 + F4, F8 (leikkiä, halata) |
| guide | 2.what-to-say examples 6-8 | F1, F2 + F4, F5, F7 |
| guide | 2.what-to-say examples 9-12 | F1, F2 + F3, F5, F8 |
| guide | 3.feelings-parents | F4 (ei kenenkään syytä) |
| guide | 4.siblings | F2 (ei johdu mistään, mitä joku on tehnyt) |
| guide | 7.team-questions | no health statement (questions to the team) |
| school | teacher | no health statement (written plan, family or emergency services) |
| school | sibling.facts | F1, F2, F3, F4, F8 |
| school | classPoster.facts | F1, F2, F3, F4, F5, F8 |
| school | bagList | no health statement (fill in with the diabetes team) |
| ui | about.notText | safety statement (not medical advice) |
| ui | disclaimer | safety statement (not medical advice) |

Gendered-form and wording decisions (fi):
- Finnish has no grammatical gender and no gendered third-person pronoun, so no agreement changes were needed.
- Person-first phrasing everywhere: "lapsi, jolla on tyypin 1 diabetes" instead of "diabeetikko" or "diabeettinen lapsi". The verbs "sairastaa" and "sairastua" and the nouns "sairas", "potilas" and "tauti" are avoided in content and listed in `scripts/lint-terms/fi.js`.
- Wobbly and Sparky: no pronoun, no article; "Wobbly on muodoltaan pehmeä ja pyöreä", "Wobblylla on lempeät kasvot", "Sparky on muodoltaan pieni tähti".
- Adults: "aikuinen", "vanhemmat", "isovanhemmat", "hoitajat", "opettaja", "sisarukset", "luokkatoveri", "ystävät" (gender-neutral).
- Facts F1 outside `facts.js` use "erityinen apulainen" (special helper) per D13; "insuliini" only in `facts.js`.
- Everyday term: "verensokeri". Byline: "Kertojana: {name}" (name stands alone). Print Pack: "Tulostuspaketti".
- Word search words keep Finnish letters Ä and Ö (the normalizer maps them to A and O for the grid).

### العربية (ar) - health sentences by key

Native review: not yet done (`nativeReviewed: false`). Character names: ووبلي (Wobbly) and سباركي (Sparky); no pronouns or articles for them.

| File | Key | Relies on |
|------|-----|-----------|
| facts | f1 | F1 |
| facts | f2 | F2 |
| facts | f3 | F3 |
| facts | f4 | F4 |
| facts | f5 | F5 |
| facts | f6 | F6 |
| facts | f7 | F7 |
| facts | f8 | F8 |
| storyA | versions.3-5.pages.1 | F6 (جسمي يرتجف) |
| storyA | versions.3-5.pages.2 | F6 (يخبر شخصًا بالغًا فورًا) |
| storyA | versions.3-5.pages.3 | F5 + F6 (يتبع الخطة، استراحة هادئة) |
| storyA | versions.6-8.pages.1 | F6 (يداي ترتجفان، ساقاي متعبتان، عدم الثبات، انزعاج) |
| storyA | versions.6-8.pages.3 | F6 (يخبر شخصًا بالغًا فورًا) |
| storyA | versions.6-8.pages.4 | F5 + F6 (الشخص البالغ يستمع، يتبعان الخطة معًا) |
| storyA | versions.6-8.pages.8 | F6 (يخبر شخصًا بالغًا، يتبعان الخطة) |
| storyA | versions.9-12.pages.1 | F6 (نفس العلامات) |
| storyA | versions.9-12.pages.3 | F6 (يخبر شخصًا بالغًا فورًا) |
| storyA | versions.9-12.pages.4 | F5 + F6 (يتبعان الخطة معًا) |
| storyA | versions.9-12.pages.10 | F6 (يخبر شخصًا بالغًا، يتبعان الخطة معًا) |
| storyB | versions.6-8.pages.1 | F1 (مساعد خاص؛ السكر للطاقة) |
| storyB | versions.6-8.pages.2 | F3 |
| storyB | versions.6-8.pages.3 | F2 + F4 |
| storyB | versions.6-8.pages.4 | F5 |
| storyB | versions.6-8.pages.5 | F8 |
| storyB | versions.9-12.pages.1 | F1 (الصياغة نفسها) |
| storyB | versions.9-12.pages.2 | F2 |
| storyB | versions.9-12.pages.3 | F3 |
| storyB | versions.9-12.pages.4 | F4 |
| storyB | versions.9-12.pages.5 | F5 |
| storyB | versions.9-12.pages.6 | F8 |
| guide | 1.welcome | F7 (المشاعر طبيعية) |
| guide | 2.what-to-say examples 3-5 | F5, F2 + F4, F8 (اللعب والعناق) |
| guide | 2.what-to-say examples 6-8 | F1, F2 + F4, F5, F7 |
| guide | 2.what-to-say examples 9-12 | F1, F2 + F3, F5, F8 |
| guide | 3.feelings-parents | F4 (ليس خطأ أحد) |
| guide | 4.siblings | F2 (لا يحدث بسبب شيء فعله أحد) |
| guide | 7.team-questions | no health statement (questions to the team) |
| school | teacher | no health statement (written plan, family or emergency services) |
| school | sibling.facts | F1, F2, F3, F4, F8 |
| school | classPoster.facts | F1, F2, F3, F4, F5, F8 |
| school | bagList | no health statement (fill in with the diabetes team) |
| ui | about.notText | safety statement (not medical advice) |
| ui | disclaimer | safety statement (not medical advice) |

Gendered-form and wording decisions (ar):
- First person is written only with verbs (أخبرت، شعرت، جلست، تصرفت، تحليت), which carry no gender in the 1st person singular; no gendered first-person adjective, participle or noun is used.
- Feeling words are nouns (فرح، فخر، شجاعة، هدوء، حماس، خجل، قلق، خوف، غضب، حزن، تعب، إحباط). Prompts use 1st-person verbs (يمكنني، أخاف، أتطلع) and never address the child with a gendered 2nd-person form.
- Wobbly and Sparky take no pronoun and no article; their names are repeated. Verb agreement is non-human only (ووبلي as a cloud, سباركي as a star); no هي/هو/لها/له refer to them.
- People: الطفل (generic), الكبار, شخص بالغ, الشخص البالغ, الوالدان, الأهل, الإخوة والأخوات, الأصدقاء, الهيئة التعليمية, مقدمو الرعاية, الأجداد, زملاء الصف, التلميذ. Avoided: مريض, مصاب, داء, مريض سكري, مريض (patient).
- Condition name: "السكري من النمط الأول" (no "داء" or "مرض"); "الأنسولين" only in `facts.js`; F1 outside `facts.js` uses "مساعد خاص".
- Everyday term: "سكر الدم". Byline: "برواية: {name}" (name stands alone). Print Pack: "حزمة الطباعة".
- Word search is disabled for Arabic (D7); the word lists are kept only for structural parity with English.
- Egyptian/neutral simplification: verbs such as "تسبّب" are used for causes, never "هو السبب", so negated reassurance ("لم تكن أنت السبب") passes the lint.

## Checklist for a pediatric diabetes professional

- [ ] Facts F1-F8 match current, plain-language guidance for young children and families.
- [ ] No sentence gives treatment instructions, amounts, numbers, targets or device instructions.
- [ ] Story A (all versions) uses only F6 and shows telling a grown-up and following the plan, with no treatment detail.
- [ ] Story B uses only F1-F5 and F8, including the simplified wording "a special helper" for F1.
- [ ] The Family Guide (pages 1-8) contains no medical instruction and its example sentences rely only on F1-F4 and F8.
- [ ] School and caregiver pages: teacher note, caregiver card, sibling page, class poster, bag list are safe.
- [ ] Feelings cards and prompts do not give health instructions.
- [ ] Certificates reward only courage, effort, kindness, curiosity, patience and teamwork.
- [ ] Emergency number field and caregiver card wording are appropriate for the target regions.
- [ ] The About and Safety page is accurate about what the site is and is not.
- [ ] After review, set `reviewedBy` in `site.config.js` and record date and reviewer.

## Checklist for each native-speaker reviewer

For each language, check and tick:

- [ ] Translations are natural, warm and correct for children and families.
- [ ] No gendered first-person adjectives, participles or nouns (es, fr, de, ar).
- [ ] No pronouns or gendered articles for Wobbly/Sparky (es, fr, de, ar); character names are natural.
- [ ] No gendered singular nouns for people; plural or person-based wording is used.
- [ ] "Blood sugar" wording is the common everyday term a parent would recognize.
- [ ] Diacritics and typography are correct (tr, fi, es, de, fr, ar).
- [ ] French spacing before ? ! : ; uses narrow no-break spaces.
- [ ] Arabic joins correctly, uses ، and ؟ and has no forced diacritics; RTL reading order is natural.
- [ ] The `{name}` placeholder always stands alone with no attached endings or prefixes.
- [ ] Word search words are positive, neutral and use the language's alphabet and uppercasing rules.
- [ ] No forbidden content slipped through the lint.
- [ ] After review, set `nativeReviewed: true` for the language in `content/languages.js`.
