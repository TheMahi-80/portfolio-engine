# Client intake form (doctors)

Send this to the doctor or their assistant, or fill it in together on a call.
Each answer names the config field it goes into (`→ field`), so building the
site is copy and paste. Keep the filled form in `karigor-ops`.

**For every text answer, ask for both English and Bangla.** If the client
only gives one, write the other yourself and get it approved before launch.
Bangla spelling, honorifics (ডা., অধ্যাপক) and chamber names must come from
the client.

---

## A. The doctor

| # | Question | English | বাংলা | → field |
|---|---|---|---|---|
| A1 | Full name, as patients know it ("Dr. Ayesha Rahman") | | | `doctor.name` |
| A2 | Speciality ("Gynecologist & Obstetrician") | | | `doctor.title` |
| A3 | Degrees exactly as on the prescription pad ("MBBS, FCPS (Gynae & Obs)") | | n/a | `doctor.degrees` |
| A4 | BMDC registration number | | n/a | `doctor.bmdcReg` |
| A5 | Current post and institution ("Associate Professor, Dhaka Medical College") | | | `doctor.designation` |
| A6 | Years in practice (a number) | | n/a | `doctor.yearsExperience` |
| A7 | About the doctor: 2–4 short paragraphs (approach, focus, languages spoken) | | | `doctor.bio` |
| A8 | One line for the top of the page ("Caring for women's health for 15 years") | | | `hero.tagline` |

## B. Chambers (one block per chamber)

| # | Question | English | বাংলা | → field |
|---|---|---|---|---|
| B1 | Chamber / hospital name | | | `chambers[].name` |
| B2 | Full address (road, area, city) | | | `chambers[].address` |
| B3 | Days ("Sat–Thu", "Sun, Tue, Thu") | | | `chambers[].days` |
| B4 | Time ("5pm–9pm") | | | `chambers[].time` |
| B5 | Phone number for booking a serial here | | n/a | `chambers[].serialPhone` |
| B6 | Google Maps link (open the place in Maps → Share → Copy link) | | n/a | `chambers[].mapUrl` |
| B7 | Anything patients should know ("Closed on public holidays") | | | `chambers[].note` |
| B8 | Photo of the chamber (outside or reception) | file | | `chambers[].photo` |

The first chamber is the main one: its hours appear at the top of the page.

## C. Treatments (5–9 is ideal)

For each treatment: a short title and one sentence describing it, in both
languages → `services[]`. Examples: "Diabetes care", "Thyroid disorders",
"Pregnancy check-ups". (Karigor picks a matching icon.)

| Title (English) | Title (বাংলা) | One sentence (English) | One sentence (বাংলা) |
|---|---|---|---|
| | | | |

## D. Education and experience

**Degrees** (newest first) → `qualifications[]`

| Degree | Institution | Year |
|---|---|---|
| | | |

**Work history** (newest first) → `experience[]`

| Role | Place | Years ("2015 – 2020", "2021 – present") |
|---|---|---|
| | | |

## E. Patient reviews (optional)

Only real reviews, and only with the patient's permission. Ask how each
patient wants to be named ("Rina A.", or initials only) → `testimonials[]`.

| Name as shown | Review text | Context ("Patient since 2019") | Stars (1–5) |
|---|---|---|---|
| | | | |

## F. Common questions (optional, 4–8)

What do patients ask the assistant most? (Fees, reports to bring, online
consultation, whether to fast before tests.) → `faq[]`

| Question | Answer |
|---|---|
| | |

## G. Contact

| # | Question | Answer | → field |
|---|---|---|---|
| G1 | WhatsApp number for patients (with country code) | | `contact.whatsapp` |
| G2 | Main phone number | | `contact.phone` |
| G3 | Email (optional) | | `contact.email` |
| G4 | Show a map on the page? If yes, which chamber? | | `contact.mapEmbedUrl` |
| G5 | Facebook page / YouTube / LinkedIn / Instagram links | | `socials.*` |
| G6 | Show a floating WhatsApp button? (recommended: yes) | | `features.whatsappButton` |

## H. Photos

Send originals from the phone or camera (not screenshots, and not through
WhatsApp, which shrinks them). Use Google Drive or email "as file".

- [ ] **Doctor portrait**: upright, face and shoulders, plain background,
      good light, looking at the camera. Formal or white coat. → `doctor.photo`
- [ ] **Chamber photos**, one per chamber, landscape. → `chambers[].photo`
- [ ] **Gallery** (optional, 3–9): reception, consultation room, equipment,
      certificates, with a one-line description of each. → `gallery[]`
- [ ] **Logo** (optional), if the chamber or doctor has one. → `site.logo`

Make sure no patient is identifiable in any photo.

## I. Look and feel

| # | Question | Answer | → field |
|---|---|---|---|
| I1 | Website languages, and which one opens first (English or Bangla) | | `site.languages` |
| I2 | Brand colors, if any (from the logo or prescription pad). Otherwise pick from the demo. | | `theme.primary`, `theme.accent` |
| I3 | Style after seeing the demo: **Classic** (traditional, serif), **Modern** (bold, current) or **Minimal** (quiet, editorial) | | `theme.style` |
| I4 | Top section: portrait beside the text, round photo above centered text, or a full-width photo behind the text | | `layout.hero` |
| I5 | Anything to leave out (gallery, reviews, FAQ…) | | `layout.hide` |
| I6 | Any wording to change ("Book serial" → "Get appointment") | | `strings` |

## J. Domain and launch

| # | Question | Answer | → field |
|---|---|---|---|
| J1 | Do you already own a domain? Which one, and where was it bought (registrar)? | | `site.url` |
| J2 | If not: preferred names (we check availability) | | |
| J3 | Who has the registrar login? (Needed once, to point the domain to the website.) | | |
| J4 | Launch date, or any deadline | | |

## K. Approval

- [ ] I confirm the information above is correct and that I have the right
      to publish the photos and reviews.

Name: ______________________ Date: ____________
