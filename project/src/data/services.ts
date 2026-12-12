import { SITE, waEnquiryLink } from '@/data/site';

export interface ServiceArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  image: string;
  imageAlt: string;
  intro: string;
  article: ServiceArticleSection[];
  involves: string[];
  howItWorks: string[];
  expectations: string[];
  faqs: ServiceFaq[];
}

export const DISCLAIMER_NOTE =
  'Consultations are for guidance and reflection only. They do not replace qualified medical, mental-health, legal or financial advice, and no particular outcome is promised.';

export const SERVICES: Service[] = [
  {
    slug: 'palm-reader',
    title: 'Palm Reader',
    short:
      'A traditional palm reading exploring the lines and shapes of your hands, offering thoughtful reflection on life, character and direction.',
    image:
      'https://images.pexels.com/photos/7221656/pexels-photo-7221656.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Palm reading session with candles and spiritual objects',
    intro:
      'Palmistry is one of the oldest forms of divination, practised across cultures for thousands of years. In a palm reading session with Psychic Veera, the lines, mounts and proportions of your hands are read as a map of character, temperament and the themes currently shaping your journey.',
    article: [
      {
        heading: 'The Tradition of Palmistry',
        paragraphs: [
          'Palmistry has been practised in India, China, Persia and Europe for millennia. Rather than a party trick, traditional palm reading treats the hand as a living record: the heart line, head line, life line and fate line are read alongside the shape of the fingers and the texture of the skin.',
          'Many people find that a palm reading gives language to things they have felt quietly for years. It is a reflective, personal experience — an hour set aside to think carefully about who you are and where you are heading.',
          'Veera reads both hands during a consultation, in the tradition of comparing the inherited patterns of one hand with the choices and changes visible in the other.',
        ],
      },
      {
        heading: 'What a Reading Can Offer',
        paragraphs: [
          'A palm reading is best approached as a conversation about your life, guided by what the hands suggest. Clients commonly bring questions about relationships, career direction, family and major decisions.',
          'No two hands are alike, and no two readings are alike. The session is tailored entirely to you and the questions you bring.',
        ],
      },
    ],
    involves: [
      'A relaxed, unhurried examination of both hands',
      'Discussion of the major and minor lines and what they traditionally suggest',
      'Time for your own questions throughout the session',
      'A private, respectful setting for personal topics',
    ],
    howItWorks: [
      'You make an enquiry by WhatsApp or telephone and briefly describe what you are looking for',
      'A convenient time is agreed for your consultation, in person or by phone',
      'During the session you are welcome to ask questions at any point',
      'You leave with your own reflections and, if you wish, notes from the reading',
    ],
    expectations: [
      'A calm, welcoming conversation — nothing to prepare in advance',
      'Honest, thoughtful discussion rather than theatrical predictions',
      'Complete privacy regarding everything discussed',
      'Guidance framed as reflection and possibility, never as certainty',
    ],
    faqs: [
      {
        q: 'How long does a palm reading take?',
        a: 'Most readings last between 30 and 60 minutes depending on the questions you bring. Nothing is rushed.',
      },
      {
        q: 'Do I need to prepare anything?',
        a: 'No preparation is needed. Simply have a few questions in mind if there are particular areas of life you would like to focus on.',
      },
      {
        q: 'Can a palm reading be done remotely?',
        a: 'Yes. Photographs of both palms can be used for a remote consultation arranged by telephone or WhatsApp.',
      },
      {
        q: 'Will the reading predict my future?',
        a: 'A palm reading offers reflection and perspective on themes in your life. It is not a guarantee of any particular future event, and no outcome is promised.',
      },
    ],
  },
  {
    slug: 'stop-separation-and-divorce',
    title: 'Stop Separation and Divorce',
    short:
      'Compassionate consultation for couples facing separation, helping you understand what has gone wrong and explore a path towards reconciliation.',
    image:
      'https://images.pexels.com/photos/30268256/pexels-photo-30268256.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A couple holding hands wearing gold rings',
    intro:
      'When a marriage or long partnership reaches breaking point, it can feel as though everything you built is slipping away. This consultation is for people who are not ready to give up — who want to understand what has truly gone wrong and whether the relationship can be brought back from the edge.',
    article: [
      {
        heading: 'Understanding How Relationships Reach Crisis',
        paragraphs: [
          'Separation rarely happens overnight. Misunderstanding builds on misunderstanding, communication narrows, and outside pressures — family, work, money, jealousy — quietly pull two people apart. By the time separation is spoken aloud, both partners are often exhausted and unable to hear each other.',
          'Astrology offers a different lens. By looking at the timings and pressures influencing both partners, a consultation can help you see the situation less as a verdict and more as a difficult passage — one that may respond to patience, honesty and the right kind of effort.',
        ],
      },
      {
        heading: 'A Balanced, Respectful Approach',
        paragraphs: [
          'Veera approaches every separation consultation with care for both partners. The goal is clarity: understanding what can realistically be rebuilt, what both of you truly want, and what steps give the relationship its best chance.',
          'No genuine reconciliation can be forced. Any guidance offered respects the freedom and dignity of everyone involved, and no particular outcome is promised. Where a situation needs professional counselling, legal advice or specialist support, you will be encouraged to seek it alongside any spiritual work.',
        ],
      },
    ],
    involves: [
      'A confidential discussion of your relationship history and current difficulties',
      'An astrological look at the pressures and timings affecting the partnership',
      'Practical and spiritual suggestions for restoring communication',
      'Ongoing support available for couples working through reconciliation',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone with a brief outline of your situation',
      'Share the details you are comfortable sharing — everything stays private',
      'Receive an honest assessment and a considered plan for the way forward',
      'Check in as things develop; support continues as long as it is helpful',
    ],
    expectations: [
      'Compassion for both partners and their families',
      'Straightforward talk about what is realistic — no false hope is sold',
      'Respectful guidance that never targets or harms another person',
      'Encouragement to use professional relationship and legal support where appropriate',
    ],
    faqs: [
      {
        q: 'Can you guarantee my partner will come back?',
        a: 'No — and you should be wary of anyone who promises that. This consultation helps you understand the situation and act wisely; it cannot control another person\'s will.',
      },
      {
        q: 'My partner does not want to take part. Can we still work together?',
        a: 'Yes. Much of this work begins with you — your understanding, your approach and your wellbeing — and many clients find that changes on their own side shift the situation.',
      },
      {
        q: 'Is this confidential?',
        a: 'Entirely. Everything discussed stays between you and Veera.',
      },
      {
        q: 'Should I still speak to a solicitor or counsellor?',
        a: 'If legal or emotional matters are serious, professional advice is always encouraged. Spiritual consultation works alongside qualified professional care, not instead of it.',
      },
    ],
  },
  {
    slug: 'spiritual-healing',
    title: 'Spiritual Healing',
    short:
      'Gentle energy work and guided spiritual practice to release heaviness, restore calm and reconnect you with your own strength.',
    image:
      'https://images.pexels.com/photos/6998270/pexels-photo-6998270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A woman receiving a holistic healing session indoors',
    intro:
      'There are seasons when life feels heavier than it should — when rest does not refresh, the mind will not settle, and a sense of lightness seems out of reach. Spiritual healing is a gentle, non-invasive practice that works with prayer, breath, energy and intention to help release that weight.',
    article: [
      {
        heading: 'What Spiritual Healing Means Here',
        paragraphs: [
          'Spiritual healing as practised by Veera is a contemplative, devotional practice. Sessions draw on prayer, traditional energy work and quiet guided practice, aimed at helping you release tension and fear and reconnect with a sense of peace.',
          'It is a complementary practice. It sits alongside — never instead of — proper medical or psychological care, and it is offered with full respect for your own beliefs and background.',
        ],
      },
      {
        heading: 'Who This Helps',
        paragraphs: [
          'People come to spiritual healing during grief, stress, disturbed sleep, periods of bad luck that seem endless, or simply a feeling of being spiritually drained. The aim of every session is the same: that you leave lighter than you arrived.',
          'Healing is gentle and unhurried. You remain fully aware and in control throughout, and nothing is done without your understanding and consent.',
        ],
      },
    ],
    involves: [
      'An unhurried conversation about how you have been feeling',
      'Gentle energy and prayer-based healing work',
      'Simple practices you can continue at home',
      'A peaceful, private setting — in person or remotely',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone and describe how you have been feeling',
      'A session time is agreed that suits you, remotely or in person',
      'The session itself is calm and conversational, with healing work at its centre',
      'Follow-up sessions are arranged only if you find them helpful',
    ],
    expectations: [
      'A warm, judgement-free welcome whatever your background',
      'A session that respects your beliefs and boundaries',
      'Support that complements — and never replaces — professional healthcare',
      'Privacy and dignity throughout',
    ],
    faqs: [
      {
        q: 'Do I need to be religious?',
        a: 'No. People of all faiths and of none find spiritual healing helpful. The practice is offered with respect for whatever you believe.',
      },
      {
        q: 'Can healing cure illness?',
        a: 'No medical cure is offered or promised. Spiritual healing supports wellbeing and peace of mind; it does not replace doctors, therapists or medication. Always keep your existing medical care in place.',
      },
      {
        q: 'How many sessions will I need?',
        a: 'It varies. Some people find one session enough; others prefer a short series. There is never pressure to book more.',
      },
      {
        q: 'Can healing be done remotely?',
        a: 'Yes. Many clients receive healing sessions by phone and find them just as restful.',
      },
    ],
  },
  {
    slug: 'return-lost-love-spell',
    title: 'Return Lost Love Spell',
    short:
      'Traditional ritual work and heartfelt guidance for those hoping to rekindle a lost relationship, approached honestly and respectfully.',
    image:
      'https://images.pexels.com/photos/6822851/pexels-photo-6822851.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Red roses with candlelight, a romantic setting',
    intro:
      'Losing someone you still love is one of life\'s quiet heartaches. This service is for those who believe a relationship ended too soon — who want to explore, honestly and respectfully, whether the connection can be rekindled.',
    article: [
      {
        heading: 'An Honest Word Before You Begin',
        paragraphs: [
          'Love spell work is among the most requested — and most misrepresented — services in this field. Veera practises it traditionally but tells every client the truth up front: no ritual can force another person\'s heart, and anyone promising a guaranteed reunion is not being straight with you.',
          'What this work can do is address the spiritual and emotional blockages around the relationship, support your own peace and confidence, and — where the connection still genuinely exists — help create the conditions in which reunion becomes possible.',
        ],
      },
      {
        heading: 'How the Work Proceeds',
        paragraphs: [
          'Each case begins with your story: how the relationship was, how it ended, and what has happened since. Ritual work, prayer and traditional practice are then tailored to your situation.',
          'You will always be told if the honest reading of your situation is that letting go may be the kinder path. That advice is given with care, and you will never be pressured into continued sessions that are not serving you.',
        ],
      },
    ],
    involves: [
      'A private telling of your story, without judgement',
      'Traditional ritual and prayer work tailored to your circumstances',
      'Honest feedback about the likelihood of reconciliation',
      'Support for your own peace of mind throughout the process',
    ],
    howItWorks: [
      'Message by WhatsApp or telephone to share a brief outline of your situation',
      'A confidential consultation explores what happened and what you hope for',
      'If ritual work is appropriate, it is arranged and explained to you',
      'You are kept informed and supported — with no pressure to continue',
    ],
    expectations: [
      'Complete confidentiality about every detail you share',
      'Respectful work that seeks to influence no one against their will',
      'Honest answers, even when they are not the ones hoped for',
      'No guarantees of reunion — only sincere, traditional work done with care',
    ],
    faqs: [
      {
        q: 'Will the spell definitely bring them back?',
        a: 'No honest practitioner can promise that. This work supports reunion where the connection genuinely exists; it cannot override another person\'s free will.',
      },
      {
        q: 'How long does spell work take?',
        a: 'Traditional practice suggests allowing time — weeks rather than days. You will be given an honest estimate for your situation.',
      },
      {
        q: 'Is this safe? I have heard frightening things.',
        a: 'This work is gentle and done for reconciliation only. Nothing is used to harm, control or punish anyone.',
      },
      {
        q: 'What if I decide to stop?',
        a: 'You may stop at any time, for any reason. No one will pressure you to continue.',
      },
    ],
  },
  {
    slug: 'removing-witchcraft',
    title: 'Removing Witchcraft',
    short:
      'Traditional cleansing and protection for those who believe witchcraft or harmful rituals have touched their lives or their home.',
    image:
      'https://images.pexels.com/photos/7190309/pexels-photo-7190309.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A hand engaged in a spiritual ritual with herbs and bottles',
    intro:
      'When misfortune arrives all at once — health, home, relationships and livelihood strained together — some people sense something older and darker at work. This service offers traditional cleansing and protection for those who believe witchcraft has touched their lives.',
    article: [
      {
        heading: 'Recognising the Signs People Report',
        paragraphs: [
          'Across generations, certain patterns lead people to seek this help: a run of misfortune that began abruptly and refuses to lift, disturbing dreams, heaviness in the home, objects moved or found unexplained, and conflict erupting in a household that was once peaceful.',
          'Whatever the true cause — spiritual or otherwise — the fear and disruption are real, and they deserve a serious, respectful response rather than dismissal or scaremongering.',
        ],
      },
      {
        heading: 'Cleansing and Protection Work',
        paragraphs: [
          'Veera uses traditional cleansing methods — purification rituals, protective prayers and household cleansing — worked calmly and without drama. Equally important is closing the door against return: you will be shown simple protections to keep your home and family steady afterwards.',
          'You will never be told something is wrong simply to frighten you into more sessions. Honest assessment comes first, and some enquiries end with the reassurance that no dark influence is present at all.',
        ],
      },
    ],
    involves: [
      'A careful, private discussion of the disturbances you have experienced',
      'An honest assessment of whether spiritual work is genuinely needed',
      'Traditional cleansing rituals for you and, if needed, your home',
      'Simple ongoing protections you can maintain yourself',
    ],
    howItWorks: [
      'Contact by WhatsApp or telephone to describe what has been happening',
      'A confidential assessment determines the nature of the problem',
      'Cleansing work is arranged and carried out with full explanation',
      'Follow-up contact confirms that the household has settled',
    ],
    expectations: [
      'A calm, serious response — no theatrics, no fear-selling',
      'Truthful assessment even when it means less work for you to buy',
      'Complete discretion within your family and community',
      'Clear aftercare so you feel protected, not dependent',
    ],
    faqs: [
      {
        q: 'How will I know if witchcraft is really involved?',
        a: 'You do not need to know before you enquire. The first step is an honest assessment — and you may be told that ordinary causes look more likely, which saves you worry and money.',
      },
      {
        q: 'Is the cleansing safe for children and pets?',
        a: 'Yes. The rituals used are peaceful purification practices, entirely safe to perform around your household.',
      },
      {
        q: 'Will it come back?',
        a: 'Part of the work is teaching you simple, traditional protections so that your home stays steady. If anything does return, you will know exactly who to call.',
      },
      {
        q: 'Do you need to visit my home?',
        a: 'Many cleansings are done remotely. If a home visit is genuinely needed, it will be discussed with you plainly beforehand.',
      },
    ],
  },
  {
    slug: 'negative-energy-removal',
    title: 'Negative Energy Removal',
    short:
      'Cleansing sessions to clear heaviness, tension and lingering negativity from yourself, your home or your workplace.',
    image:
      'https://images.pexels.com/photos/6633822/pexels-photo-6633822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Hands lighting a sage smudge stick for spiritual cleansing',
    intro:
      'Rooms can hold arguments. Homes can hold grief. Workplaces can hold tension. When negativity lingers long enough, people begin to feel it in their own minds and bodies. Negative energy removal is a gentle cleansing practice that refreshes spaces and spirits alike.',
    article: [
      {
        heading: 'Where Negativity Collects',
        paragraphs: [
          'People most often seek this service after conflict at home, a period of illness, a business that has stopped flowing, or a move into a property that simply "feels wrong". Businesses ask for cleansing after periods of quarrelling among staff or persistent bad luck.',
          'Cleansing works on the classical principle that stagnant, heavy energy can be moved and freshened — through smoke, sound, prayer and intention — leaving a space that feels lighter and a mind that rests easier.',
        ],
      },
      {
        heading: 'A Fresh Start for Spaces and Spirits',
        paragraphs: [
          'Sessions are unhurried and practical. Alongside the cleansing itself, you will receive plain advice on keeping your environment clear: light, air, order and a few traditional touches that take minutes a week.',
          'The aim is that you feel the difference — and that you feel equipped to maintain it yourself rather than depending on repeated visits.',
        ],
      },
    ],
    involves: [
      'Cleansing of yourself, your home or your business premises',
      'Smoke, sound and prayer-based traditional methods',
      'Plain, practical aftercare advice for keeping spaces fresh',
      'Remote sessions available where a visit is not practical',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone describing the space or situation',
      'A session — on site or remote — is arranged at a convenient time',
      'The cleansing is carried out calmly and explained as it proceeds',
      'Simple aftercare keeps the benefit with you long-term',
    ],
    expectations: [
      'A noticeable sense of lightness and quiet afterwards',
      'Respectful, quiet work with no disruption to your household',
      'Honest advice — including when the answer is practical rather than spiritual',
      'No pressure toward further sessions',
    ],
    faqs: [
      {
        q: 'How long does a cleansing take?',
        a: 'Most sessions take between one and two hours depending on the size of the space and what is needed.',
      },
      {
        q: 'Is smoke used? I have children or allergies.',
        a: 'Smoke-free methods are available and work just as well. Mention this when you enquire and the session will be adapted.',
      },
      {
        q: 'Can you cleanse a business premises?',
        a: 'Yes. Shops, offices and restaurants are commonly cleansed, usually outside working hours.',
      },
      {
        q: 'How often should a space be cleansed?',
        a: 'Once is usually enough with good aftercare. Some clients like a refresh at the turn of a season or after a difficult period.',
      },
    ],
  },
  {
    slug: 'marriage-related-problem',
    title: 'Marriage Related Problem',
    short:
      'Astrological guidance and personal consultation for difficulties in marriage — misunderstanding, distance, family pressure and more.',
    image:
      'https://images.pexels.com/photos/13456843/pexels-photo-13456843.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A couple\'s hands showing wedding rings',
    intro:
      'Every marriage passes through difficult seasons. Some are weathered together; some harden into distance, silence and resentment. This consultation offers couples and individuals a confidential space to untangle what has gone wrong — with astrological insight into the timings and pressures at play.',
    article: [
      {
        heading: 'Common Threads Behind Marital Difficulty',
        paragraphs: [
          'In consultation, marital problems tend to follow a handful of familiar threads: communication that has stopped being kind, interference from in-laws or extended family, financial strain, differences over children, or the simple erosion of two people who stopped truly seeing each other.',
          'Astrology adds a useful dimension: an understanding of the periods of pressure each partner is moving through, which helps explain why a marriage that managed well for years can suddenly feel impossible. Difficult passages pass, and knowing where you are in one changes how you act within it.',
        ],
      },
      {
        heading: 'Working Toward Peace',
        paragraphs: [
          'Sessions are available to one partner or both, always without taking sides. Where families are involved — as they so often are — guidance includes how to hold boundaries with grace rather than escalating conflict.',
          'The aim is a marriage with more peace in it than it had before you came. If a situation genuinely calls for professional counselling or legal advice, you will be told so plainly.',
        ],
      },
    ],
    involves: [
      'A confidential conversation about the difficulties in the marriage',
      'Astrological insight into the timings and pressures affecting both partners',
      'Practical and spiritual guidance for restoring harmony',
      'Support with family dynamics where extended family is involved',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone in confidence',
      'Share what you are comfortable sharing — one partner or both may attend',
      'Receive honest guidance and clear suggestions for the way forward',
      'Return for follow-up as the situation develops, if it helps',
    ],
    expectations: [
      'No judgement and no taking of sides',
      'Complete privacy for everything discussed',
      'Respect for marriage as a bond worth working for',
      'Honest direction toward professional help where it is truly needed',
    ],
    faqs: [
      {
        q: 'Do both partners need to attend?',
        a: 'No. Many consultations begin with one partner, and that is often enough to start changing the situation at home.',
      },
      {
        q: 'We argue about the same thing every week. Can this help?',
        a: 'Recurring arguments usually have a deeper root than their subject. Untangling the root — often a matter of feeling unheard or unsupported — is exactly what these sessions are for.',
      },
      {
        q: 'Is my family situation judged? We have an unconventional setup.',
        a: 'No judgement is offered on anyone\'s circumstances. Every household is met as it is.',
      },
      {
        q: 'Will astrology say whether our marriage will survive?',
        a: 'Astrology illuminates pressures and timings, not verdicts. Marriages are made and mended by the people in them, and guidance is offered in that spirit.',
      },
    ],
  },
  {
    slug: 'kaala-jadoo-removal',
    title: 'Kaala Jadoo Removal',
    short:
      'Traditional removal and protection from kaala jadoo — black magic — worked with time-honoured methods, calmly and in complete confidence.',
    image:
      'https://images.pexels.com/photos/7978246/pexels-photo-7978246.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Hands holding potion bottles in a mystical ritual setting',
    intro:
      'Kaala jadoo — black magic — is a fear older than memory, and one that remains very real in many households. Whether or not others believe, the suffering of the person living under that fear is real, and this service answers it with traditional removal and protection work.',
    article: [
      {
        heading: 'What Kaala Jadoo Is Understood to Be',
        paragraphs: [
          'In South Asian tradition, kaala jadoo refers to harmful work done through rituals intended to damage another person\'s luck, health, mind or household. Families who suspect it describe patterns: fortunes that collapsed after a specific quarrel, illness that doctors cannot explain, a home that turned cold and quarrelsome overnight.',
          'Veera treats these reports seriously and works in the traditional way — diagnosis, cleansing, removal and protection — while being equally honest when the signs point instead toward ordinary causes that deserve their own kind of help.',
        ],
      },
      {
        heading: 'The Work Itself',
        paragraphs: [
          'Removal work is done quietly and methodically: identifying what is believed to be present, cleansing the person and household, severing the influence, and placing protections so it does not simply return next month.',
          'You will be treated with dignity throughout — no fear-mongering, no exaggeration, and no endless chain of expensive sessions. The goal of this work is your freedom and peace, not your dependence.',
        ],
      },
    ],
    involves: [
      'A private, respectful diagnosis of the disturbances you describe',
      'Traditional cleansing and removal rituals',
      'Protection work for you and your household',
      'Clear guidance on keeping your home protected afterwards',
    ],
    howItWorks: [
      'Contact by WhatsApp or telephone in complete confidence',
      'Describe what has happened; an honest assessment follows',
      'If removal work is needed, it is arranged and explained in plain terms',
      'Aftercare and follow-up ensure the household settles and stays settled',
    ],
    expectations: [
      'Belief is never required — only honesty about what you have experienced',
      'Work done with traditional methods and quiet seriousness',
      'No scaremongering and no invented problems',
      'Complete discretion — your situation is never discussed with anyone',
    ],
    faqs: [
      {
        q: 'How is kaala jadoo different from ordinary bad luck?',
        a: 'In consultation the difference is looked at carefully: abruptness, pattern and timing matter. Sometimes the answer is spiritual work; sometimes it is honest reassurance that nothing dark is present.',
      },
      {
        q: 'Is this work safe for me and my family?',
        a: 'Yes. Removal and protection work is peaceful and safe to perform around the whole household, including children and pets.',
      },
      {
        q: 'How quickly does removal work?',
        a: 'Traditional practice expects change to begin within days to weeks. You will be given a realistic picture for your case, not a fantasy timeline.',
      },
      {
        q: 'Will anyone find out I sought this help?',
        a: 'No. Confidentiality is absolute — within the community as well as at home.',
      },
    ],
  },
  {
    slug: 'jealousy-and-curse',
    title: 'Jealousy and Curse',
    short:
      'Guidance and traditional protection for those who feel their success or happiness has drawn envy, ill-wishing or an old family curse.',
    image:
      'https://images.pexels.com/photos/38626301/pexels-photo-38626301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Dark storm clouds gathering, a dramatic sky',
    intro:
      'Prosperity draws eyes, and not all eyes are kind. When good fortune turns inexplicably sour — especially after a success, an engagement, a new home or a family triumph — many people come to feel that envy or ill-wishing is behind it. This service addresses that sense directly.',
    article: [
      {
        heading: 'Envy, Ill-Wishing and the Evil Eye',
        paragraphs: [
          'Belief in the evil eye and in the harm envy can do spans cultures from the Mediterranean to South Asia. The pattern people describe is strikingly consistent: everything flourishes, a moment of visible success passes, and then things begin to falter — health, luck, harmony at home.',
          'Whether the cause is truly spiritual or the mind\'s response to pressure, the traditional response is the same: cleansing, protection and a restoration of confidence. When a person stops feeling watched and undermined, their fortune usually starts to move again.',
        ],
      },
      {
        heading: 'Generational Patterns',
        paragraphs: [
          'Some families carry a story of an old curse — a grievance sworn generations ago that seems to shadow the family line still. These cases are handled with particular care and patience, drawing on traditional knowledge of how such patterns are understood and undone.',
          'As with all of Veera\'s work, honesty comes first. Not every difficult period is a curse, and part of the service is telling you plainly when the answer lies elsewhere.',
        ],
      },
    ],
    involves: [
      'A private discussion of the pattern of misfortune you have noticed',
      'Traditional cleansing against envy and ill-wishing',
      'Protective work for you, your family and your home',
      'For family patterns: patient, traditional work across a longer arc',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone and describe the pattern you have noticed',
      'A confidential assessment identifies what traditional work, if any, is needed',
      'Cleansing and protection are carried out and explained',
      'Simple protective habits are shared so you keep the benefit',
    ],
    expectations: [
      'Respect for your experience, whatever others may say',
      'Traditional work done quietly and discreetly',
      'Honesty — you will be told if envy, curse or nothing spiritual appears likely',
      'Strength handed back to you, not dependence created',
    ],
    faqs: [
      {
        q: 'What is the difference between the evil eye and a curse?',
        a: 'Traditionally, the evil eye is unplanned — harm carried in an envious glance. A curse is deliberate. The work differs accordingly, and the assessment will tell you which, if either, seems present.',
      },
      {
        q: 'Can a curse really last generations?',
        a: 'Families do report patterns that echo across decades. Whether one treats these as spiritual inheritance or family habit, traditional practice has ways of gently closing such chapters.',
      },
      {
        q: 'I feel embarrassed to raise this. Should I?',
        a: 'There is nothing to be embarrassed about. These beliefs are old, widespread and shared by many of your neighbours — and every enquiry is met with respect.',
      },
      {
        q: 'What if it turns out nothing is there?',
        a: 'Then you will be told so plainly, for a fraction of the cost of a full cleansing. Honesty is part of the service.',
      },
    ],
  },
  {
    slug: 'husband-wife-relationship-problem',
    title: 'Husband and Wife Relationship Problem',
    short:
      'Confidential consultation for husbands and wives on distance, arguments, trust and silence — with practical and spiritual guidance.',
    image:
      'https://images.pexels.com/photos/5911147/pexels-photo-5911147.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A couple sitting together at a table, sharing a quiet moment',
    intro:
      'The space between a husband and wife can narrow or widen in ways that surprise them both. Small silences become weeks. Arguments repeat until they feel permanent. This consultation exists for couples who miss each other and want to find their way back.',
    article: [
      {
        heading: 'How the Distance Grows',
        paragraphs: [
          'Most couples do not fall out over one big thing. Work takes one partner away, a wound is never properly acknowledged, in-laws or finances press in, and affection slowly gives way to logistics. By the time they seek help, many couples say they feel more like flatmates than spouses.',
          'Astrological consultation brings two gifts to this: a reading of the pressures each partner is under — which explains a great deal that anger had hidden — and a structured, neutral space where difficult things can be said safely.',
        ],
      },
      {
        heading: 'Rebuilding Together',
        paragraphs: [
          'Guidance is practical as well as spiritual: how to argue without wounding, how to rebuild trust after it has been bent, how to make room for each other again. Where both partners take part, progress is often quicker; where only one can attend, that is still a strong beginning.',
          'Respect and confidentiality are absolute. Nothing said in consultation travels further than the room — and the goal is always a marriage with more warmth in it than it had before.',
        ],
      },
    ],
    involves: [
      'A neutral, confidential space to say what has gone unsaid',
      'Astrological insight into the pressures on each partner',
      'Practical guidance on communication, trust and affection',
      'Spiritual support for the bond itself, where wished',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone in confidence',
      'Attend alone or together — whichever feels right to begin',
      'Work through honest guidance at a pace you both can manage',
      'Follow-up sessions keep the recovery on track',
    ],
    expectations: [
      'A listening ear that takes neither side',
      'Kindness to both partners and their families',
      'Practical help you can use the same week',
      'Absolute privacy',
    ],
    faqs: [
      {
        q: 'We are not separating — we just argue constantly. Is this for us?',
        a: 'Yes. Constant arguments are one of the most common reasons couples seek this consultation, and early help prevents long-term damage.',
      },
      {
        q: 'My husband/wife refuses to come.',
        a: 'That is common and no obstacle. Begin alone; many partners join later once they see the tone at home changing.',
      },
      {
        q: 'Is this like marriage counselling?',
        a: 'It complements it. Astrological and spiritual guidance works alongside professional counselling where that is wanted; you will be encouraged toward it if the situation needs it.',
      },
      {
        q: 'How many sessions are typical?',
        a: 'Every couple is different. Some find one or two sessions bring real change; others value a longer period of support.',
      },
    ],
  },
  {
    slug: 'health-issues-problem',
    title: 'Health Issues Problem',
    short:
      'Spiritual support and prayer for those facing health worries — offered alongside, never instead of, qualified medical care.',
    image:
      'https://images.pexels.com/photos/4558326/pexels-photo-4558326.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A woman meditating peacefully on a sunlit cliff at sunrise',
    intro:
      'Illness touches not only the body but the spirit. Long waiting lists, unexplained symptoms and the fear that accompanies them weigh on the mind as much as the flesh. This service offers spiritual support, prayer and traditional healing for people carrying health worries — alongside, and never instead of, proper medical care.',
    article: [
      {
        heading: 'Supporting the Whole Person',
        paragraphs: [
          'Veera does not diagnose, treat or cure illness, and no client is ever advised to change or stop their medical treatment. What this service offers is support for the person living around the illness: peace for disturbed sleep, strength for hard treatments, calm for anxious minds.',
          'Many clients find that spiritual support helps them face their treatment with more steadiness — and that a lighter spirit gives the body a kinder ground to work in.',
        ],
      },
      {
        heading: 'When Something More Is Needed',
        paragraphs: [
          'Part of this consultation is honesty about limits. Symptoms that need a doctor are directed to a doctor. Low mood that needs professional support is directed there. Spiritual care has its place, and its place is beside qualified professional care, not in front of it.',
          'For families caring for an unwell relative, sessions can also be a quiet place to be held and heard — something carers are rarely offered.',
        ],
      },
    ],
    involves: [
      'A gentle conversation about what you are facing',
      'Prayer and traditional healing for peace and strength',
      'Simple practices for rest and steadiness at home',
      'Clear encouragement to keep all medical care in place',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone and share what you wish',
      'Sessions are arranged in person or remotely, at your pace',
      'Healing and prayer are offered gently and without pressure',
      'You are encouraged to continue with your doctors throughout',
    ],
    expectations: [
      'No promises of cure and no medical claims — ever',
      'Support that respects your doctors and your treatment',
      'Warmth for families and carers as well as patients',
      'Complete privacy around your health',
    ],
    faqs: [
      {
        q: 'Can you cure my illness?',
        a: 'No. No spiritual service can cure illness, and none is promised here. This work supports your peace and strength while qualified medical care does the medical work.',
      },
      {
        q: 'Should I stop my medication?',
        a: 'Absolutely not. Never change or stop any treatment except on the advice of your doctor.',
      },
      {
        q: 'I am waiting for tests and I am frightened. Can you help?',
        a: 'Yes. Fear during waiting is one of the heaviest parts of illness, and prayer and healing for calm and courage are exactly what this service is for.',
      },
      {
        q: 'Can my family be involved?',
        a: 'Of course. Illness touches whole families, and sessions can include loved ones if that helps.',
      },
    ],
  },
  {
    slug: 'get-lover-back',
    title: 'Get Lover Back',
    short:
      'Traditional guidance and ritual support for reuniting with someone you love — worked honestly, with respect for every heart involved.',
    image:
      'https://images.pexels.com/photos/10030218/pexels-photo-10030218.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A woman holding red roses under candlelight',
    intro:
      'The end of a love that felt destined leaves a particular ache — the sense of a story interrupted too soon. This service is for those who want to explore honestly whether the connection can be restored, using traditional practice and sincere guidance.',
    article: [
      {
        heading: 'Reading the Connection Honestly',
        paragraphs: [
          'The first step is always the same: an honest reading of the connection itself. Some bonds break cleanly and are best left in peace; others bend under pressure — a quarrel, a misunderstanding, a third party, bad timing — and remain genuinely alive beneath the silence.',
          'Traditional practice and astrological reading are used to judge which kind of situation you are in. You will be told the truth about what the work can and cannot do, and no one is ever strung along with false hope.',
        ],
      },
      {
        heading: 'The Work of Reunion',
        paragraphs: [
          'Where the connection is live, ritual and prayer work is directed at softening what hardened — cooling anger, clearing misunderstanding, reopening the door of communication. Alongside it, you will be coached on how to conduct yourself during the reconciliation: what to say, what to avoid, and how to be the person they miss.',
          'Respect runs through all of it. No work is done to control, coerce or harm anyone, and every client is told plainly that free will is never overridden. Reunion built on manipulation would not last anyway — the aim is a second beginning that is genuinely wanted by both.',
        ],
      },
    ],
    involves: [
      'An honest assessment of the bond and its chances',
      'Traditional ritual and prayer work where reunion is realistic',
      'Personal guidance on conduct and communication during reconciliation',
      'Support for your own peace either way the story goes',
    ],
    howItWorks: [
      'Message by WhatsApp or telephone with a short outline of your situation',
      'A private consultation reads the connection honestly',
      'If work is appropriate, it begins with your consent and understanding',
      'You are supported throughout — and never pressured to continue',
    ],
    expectations: [
      'Honesty about the chances, even when the answer is hard',
      'Work that respects the free will of everyone involved',
      'Complete confidentiality',
      'Kindness — this is a service for hearts, and it is treated that way',
    ],
    faqs: [
      {
        q: 'How is this different from the Return Lost Love Spell service?',
        a: 'They are closely related. The lost love spell service centres on traditional ritual work; this one pairs ritual with broader reconciliation guidance. In consultation you will be guided to whichever fits your situation.',
      },
      {
        q: 'It has been years since we spoke. Is it too late?',
        a: 'Time makes some bonds stronger and others quieter. An honest reading will tell you which this looks like — sometimes the answer surprises people in both directions.',
      },
      {
        q: 'They are with someone else now. Will you still help?',
        a: 'Work that seeks to break a happy relationship is not undertaken. If the connection is genuinely unresolved on their side too, that becomes clear through honest assessment first.',
      },
      {
        q: 'What if nothing happens?',
        a: 'You will have been given an honest picture from the start, and you will never be sold endless sessions against a promise that never arrives. Part of the service is knowing when to let a story rest.',
      },
    ],
  },
  {
    slug: 'family-relationship-problems',
    title: 'Family Relationship Problems',
    short:
      'Guidance for households under strain — disputes between parents, children, siblings and in-laws — towards peace and mutual respect.',
    image:
      'https://images.pexels.com/photos/8818741/pexels-photo-8818741.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A family gathered joyfully around a dinner table',
    intro:
      'Family is meant to be the place the world is kind. When it turns instead to conflict — parents and children at odds, siblings estranged, in-laws at war with the household — the pain cuts deeper than any other kind. This consultation helps families find their way back to peace.',
    article: [
      {
        heading: 'The Weight of Family Conflict',
        paragraphs: [
          'Family disputes rarely stay in one room. A quarrel between two members colours every gathering; an estrangement from a child silences a whole house; in-law tensions follow a couple into their marriage. People often carry these conflicts for years, wishing someone would help untangle them.',
          'Consultation offers that outside presence: someone who is not on any side of the family, who has heard these patterns many times, and who can speak plainly to each member about what the household needs.',
        ],
      },
      {
        heading: 'Paths Back to Peace',
        paragraphs: [
          'Guidance draws on both astrological insight into the individuals involved and long familiarity with family dynamics across many cultures. Practical steps — how to apologise without losing face, how to hold boundaries without exiling, how to let old grievances die — are paired with traditional blessing and healing work where wished.',
          'Some families reconcile fully; others reach a respectful peace. Either outcome lifts an enormous weight from everyone, and both are counted as success.',
        ],
      },
    ],
    involves: [
      'A confidential hearing of the conflict from your side of it',
      'Astrological insight into the temperaments and timings involved',
      'Practical guidance for reconciliation and boundaries',
      'Traditional blessing and peace work for the household, where wished',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone and describe the family situation',
      'Consult individually or gather willing family members',
      'Receive plain, practical guidance with spiritual support as desired',
      'Follow-up keeps the household moving toward peace',
    ],
    expectations: [
      'No side-taking and no judgment of any family member',
      'Cultural understanding — joint families, traditions and expectations are respected',
      'Practical advice you can begin using at home immediately',
      'Complete privacy for the whole family',
    ],
    faqs: [
      {
        q: 'The rest of my family does not believe in astrology. Does that matter?',
        a: 'Not at all. Much of this work is practical reconciliation guidance that works regardless of anyone\'s beliefs.',
      },
      {
        q: 'We have not spoken to a family member in years. Is it too late?',
        a: 'Rarely. Estrangements that look permanent often rest on one unhealed moment. Patience and the right approach reopen more doors than people expect.',
      },
      {
        q: 'Can you help with disputes over property or inheritance?',
        a: 'Spiritual guidance can help with the human side — anger, hurt, pride. Legal matters should also involve a qualified solicitor, and you will be encouraged to use one.',
      },
      {
        q: 'Will you meet my family?',
        a: 'If they are willing, yes — families often find a neutral outside presence changes the tone of everything.',
      },
    ],
  },
  {
    slug: 'evil-spirit-removal-protection',
    title: 'Evil Spirit Removal and Protection',
    short:
      'Traditional removal of disturbing presences and lasting protection for homes and households that no longer feel at peace.',
    image:
      'https://images.pexels.com/photos/7267733/pexels-photo-7267733.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A mystical séance scene with candles in a dark room',
    intro:
      'Some homes stop feeling like shelter. Footsteps where no one walks, sleep that brings dread instead of rest, a heaviness that clears the moment you leave the house — when a presence rather than a mood seems to be the cause, this service answers it with traditional removal and protection work.',
    article: [
      {
        heading: 'When a Home Stops Feeling Safe',
        paragraphs: [
          'Accounts of disturbing presences follow patterns old enough to have names in every culture: disturbances at particular hours, animals refusing rooms, children sensing what adults dismiss, illness and quarrels that began only after moving in. Whatever one\'s philosophy, the suffering in such a home is real and deserves serious help.',
          'Veera works these cases with traditional rites of identification, cleansing and dismissal — calmly, privately and without theatrical fright. Equally important is the closing work: protections placed so the household can finally exhale.',
        ],
      },
      {
        heading: 'Safety and Lasting Peace',
        paragraphs: [
          'The work is safe to conduct around the whole household. Nothing is used that frightens children or endangers anyone, and the tone throughout is quiet confidence rather than drama.',
          'Afterwards, you are shown how to keep the home protected and given an honest account of anything you should watch for. The intention is always the same: a home that feels like home again.',
        ],
      },
    ],
    involves: [
      'A careful, private hearing of the disturbances in your home',
      'Traditional identification and cleansing rites',
      'Protection work for the property and everyone in it',
      'Follow-up to confirm the household has settled',
    ],
    howItWorks: [
      'Contact by WhatsApp or telephone in confidence',
      'Describe what your household has experienced; an assessment follows',
      'If removal work is needed, it is arranged with clear explanation',
      'Aftercare and protection keep the home at peace',
    ],
    expectations: [
      'A serious, calm response to frightening experiences',
      'Work safe around children, elders and pets',
      'No invented problems and no fear-selling',
      'Privacy — nothing is ever discussed with anyone',
    ],
    faqs: [
      {
        q: 'I am worried I will sound foolish.',
        a: 'You will not. Experiences like yours are reported in every culture and every age, and enquiries are met with respect, never ridicule.',
      },
      {
        q: 'Can the work be done without visiting my home?',
        a: 'Often, yes. Remote cleansing and protection work is effective and can be followed by a visit if anything further is needed.',
      },
      {
        q: 'Is this connected to religion? I worry about mixing faiths.',
        a: 'The work is offered with full respect for your faith and practices nothing that conflicts with it. Say what your beliefs are and the work will honour them.',
      },
      {
        q: 'What if it comes back?',
        a: 'The protection placed as part of the work is designed to prevent that. If anything does recur, contact is answered quickly.',
      },
    ],
  },
  {
    slug: 'drugs-addiction-problem',
    title: 'Drugs Addiction Problem',
    short:
      'Spiritual support for individuals and families living with addiction — offered alongside professional treatment, never instead of it.',
    image:
      'https://images.pexels.com/photos/31375978/pexels-photo-31375978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A lone person standing in dim light, a moment of reflection',
    intro:
      'Addiction holds whole families hostage, not only the person using. Parents lie awake, spouses walk on eggshells, and the person trapped in the cycle often hates it more than anyone watching. This service offers spiritual support and traditional healing for everyone living in addiction\'s shadow — alongside professional treatment, never instead of it.',
    article: [
      {
        heading: 'A Spiritual Hand in a Medical Battle',
        paragraphs: [
          'Addiction is a serious condition that deserves proper professional care: GPs, rehabilitation services, support groups and, where needed, crisis services. Nothing in this consultation replaces any of that, and no client is ever advised to stop or change treatment.',
          'What spiritual support adds is work on the spirit around the struggle: prayer for the strength to face each day, healing for the shame that keeps people silent, and encouragement for the families who so often exhaust themselves alone.',
        ],
      },
      {
        heading: 'Support for Families',
        paragraphs: [
          'Families are a large part of this service. Loving someone in addiction is its own ordeal, and sessions offer relatives a private place to be heard, steadiness for the decisions ahead, and traditional blessing work for the recovery\'s chances.',
          'If someone is in immediate danger, emergency and crisis services come first — always. Spiritual support meets you in the long road that follows.',
        ],
      },
    ],
    involves: [
      'A private, unjudging conversation about your situation',
      'Prayer and traditional healing for strength and steadiness',
      'Support for families carrying the weight alongside their loved one',
      'Clear signposting to professional medical and recovery services',
    ],
    howItWorks: [
      'Contact by WhatsApp or telephone, in confidence and without judgement',
      'Sessions in person or remotely, at whatever pace feels manageable',
      'Spiritual support continues alongside any treatment programme',
      'Families are welcomed into their own sessions too',
    ],
    expectations: [
      'No shame and no lectures — only support',
      'Respect for professional treatment as the primary care',
      'Hope, held honestly and without pressure',
      'Absolute privacy for everyone involved',
    ],
    faqs: [
      {
        q: 'My son/daughter refuses all help. Is there any point?',
        a: 'Yes. Supporting you changes the situation more than most people expect, and families often learn approaches that open doors nobody thought would open.',
      },
      {
        q: 'Will you tell them to stop their treatment or rehab?',
        a: 'Never. Professional treatment is essential and always comes first; this work exists to support it.',
      },
      {
        q: 'Can addiction really have a spiritual side?',
        a: 'Many people in recovery describe it that way — a battle for the spirit as much as the body. Spiritual support addresses that dimension while the doctors address the medical one.',
      },
      {
        q: 'Where do I get real medical help?',
        a: 'Start with your GP, who can refer you to local drug and alcohol services. If anyone is in immediate danger, call 999 or NHS 111. You will be encouraged and supported in using these services.',
      },
    ],
  },
  {
    slug: 'court-case',
    title: 'Court Case',
    short:
      'Astrological insight and traditional support for those facing legal proceedings — offered alongside proper legal representation.',
    image:
      'https://images.pexels.com/photos/6077091/pexels-photo-6077091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A study with law books, a gavel and a Lady Justice figurine',
    intro:
      'A court case can take over a life: the letters, the waiting, the imagining of every possible outcome. Astrological consultation offers those facing legal proceedings something their solicitor cannot — an understanding of the timings and pressures at play, and traditional support for steadiness and fortune through the process.',
    article: [
      {
        heading: 'What Astrology Can and Cannot Do Here',
        paragraphs: [
          'Let this be clear from the start: no spiritual service wins court cases, and anyone who claims otherwise should not be trusted. Legal outcomes belong to the law, and the first advice in any consultation is always to have proper legal representation.',
          'What astrology does offer is a reading of the period you are moving through — when the pressure peaks, when resolutions tend to arrive — and traditional work for calm, clarity and fair fortune along the way. People who feel steadier argue their case better, sign papers more carefully, and sleep before hearings.',
        ],
      },
      {
        heading: 'Steadiness Through the Process',
        paragraphs: [
          'Support is available at each stage: before filing, through hearings, and in the anxiety of waiting on a decision. Sessions are private and practical, and families under the strain of a case are equally welcome.',
          'No prediction of verdicts is offered, and no outcome is promised. What is offered is strength for the person walking through it.',
        ],
      },
    ],
    involves: [
      'A confidential discussion of the case and its demands on you',
      'Astrological insight into timings and periods of pressure',
      'Traditional support for steadiness, clarity and fair fortune',
      'Encouragement to keep strong legal representation throughout',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone in complete confidence',
      'Share what stage the case has reached and what support you seek',
      'Receive insight and traditional support through each stage',
      'Follow-up continues until the matter concludes',
    ],
    expectations: [
      'No promises about legal outcomes — ever',
      'Respect for your solicitor and the legal process',
      'Practical emotional and spiritual support through a hard time',
      'Complete confidentiality, inside and outside the community',
    ],
    faqs: [
      {
        q: 'Can you tell me if I will win?',
        a: 'No, and you should be wary of anyone who says they can. This work supports you through the case; it does not deliver verdicts.',
      },
      {
        q: 'My hearing is soon. Is it too late to be useful?',
        a: 'No. Support for steadiness and clarity matters most in the days just before a hearing, and short-notice sessions can usually be arranged.',
      },
      {
        q: 'Do I still need a solicitor?',
        a: 'Absolutely. Proper legal representation is essential, and this service exists only alongside it.',
      },
      {
        q: 'Will anyone learn about my case?',
        a: 'No. Confidentiality is absolute — including within the community.',
      },
    ],
  },
  {
    slug: 'business-job-protection',
    title: 'Business Job Protection',
    short:
      'Traditional blessing and protection for livelihoods — for businesses that have stalled, jobs under threat, and ambitions ready to grow.',
    image:
      'https://images.pexels.com/photos/4963417/pexels-photo-4963417.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Two professionals walking confidently through a city street',
    intro:
      'Livelihood is protection for everything else — family, home, future. When a business stops flowing or a job comes under threat, the worry reaches every corner of life. This service offers traditional blessing, protection and practical insight for the work you do.',
    article: [
      {
        heading: 'For Businesses That Have Stalled',
        paragraphs: [
          'Owners describe it the same way: the effort is unchanged but the flow has stopped. Customers thin out, deals dissolve at the last step, and quarrels appear among staff. Traditional practice reads these as signs of blocked fortune and answers them with cleansing of the premises and blessing of the trade — alongside the plain business sense you will also be offered.',
          'Shops, offices, restaurants and family trades of every kind have sought this work. Sessions for business premises are arranged outside working hours, quietly and without disturbing your trade.',
        ],
      },
      {
        heading: 'For Jobs Under Threat and Ambitions Rising',
        paragraphs: [
          'Workplace difficulty has its own patterns: a manager who seems set against you, a role that shrank after reorganisation, an interview chance that keeps slipping away. Blessing and protection work for the individual is paired with honest counsel on conduct and timing.',
          'As always, honesty governs the service: sometimes the reading says the door ahead is closed and the better fortune lies through another one. You will be told what the signs suggest, plainly and kindly.',
        ],
      },
    ],
    involves: [
      'A private discussion of your work and what has changed',
      'Cleansing and blessing of premises or of the individual',
      'Practical counsel on timing, conduct and opportunities',
      'Protection work for the livelihood going forward',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone and describe your situation',
      'Consultations suit your schedule — including evenings for business owners',
      'Receive traditional work plus plain, practical counsel',
      'Follow-up supports you through the period ahead',
    ],
    expectations: [
      'Discretion — colleagues and competitors learn nothing',
      'A blend of traditional work and honest practical advice',
      'Respect for your trade and your ambitions',
      'No promises of specific financial outcomes',
    ],
    faqs: [
      {
        q: 'Can you bless my shop or office?',
        a: 'Yes. Premises cleansing and blessing is arranged outside working hours and leaves no trace whatever on the property.',
      },
      {
        q: 'My business problems might be financial mismanagement. Is this still for me?',
        a: 'If the honest answer is a practical one, you will be told so — and given that advice plainly. Traditional work and good business sense are offered together, not one instead of the other.',
      },
      {
        q: 'I have an interview next week. Can you help?',
        a: 'Yes. Blessing for interview chances is one of the most common requests, and short-notice sessions are usually possible.',
      },
      {
        q: 'Will this guarantee success?',
        a: 'No particular outcome is promised. What is offered is traditional support for your fortune alongside honest counsel for your decisions.',
      },
    ],
  },
  {
    slug: 'black-magic-removal-protection',
    title: 'Black Magic Removal and Protection',
    short:
      'Complete traditional removal of black magic with lasting protection — a thorough response for households under sustained dark influence.',
    image:
      'https://images.pexels.com/photos/7978821/pexels-photo-7978821.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A spell book and potion bottles in a dim, mystical setting',
    intro:
      'Where black magic has taken deep root — in a family, a household or a business — removal alone is half the work. This service combines thorough traditional removal with lasting protection, so that what is lifted stays lifted.',
    article: [
      {
        heading: 'For Sustained, Serious Cases',
        paragraphs: [
          'Some situations are more than a single act of ill-wishing. Families describe years of compounded misfortune: separate illnesses in quick succession, several relationships failing in the same pattern, money that leaks however carefully it is guarded. Cases like these call for the fuller form of the work.',
          'The process begins with careful diagnosis — listening to the whole history, not just the latest incident — and proceeds through cleansing, severance and removal to the closing work of protection.',
        ],
      },
      {
        heading: 'Protection That Holds',
        paragraphs: [
          'The protection stage is what distinguishes this service from removal alone. Traditional protections are placed on the person, the household and, where relevant, the business — with simple practices taught so the household can keep them strong.',
          'You will receive honest estimates of time and cost, and you will never be kept on a treadmill of perpetual sessions. The purpose of this work is a household that no longer needs a practitioner.',
        ],
      },
    ],
    involves: [
      'Careful diagnosis across the full history of misfortune',
      'Thorough cleansing and severance of dark influence',
      'Lasting protections for people, property and livelihood',
      'Simple aftercare the household can maintain itself',
    ],
    howItWorks: [
      'Contact by WhatsApp or telephone in complete confidence',
      'A full, unhurried assessment of the history and pattern',
      'The work proceeds in clear stages, each explained beforehand',
      'Follow-up confirms the household has settled for good',
    ],
    expectations: [
      'Serious, methodical work — calm and free of drama',
      'Honest staging, timing and cost, given before you commit',
      'An end in sight: the aim is your independence, not your dependence',
      'Absolute discretion throughout',
    ],
    faqs: [
      {
        q: 'How is this different from the kaala jadoo service?',
        a: 'They share the same roots. Kaala jadoo removal is typically a focused single response; this service is the fuller programme for sustained or complicated cases, with the protection stage given more weight.',
      },
      {
        q: 'How long does the full work take?',
        a: 'Sustained cases are worked over weeks rather than days, in stages. You will be given a realistic outline after the first assessment.',
      },
      {
        q: 'Can it be done remotely?',
        a: 'Most of the work can. Where a visit to the property is genuinely needed, it will be discussed with you plainly and arranged discreetly.',
      },
      {
        q: 'What does it cost?',
        a: 'Cost depends on the scale of the work and is agreed with you honestly at the outset. You will never discover hidden stages or surprise charges.',
      },
    ],
  },
  {
    slug: 'black-magic-removal',
    title: 'Black Magic Removal',
    short:
      'Focused traditional removal of black magic for those newly affected — swift, thorough and worked in complete confidence.',
    image:
      'https://images.pexels.com/photos/29188657/pexels-photo-29188657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Vintage apothecary bottles with rising smoke in a mysterious scene',
    intro:
      'When the signs of black magic are clear and recent — misfortune that began abruptly after a quarrel, a home that soured in weeks, a mind suddenly besieged — the answer is focused, traditional removal. This service addresses the influence directly and promptly.',
    article: [
      {
        heading: 'Acting While It Is Fresh',
        paragraphs: [
          'Traditional practice holds that the fresher the work done against a person, the more cleanly it can be removed. People who sense something wrong soon after a specific conflict — a business dispute, a family falling-out, an envious rival — tend to respond best to this focused form of the work.',
          'Removal proceeds in the classical way: identification of what is present, cleansing of the person, severance of the influence, and a first layer of protection while things settle.',
        ],
      },
      {
        heading: 'Then Keeping It Away',
        paragraphs: [
          'After removal, the follow-up matters. You will be shown how to watch for any sign of return and given simple protections to hold the ground gained.',
          'If the assessment reveals a longer or deeper pattern than first appeared, that is explained honestly and the fuller removal-and-protection service is offered instead — no work is sold that the situation does not call for.',
        ],
      },
    ],
    involves: [
      'Prompt assessment of the disturbances and their timing',
      'Traditional cleansing and severance of the influence',
      'A first layer of protection while things settle',
      'Clear guidance on watching for any return',
    ],
    howItWorks: [
      'Contact by WhatsApp or telephone, mentioning that matters feel urgent',
      'A quick, honest assessment of whether this focused work fits',
      'Removal is carried out promptly, in person or remotely',
      'Follow-up contact confirms the household has settled',
    ],
    expectations: [
      'Swift, serious attention for urgent situations',
      'Quiet work with no theatricals and no fright',
      'Honesty about whether the simpler or fuller service is right',
      'Complete confidentiality, always',
    ],
    faqs: [
      {
        q: 'How soon can the work begin?',
        a: 'Urgent cases are prioritised, and work can often begin within days of first contact. Mention urgency when you enquire.',
      },
      {
        q: 'How do I know it has worked?',
        a: 'Clients typically describe the household feeling lighter first, followed by steadier sleep and a turn in the pattern of events. Follow-up contact checks how things have settled.',
      },
      {
        q: 'What if the problem returns?',
        a: 'A first layer of protection is placed as part of the removal. If anything does return, contact is answered quickly and the next step explained honestly.',
      },
      {
        q: 'Is this the right service, or do I need the fuller one?',
        a: 'The first assessment answers exactly that. Recent and focused cases suit this service; longer patterns are better served by the removal-and-protection programme.',
      },
    ],
  },
  {
    slug: 'best-indian-psychic-reader',
    title: 'Best Indian Psychic Reader',
    short:
      'Traditional Indian psychic and astrological reading, handed down through generations and offered with warmth, depth and candour.',
    image:
      'https://images.pexels.com/photos/36950762/pexels-photo-36950762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Traditional Diwali lamps glowing in warm golden light',
    intro:
      'The Indian tradition of psychic and astrological reading runs back thousands of years — a lineage of observation, sacred knowledge and disciplined practice passed from reader to reader. Psychic Veera offers this tradition to the United Kingdom, in English, with the depth of its origins intact.',
    article: [
      {
        heading: 'A Tradition Handed Down',
        paragraphs: [
          'Indian psychic reading blends jyotish (Vedic astrology), intuitive perception and ancestral practice. It reads a person\'s circumstances through their chart, their presence and their questions together — a layered approach that finds the thread connecting the different strands of a life.',
          'Clients often arrive with one question and find the reading illuminating several others they had not yet managed to ask. That breadth is characteristic of the tradition.',
        ],
      },
      {
        heading: 'What a Session Holds',
        paragraphs: [
          'Sessions are conversational and thorough. Your birth details, where available, open the astrological door; the reading itself weaves chart, intuition and your own account into a single picture.',
          'The same candour governs everything: the reading will tell you what it genuinely sees, including when the honest answer is unwelcome or the question better aimed elsewhere. Nothing is invented, and nothing is dressed up to please.',
        ],
      },
    ],
    involves: [
      'A traditional Indian reading combining astrology and intuition',
      'Attention to the whole picture — not one question in isolation',
      'Birth details welcome, though not essential',
      'Sessions in English, in person or remotely',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone and say what you are seeking',
      'Share birth details if you have them; a reading time is arranged',
      'The session itself is relaxed, thorough and unhurried',
      'Return for follow-up readings at turning points, if you wish',
    ],
    expectations: [
      'The depth of an old tradition, offered in plain English',
      'Warmth and cultural understanding without a word needing explaining',
      'Candour in every reading — what is seen is what is said',
      'Complete privacy',
    ],
    faqs: [
      {
        q: 'Do I need my exact birth time?',
        a: 'An exact birth time deepens the astrological work, but readings can be given without it through other traditional means. Come as you are.',
      },
      {
        q: 'I am not Indian and know little of this tradition. Is that a problem?',
        a: 'Not at all. The reading is offered in plain English and warmly to people of every background.',
      },
      {
        q: 'What questions suit this kind of reading?',
        a: 'Life direction, relationships, family, career and decisions of every kind. Many clients simply begin with "I feel stuck" and let the reading lead.',
      },
      {
        q: 'How often should I have a reading?',
        a: 'Some come once and take a year to absorb it. Others return at turning points — a move, a marriage, a new venture. There is no set rhythm and no pressure.',
      },
    ],
  },
  {
    slug: 'astrology-horoscope-reading',
    title: 'Astrology and Horoscope Reading',
    short:
      'A full personal horoscope reading — your birth chart explored for character, timing, relationships and the season of life you are in.',
    image:
      'https://images.pexels.com/photos/10780188/pexels-photo-10780188.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A candlelit astrology natal chart on a table',
    intro:
      'A birth chart is a portrait of the sky at the moment you were born — and in the hands of a careful reader, one of the most detailed portraits there is. This service offers a full personal horoscope reading: who you are, what season you are moving through, and what the coming period holds.',
    article: [
      {
        heading: 'More Than a Star Sign',
        paragraphs: [
          'Newspaper horoscopes divide humanity into twelve; a real birth chart divides no two people at all. The positions of the planets, the houses they occupy and the aspects between them make a map entirely your own — your temperament, your patterns in love and work, the pressures of your current season.',
          'A reading translates that map into plain, useful language. Clients most often leave with a sense of being understood — and of understanding, at last, why certain patterns keep repeating.',
        ],
      },
      {
        heading: 'Timing and the Road Ahead',
        paragraphs: [
          'Alongside character, the reading covers timing: the planetary periods ahead and what they traditionally favour — beginnings, patience, harvest or rest. Knowing the season changes the decisions: when to push, when to prepare, and when to simply endure.',
          'No fatalism is offered. The chart shows weather, not chains — and people who understand the weather make far better sailors.',
        ],
      },
    ],
    involves: [
      'A full reading of your birth chart, house by house',
      'Discussion of character, relationships, career and timing',
      'A look at the periods ahead and what they favour',
      'Sessions in person or remotely, with your questions welcome throughout',
    ],
    howItWorks: [
      'Enquire by WhatsApp or telephone, ideally with your birth date, time and place',
      'A session time is arranged — usually an hour, unhurried',
      'The reading unfolds with room for every question you bring',
      'A recording or notes can be discussed, so nothing is lost',
    ],
    expectations: [
      'A reading built entirely on you — no generic printouts',
      'Plain English from start to finish',
      'Honesty, including when the chart suggests patience rather than action',
      'Complete privacy',
    ],
    faqs: [
      {
        q: 'What if I do not know my birth time?',
        a: 'Provide what you know and the reading adapts — other traditional techniques fill the gaps. Accuracy helps, but it is not a barrier.',
      },
      {
        q: 'Is this the same as a horoscope in a magazine?',
        a: 'Not at all. A magazine column addresses a twelfth of humanity on a given day; this is a reading of one specific chart — yours.',
      },
      {
        q: 'Can I ask about a specific decision?',
        a: 'Yes. Many readings centre on a decision — a proposal, a move, a business start — and timing is exactly where the chart is most useful.',
      },
      {
        q: 'Will the reading say something I will not like?',
        a: 'Possibly — and it will be said with kindness. Honest reading is the whole value of the service; flattery helps no one.',
      },
    ],
  },
];

export const POPULAR_SERVICE_SLUGS = [
  'palm-reader',
  'spiritual-healing',
  'astrology-horoscope-reading',
  'marriage-related-problem',
  'negative-energy-removal',
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function relatedServices(slug: string, count = 3): Service[] {
  const index = SERVICES.findIndex((s) => s.slug === slug);
  const result: Service[] = [];
  for (let i = 1; i <= SERVICES.length && result.length < count; i++) {
    result.push(SERVICES[(index + i) % SERVICES.length]);
  }
  return result;
}

export function serviceEnquiryMessage(service: Service): string {
  return waEnquiryLink(
    `NEW WEBSITE ENQUIRY – PSYCHIC VEERA\n\nService: ${service.title}\n\nHello, I would like to enquire about this service.`,
  );
}
