import {
  CalendarDays,
  MessageCircle,
  UsersRound,
  Pencil,
  Play,
  Search,
  Compass,
  Rocket,
  TrendingUp,
  Zap,
  Sparkles,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';

export const PROCESS_FLOWS = {
  // About Us Page (4 steps — "WHAT WE BELIEVE" from your screenshot)
  aboutUs: {
    theme: 'light',
    eyebrow: 'WHAT WE BELIEVE',
    title: 'HOW WE WORK, EVERY TIME.',
    description:
      'The core principles that guide our production, creative execution, and partnerships from day one.',
    steps: [
      {
        id: 1,
        title: 'Speed',
        description:
          'Trends move fast. We keep briefs tight, feedback loops short and delivery predictable.',
        color: '#FF6B00',
        textColor: '#111111',
        icon: Zap,
      },
      {
        id: 2,
        title: 'Authenticity',
        description:
          'We build with real creators and real voices, never stiff, over-produced ad scripts.',
        color: '#F5E900',
        textColor: '#111111',
        icon: Sparkles,
      },
      {
        id: 3,
        title: 'Data-informed',
        description:
          'We look at what actually performs, then double down on the hooks and formats that work.',
        color: '#A65BB8',
        textColor: '#FFFFFF',
        icon: BarChart3,
      },
      {
        id: 4,
        title: 'Ownership',
        description:
          'Clear contracts, clear rights and one team that stays accountable from brief to delivery.',
        color: '#FFFFFF',
        textColor: '#111111',
        icon: ShieldCheck,
      },
    ],
  },

  // Service Page (4 steps — Light outer background)
  service: {
    theme: 'light',
    title: 'The Growth Blueprint.',
    description:
      'A clear four-stage framework designed to turn brand insight into measurable, continuous growth.',
    steps: [
      {
        id: 1,
        title: 'Discovery',
        description: 'We understand your brand, audience, and goals.',
        points: ['Brand research', 'Audience analysis', 'Goal setting'],
        color: '#FF6B00',
        textColor: '#111111',
        icon: Search,
      },
      {
        id: 2,
        title: 'Strategy',
        description: 'We build a strategy designed for meaningful growth.',
        points: ['Content planning', 'Creative direction', 'Growth roadmap'],
        color: '#F5E900',
        textColor: '#111111',
        icon: Compass,
      },
      {
        id: 3,
        title: 'Execution',
        description: 'We bring ideas to life through creative execution.',
        points: [
          'Content creation',
          'Editing and scripting',
          'Campaign execution',
        ],
        color: '#A65BB8',
        textColor: '#FFFFFF',
        icon: Rocket,
      },
      {
        id: 4,
        title: 'Optimization',
        description: 'We analyze performance and continuously improve.',
        points: [
          'Performance tracking',
          'Data analysis',
          'Continuous improvement',
        ],
        color: '#FFFFFF',
        textColor: '#111111',
        icon: TrendingUp,
      },
    ],
  },

  // How We Work Page (6 steps — Dark outer background)
  howWeWork: {
    theme: 'light',
    title: 'From First Call to Final Delivery.',
    description:
      'One clear process for every service. You share the goal, and we handle the planning, the production and everything in between.',
    steps: [
      {
        id: 1,
        title: 'Book a Call',
        description: 'Pick a time that works for you',
        color: '#FF6B00',
        textColor: '#111111',
        icon: CalendarDays,
      },
      {
        id: 2,
        title: 'Share Your Vision',
        description: 'We meet to understand your goals and requirements',
        color: '#F5E900',
        textColor: '#111111',
        icon: MessageCircle,
      },
      {
        id: 3,
        title: 'Meet Your Team',
        description: 'A dedicated team that thinks from your side',
        color: '#A65BB8',
        textColor: '#FFFFFF',
        icon: UsersRound,
      },
      {
        id: 4,
        title: 'Approve the Blueprint',
        description: 'Scripts, concepts or wireframes, before we build',
        color: '#FFFFFF',
        textColor: '#111111',
        icon: Pencil,
      },
      {
        id: 5,
        title: 'We Create',
        description: 'Your project takes shape, with your feedback',
        color: '#F5E900',
        textColor: '#111111',
        icon: Pencil,
      },
      {
        id: 6,
        title: 'We Deliver',
        description: 'Final output, ready to go live',
        color: '#FF6B00',
        textColor: '#111111',
        icon: Play,
      },
    ],
  },
};