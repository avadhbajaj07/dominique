export interface NavItem {
  label: string;
  href: string;
}

export interface ChallengeItem {
  id: string;
  title: string;
  description: string;
  stickerSrc: string;
  stickerWidth: number;
  stickerHeight: number;
}

export interface CoachingBenefit {
  id: string;
  title: string;
  description: string;
  stickerSrc: string;
  stickerWidth: number;
  stickerHeight: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  headline?: string;
  quote: string;
  labelStripSrc: string;
  labelStripWidth: number;
  labelStripHeight: number;
}

export interface InsightArticle {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
}

export const navItems: NavItem[] = [
  { label: 'Welcome', href: '/' },
  { label: 'About Dominique', href: '/about-dominique' },
  { label: 'Coaching', href: '/coaching' },
  { label: 'French Tutoring', href: '/french-tutoring' },
  { label: 'Let’s Connect', href: '/lets-connect' },
];

export const heroContent = {
  headingPrefix: 'Want more for your',
  headingAccent: '20s?',
  description:
    'As a certified life coach, I’ll help you decide who you are, what you truly want, and how to design the decade of your dreams!',
  ctaLabel: 'RIGHT THIS WAY',
  ctaHref: '#coaching',
};

export const adultingContent = {
  heading: 'If you’re being totally honest, “adulting” feels straight-up HARD sometimes!',
  subheading: '(Psst: That’s totally normal.)',
  bannerAccent: 'Lift your latte if this is YOU…',
  challenges: [
    {
      id: 'decisions',
      title: 'Big decisions to make?',
      description:
        'You’re in your 20s—supposedly, the best decade of your life—but all you feel is stressed by all the decisions you suddenly need to make on your own. (Cue the low-level panic.)',
      stickerSrc: '/decorations/sticker-decisions.webp',
      stickerWidth: 360,
      stickerHeight: 347,
    },
    {
      id: 'dreams',
      title: 'Big dreams on your heart?',
      description:
        'Your vision board is filled with dreams like travelling the world and landing a sweet-paying job in your field … but you can’t seem to move past the START line.',
      stickerSrc: '/decorations/sticker-dreams.webp',
      stickerWidth: 360,
      stickerHeight: 360,
    },
    {
      id: 'beliefs',
      title: 'Limiting beliefs?',
      description:
        'Your friends are making big, bold leaps and you want to follow suit … but your limiting beliefs are keeping you superglued to your comfort zone.',
      stickerSrc: '/decorations/sticker-beliefs.webp',
      stickerWidth: 360,
      stickerHeight: 358,
    },
  ] satisfies ChallengeItem[],
};

export const coachingContent = {
  eyebrow: 'YOUR NEXT MOVE:',
  headingPrefix: '1:1 life coaching to help you own',
  headingAccent: 'your 20s.',
  intro:
    'Plot twist: You don’t have to stay stuck, stressed, or directionless. You can wake up with more clarity and confidence to “do life” like a pro.',
  benefitsIntro: 'As your dedicated coach, I’ll help you master:',
  benefits: [
    {
      id: 'skills',
      title: 'Everyday life skills',
      description:
        'for setting meaningful goals, acing job interviews, building healthy relationships, and so much more.',
      stickerSrc: '/decorations/sticker-skills.webp',
      stickerWidth: 357,
      stickerHeight: 360,
    },
    {
      id: 'energy',
      title: 'Energetic strategies',
      description:
        'so you can show up as your most calm, in-control self in any situation—even when life feels chaotic.',
      stickerSrc: '/decorations/sticker-energy.webp',
      stickerWidth: 360,
      stickerHeight: 349,
    },
    {
      id: 'reframes',
      title: 'Mindset reframes',
      description:
        'to help you ditch limiting beliefs, trust your intuition, and dare to dream BIG.',
      stickerSrc: '/decorations/sticker-reframes.webp',
      stickerWidth: 360,
      stickerHeight: 356,
    },
  ] satisfies CoachingBenefit[],
  customNote:
    'Want help with something else? My coaching is completely customised to your unique needs.',
  ctaLabel: 'LEARN MORE ABOUT COACHING',
};

export const parentsContent = {
  headingPrefix: 'Parents,',
  headingAccent: 'I see you too.',
  paragraphs: [
    'In the blink of an eye, your teething baby has turned into a 20-something adult. (The math just doesn’t compute!) As always, you’re here to support them as they move into this next great stage of life.',
    'Maybe you’d even like some coaching of your own. You’d love to learn how to guide your teenagers or young adults, without all the tension, power struggles, or fighting. You want to foster a relationship that feels safe, supportive, and connected.',
  ],
  ctaLabel: 'LET’S TALK',
};

