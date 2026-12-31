export const dentists = [
  {
    id: 'amara-ellison', name: 'Amara Ellison', role: 'Restorative and implant dentistry', image: 'dentist-1',
    alt: 'A dentist in a white coat standing side-on, looking out of frame',
    quote: 'The plan is the treatment. The rest is carrying it out carefully.',
    bio: ['Amara leads the longer, more complex plans at the studio: missing teeth, failing crowns, mouths that have been patched for years.', 'New patients are often surprised by how little happens at the first visit. Amara prefers to photograph, scan, think, and call a few days later with a plan that has been slept on.'],
    focus: ['Dental implants', 'Crowns and onlays', 'Second opinions'],
  },
  {
    id: 'idris-halden', name: 'Idris Halden', role: 'General and preventive dentistry', image: 'dentist-2',
    alt: 'A dentist in grey scrubs smiling beside a patient chair',
    quote: 'If you leave knowing exactly what I saw, it was a good appointment.',
    bio: ['Idris looks after most routine examinations and has a particular way with people who have not seen a dentist in a long time.', 'Expect a model tooth in one hand and a plain explanation. Idris would rather draw the problem twice than have you nod politely once.'],
    focus: ['Examinations', 'Nervous patients', 'Fillings and root canals'],
  },
  {
    id: 'tomas-verhoeven', name: 'Tomas Verhoeven', role: 'Oral surgery', image: 'dentist-3',
    alt: 'A dentist in green scrubs and glasses, smiling while adjusting equipment',
    quote: 'Calm is a clinical skill. You can practise it.',
    bio: ['Tomas handles extractions and surgical appointments, and narrates each step for patients who want to know, or keeps quiet for those who do not.', 'Every surgical patient gets a call from Tomas the following day. It is a short call, and it is always made.'],
    focus: ['Extractions', 'Implant placement', 'Aftercare'],
  },
  {
    id: 'lucia-fenn', name: 'Lucia Fenn', role: 'Cosmetic dentistry and aligners', image: 'dentist-4',
    alt: 'A dentist in a white coat seated with arms folded, smiling',
    quote: 'I like work that nobody notices, including the patient after a week.',
    bio: ['Lucia plans aligner courses, whitening and bonding, usually with a camera close by and the blinds fully open.', 'A fair number of consultations end with Lucia recommending less than the patient came in for.'],
    focus: ['Clear aligners', 'Composite bonding', 'Whitening'],
  },
]

export const steps = [
  { id: 'first-consultation', title: 'First consultation', short: 'Forty-five minutes, mostly conversation. We look, photograph and listen before anyone suggests anything.', image: 'consult-desk', alt: 'A dentist showing a dental X-ray on a tablet to a visitor across a desk',
    body: ['Your first visit is set aside for talking and looking. We ask about your health, your history with dentists and what brought you in. Then we examine your teeth and gums and take photographs, and X-rays if they are justified.', 'No treatment happens at this visit unless you are in pain and want help that day.'], note: 'Bring a list of your medicines and any recent X-rays.' },
  { id: 'understanding-options', title: 'Understanding your options', short: 'You see what we see, on screen, with every reasonable option set out. Waiting is usually one of them.', image: 'consult-tablet', alt: 'A dentist explaining an X-ray on a tablet to a patient in the chair',
    body: ['We go through your photographs together and set out the options in plain language: what each one involves, how long it takes, what could go wrong, what it costs and what happens if you do nothing.', 'The plan is sent to you in writing. We do not ask for a decision in the room.'], note: 'Take the plan home. Show it to someone else if you like.' },
  { id: 'appointments', title: 'Your appointments', short: 'One patient, one room, no double booking. You know what will happen before the chair moves.', image: 'consult-model', alt: 'A dentist holding a tooth model while talking with a patient',
    body: ['At the start of each visit your dentist explains what is planned and roughly how long it will take. We book one patient at a time per room, so there is space to pause.', 'If an appointment is going to run differently from the plan, we stop and tell you first.'], note: 'If we are running more than ten minutes late, we text you.' },
  { id: 'comfort', title: 'Comfort', short: 'A raised hand stops everything. Blankets, headphones and quiet are there if you want them.', image: 'table-light', alt: 'A chair and small round table with a cup, striped by light through a curtain',
    body: ['Agree a signal with us at the start. Raise a hand and we stop, for any reason, without having to explain. You can ask for numbing gel before an injection, breaks, headphones, a blanket or a running commentary.', 'Dentistry is not always free of discomfort, and we will not tell you it is. We will tell you what to expect and what we can do about it.'], note: 'Tell us you are nervous when you book, and we will add time.' },
  { id: 'follow-up', title: 'Follow-up and care', short: 'A call the next day after longer treatment, a written summary, and a review when it is useful.', image: 'consult-mirror', alt: 'An older patient smiling into a hand mirror beside a dentist',
    body: ['After longer treatment we call you the next day. You leave every visit with a written summary and clear instructions, including which symptoms are normal and which mean you should ring us.', 'We then agree a review interval that fits your teeth, not a standard six months.'], note: 'Urgent problem after hours? The answerphone tells you who to call.' },
]

export const faqs = [
  ['How do I book a first consultation?', 'Use the request form and choose a day and time that suit you. In a working practice, the front desk would then confirm by phone or email. On this demonstration site, nothing is sent.'],
  ['What happens at the first visit?', 'A conversation, an examination and photographs, over about forty-five minutes. You leave with a written summary. Treatment is planned for another day unless you need urgent help.'],
  ['I am nervous about dentists. Can you help?', 'Tell us when you book. We allow extra time, agree a stop signal and go at your pace. You are also welcome to visit just to see the room and meet the dentist.'],
  ['Will I know the cost before treatment starts?', 'Yes. You receive a written plan with the cost of each option before you decide. If something changes along the way, we stop and discuss it first.'],
  ['Do you see children?', 'Yes, from their first tooth. Early visits are short and are mainly about getting used to the chair.'],
  ['What if I have a dental emergency?', 'Call as early in the day as you can, because we hold time for urgent appointments. For heavy bleeding, difficulty breathing or swelling that is spreading, go straight to emergency medical care.'],
]

// Written for the concept. Deliberately not attributed to named or pictured people.
export const testimonials = [
  { q: 'I was shown three options, and the dentist’s own recommendation was the least expensive one.', who: 'Sample patient, restorative plan' },
  { q: 'Nobody told me off for staying away nine years. We just started from where I was.', who: 'Sample patient, first consultation' },
  { q: 'They raised the blind, turned the lamp off and asked me to look again. The shade I had picked was far too white.', who: 'Sample patient, whitening' },
]

// Ordered so that the gallery's three columns end at nearly the same height.
export const smiles = [
  { image: 'smile-1', alt: 'A man with dark hair tied back, smiling broadly', kind: 'Portraits' },
  { image: 'smile-8', alt: 'Close view of a wide, natural smile', kind: 'Close-ups' },
  { image: 'smile-2', alt: 'An older man with a white beard, seated and smiling', kind: 'Portraits' },
  { image: 'smile-10', alt: 'A patient in a dental chair, smiling at someone out of frame', kind: 'In the studio' },
  { image: 'smile-6', alt: 'Black and white portrait of a smiling woman resting chin on hand', kind: 'Portraits' },
  { image: 'smile-5', alt: 'Half of a smiling man’s face against a pale wall', kind: 'Close-ups' },
  { image: 'smile-3', alt: 'A man in a grey jumper smiling by a bright window', kind: 'Portraits' },
  { image: 'smile-9', alt: 'Close profile view of lips and natural teeth in low light', kind: 'Close-ups' },
  { image: 'consult-over', alt: 'A patient and dentist seen from behind, looking at a screen', kind: 'In the studio' },
  { image: 'smile-7', alt: 'A man with curly hair in a black roll-neck, smiling', kind: 'Portraits' },
]