export const aboutContent = {
  heading: 'Welcome, I’m Dominique.',
  subheading: 'French-born life coach, teacher, and travel lover.',
  paragraphs: [
    '(Don’t tempt me with a sunny vacation or impromptu adventure!)',
    'I remember the feeling of being in my 20s. The joy. The excitement. The “Oh, wow. I’m really in charge now!” overwhelm (*gulp*). It can be an exhilarating-but-stressful time.',
    'That’s why I’m so passionate about helping 20-somethings, like you.',
    'Your 20s are a decade to be busy, and there’s no wasting time on the skills I’m going to teach you. These skills need to be practised as soon as possible, so you don’t suffer in your 30s or later. It’s all about stepping into your best self NOW versus waiting. I’m here for it … and I’m here for you!',
  ],
  ctaLabel: 'GET TO KNOW ME',
};

export const testimonialsContent = {
  heading: 'CLIENT LOVE:',
  items: [
    {
      id: 'rosemadelyn',
      name: 'Rosemadelyn',
      headline: 'Dominique is truly invested in helping me.',
      quote:
        '“When I attend Dominique’s coaching sessions, I am faced with a very open personality that is engaging, curious and truly invested in helping me through my personal issues. I truly enjoyed all my sessions with Dominique. The sessions provided me with both insight and actionable steps to reach my goals. I can highly recommend Dominique.”',
      labelStripSrc: '/decorations/strip-pink.webp',
      labelStripWidth: 960,
      labelStripHeight: 248,
    },
    {
      id: 'marc',
      name: 'Marc',
      headline: 'Just a few sessions with Dominique will change everything!',
      quote:
        '“In only a few sessions with Dominique, I was able to radically change my approach to personal challenges, define goals, and work towards these, with clear achievements in only a few weeks. On top of mastering coaching techniques, Dominique is an excellent listener and has built up on her teaching and yoga experience to develop her very own approach, which works very well. Thanks Dominique!”',
      labelStripSrc: '/decorations/strip-blue.webp',
      labelStripWidth: 720,
      labelStripHeight: 189,
    },
    {
      id: 'leo',
      name: 'Léo',
      quote:
        "I worked with Dominique twice a week to prepare for the AP French Language and Culture exam. Dominique took the time to identify exactly where I was struggling and built our sessions around those specific gaps rather than working through a generic curriculum. She also helped me build a set of reliable phrases and structures I could fall back on under pressure, which made a real difference in my consistency. Just as important was the energy she brought to every session. Starting each lesson with a bit of French conversation was a simple habit, but a genuinely enjoyable one, and it reflected the kind of connection I had with Dominique overall. Her energy was always uplifting, so even on days when I came in tired after a long day, we still got a lot done. Compared to other French classes I've taken, this was the most enjoyable French learning I've done. By the end of our work together, I felt genuinely prepared and earned the highest possible score on the exam. I would wholeheartedly recommend Dominique to any student looking for tutoring that's tailored to their actual needs rather than a one-size-fits-all approach. Thank you!",
      labelStripSrc: '/decorations/strip-lavender.webp',
      labelStripWidth: 720,
      labelStripHeight: 213,
    },
  ] satisfies TestimonialItem[],
};

export const frenchContent = {
  headingPrefix: 'Want to brush up on your',
  headingAccent: 'français?',
  paragraphs: [
    'When I’m not coaching 20-somethings, I’m in my other happy place: tutoring French for all ages.',
    '(Did I mention I was born in France and lived there for the first 33 years of my life? Oui!)',
    'Whether you’re completely new to French or just want to brush up on your skills, I’m here to help. This isn’t the dry, boring language lessons you remember from school. My style is fun and interactive, so you can confidently speak French in no time!',
  ],
  ctaLabel: 'DISCOVER TUTORING',
};

export const insightsContent = {
  headingPrefix: 'Latest insights',
  headingAccent: 'on LinkedIn',
  subheading: 'Selected essays by Dominique Vellutini — static archive from LinkedIn.',
  articles: [
    {
      id: 'art-of-conversation',
      title: 'The Art of Conversation: Your Secret Weapon',
      date: 'December 12, 2025',
      excerpt:
        'In your 20s, the most underestimated skill isn’t confidence, networking, or hustle. It’s the ability to hold a real conversation. The kind people remember long after it ends.',
      paragraphs: [
        'In your 20s, the most underestimated skill isn’t confidence, networking, or hustle.',
        'It’s the ability to hold a real conversation. The kind people remember long after it ends.',
        'Most people think great conversationalists talk well. The truth? They listen well — and they prepare better.',
        'You’re in your twenties. You’re hustling. Building. Figuring it out. And whether you’re chasing that promotion, launching something, or just trying to build a life that doesn’t feel like sleepwalking — relationships are everything. And relationships? They live and die in conversations.',
        'Good conversation — like music, writing, acting, or any skilled performance — requires a combination of instinct and effort. The people who are intentional about conversation become the people others gravitate toward.',
        'The Recipe for Conversations People Remember: varied, interesting, layered topics; mirroring and follow-up questions; intentional tone, pacing, and pauses; warmth and humor; and depth that goes beyond the surface when it matters.',
        'Before your next coffee or meeting, ask yourself: What do I genuinely want to know about them? What topics bring energy? What questions matter? Show up with intention, curiosity, and presence.',
      ],
    },
    {
      id: 'benefit-of-the-doubt',
      title: 'The Benefit Of The Doubt',
      date: 'December 5, 2025',
      excerpt:
        'When in doubt, choose respect. Err on the side of generosity. Give the benefit of the doubt—not because people always deserve it, but because you deserve your nervous system calm.',
      paragraphs: [
        'We live in a world where nobody is fully known. We think we get people. We build entire narratives in our heads about who they are, what they’re thinking, why they did what they did.',
        'So here’s the skill that’ll save you energy, relationships, and your sanity: When in doubt, choose respect. Err on the side of generosity. Give the benefit of the doubt.',
        'Not because people always deserve it. Because you deserve your nervous system calm, your energy clean, and your decisions sharp.',
        'We are always at choice. Always. You can let an angry story run you—creating a storm of catabolic energy—or pause and remind yourself: “I have no idea what’s going on in their life right now.”',
        'I don’t need to know their reason to choose my response. Because giving someone the benefit of the doubt isn’t about them. It’s about protecting the quality of your energy—the one thing that actually shapes your life.',
        'Giving people the benefit of the doubt is not weakness. It’s strategy. It’s a mindset that rewires your reactions, interrupts the spiral, and brings you back to yourself.',
      ],
    },
    {
      id: 'behind-your-perfectionism',
      title: 'What’s Really Hiding Behind Your Perfectionism',
      date: 'December 1, 2025',
      excerpt:
        'Here’s the truth nobody wants to hear: Perfectionism has NOTHING to do with excellence. Your twenties are the decade for messy action, not polished perfection.',
      paragraphs: [
        'When you tell people you’re a perfectionist, what are you actually saying? That you’re dedicated? That you have high standards?',
        'Here’s the truth nobody wants to hear: Perfectionism has NOTHING to do with excellence. Perfectionism is you refusing to let yourself WIN. It’s you staying stuck in the details while everyone else is out here building.',
        'Strip away the polished language and here’s what perfectionism actually is: fear of being seen as anything less than flawless. You’re not protecting your work. You’re protecting your ego.',
        'No piece of work is ever truly finished. Artists, writers, founders—they all reach a point where they have to say: “This is it.” Not because it’s perfect. Because it’s DONE and I now need to concentrate on something else.',
        'This is the decade for messy action, not polished perfection. Every hour you spend perfecting is an hour you’re not spending creating.',
        'Two liberating principles: 1. No one can make a mistake—whatever happens is information. 2. We always do the best we can with what we knew in that moment, and that’s enough.',
      ],
    },
  ] satisfies InsightArticle[],
};

export const finalCtaContent = {
  heading: 'You don’t need to have all the answers. You just need to show up with excitement.',
  description:
    'You bring the action-taking spirit. I’ll bring the mentorship, mindset shifts, and practical tools to help you live your best life.',
  accent: 'Ready to get started?',
  ctaLabel: 'LET’S TALK!',
};

export const footerContent = {
  tagline:
    'Empowering twentysomethings worldwide. From conversation skills to French fluency. Let’s connect today.',
  copyright: '© 2026 Dominique Vellutini. All Rights Reserved.',
  credit: 'Created with 🎨 by Avadh Bajaj',
};
