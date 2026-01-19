import { Service } from './types';

export const PROGRAMS = [
  {
    id: 'hhs',
    abbr: 'HHS',
    title: 'Host Home Services (HHS)',
    description: 'A shared living arrangement where an individual with disabilities lives with a provider family in their home, receiving personalized support and becoming part of the family unit.',
    icon: 'Home',
    features: [
      "Full integration into a caring family environment",
      "Personalized daily support and mentorship",
      "Shared meals, activities, and life experiences",
      "Long-term stability and relationship building",
      "24/7 emergency support from Milestone staff"
    ]
  },
  {
    id: 'rhs',
    abbr: 'RHS',
    title: 'Residential Habilitation Services (RHS)',
    description: 'RHS provides in-home support to individuals with disabilities to help them develop daily living skills and live as independently as possible.',
    icon: 'Key',
    features: [
      "Assistance with budgeting and financial management",
      "Skill building for cooking, cleaning, and self-care",
      "Support with grocery shopping and errands",
      "Guidance on utilizing community resources",
      "Flexible scheduling based on individual needs"
    ]
  },
  {
    id: 'dsg',
    abbr: 'DSG',
    title: 'Day Support Group (DSG)',
    description: 'Structured daytime activities focusing on community integration, social skills, and recreation. A place to make friends and engage with the community during the day.',
    icon: 'Sun',
    features: [
      "Daily community outings and field trips",
      "Social skills development and peer interaction",
      "Creative arts, crafts, and recreational activities",
      "Volunteer opportunities within the community",
      "Safe, structured, and engaging environment"
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: "Change a Life — And Be Changed Forever",
    description: "",
    category: "Community & Purpose",
    duration: "Lifetime Impact",
    icon: "Heart",
    features: [
      "Wake up every day knowing you’re making a real difference",
      "Experience joy that money can’t buy",
      "Build a relationship that feels like family"
    ]
  },
  {
    id: '2',
    title: "Get Paid Monthly for the Care You Provide",
    description: "",
    category: "Financial Stability",
    duration: "Monthly Stipend",
    icon: "DollarSign",
    features: [
      "Competitive monthly, tax-free stipend",
      "Reliable direct deposit",
      "Compensation based on level of support",
      "Turn your spare room into dependable income"
    ]
  },
  {
    id: '3',
    title: "You Are Never Left Alone",
    description: "",
    category: "24/7 Professional Support",
    duration: "24/7 Access",
    icon: "ShieldCheck",
    features: [
      "On-call support team — day or night",
      "Full crisis management",
      "Ongoing expert guidance",
      "Step-by-step training before placement"
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "The Peterson Family",
    role: "Host Family since 2019",
    text: "Opening our home was the best decision we ever made. Milestone supported us every step of the way with training and 24/7 help. Our new family member brings so much joy to our lives every single day.",
    avatar: "https://images.pexels.com/photos/3791664/pexels-photo-3791664.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 2,
    name: "Maria & Jose R.",
    role: "Host Family since 2021",
    text: "We were nervous at first, but the process was seamless. The tax-free stipend allows me to stay home with my kids while providing care. It's not just a job to us; we have gained a true family member.",
    avatar: "https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 3,
    name: "The Thompson Family",
    role: "Host Family since 2015",
    text: "The support team at Milestone is incredible. Whenever we have a question or need a break, they are there. It's been 8 years, and we can't imagine our lives without him. Highly recommend taking the leap!",
    avatar: "https://images.pexels.com/photos/4259140/pexels-photo-4259140.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 4,
    name: "Sarah Jenkins",
    role: "Host Provider since 2022",
    text: "As an empty nester, the house felt too quiet. Becoming a host provider brought life back into my home. The matching process was so thorough—we truly are a perfect fit for each other's personalities.",
    avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 5,
    name: "David & Tom",
    role: "Host Family since 2020",
    text: "We work full time and were worried about the balance, but the Day Support Group program makes it possible. It's incredibly rewarding to see our guy grow in confidence and independence every month.",
    avatar: "https://images.pexels.com/photos/4553365/pexels-photo-4553365.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 6,
    name: "The Rodriguez Family",
    role: "Host Family since 2018",
    text: "Milestone isn't just an agency; they are a community. The events, the training, and the constant check-ins make us feel safe and valued. It's hard work sometimes, but the love we get back is worth 10x more.",
    avatar: "https://images.pexels.com/photos/3807632/pexels-photo-3807632.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 7,
    name: "Emily W.",
    role: "Host Provider since 2023",
    text: "I was looking for a way to work from home and make a difference. This opportunity checked every box. The financial stability is great, but the friendship I've built is priceless.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
];

export const FAQS = [
  {
    question: "What do I need to qualify as a Host Home Provider?",
    answer: "To qualify, you must have a safe, private bedroom available, pass all required background screenings, and complete DSPD-approved training prior to placement. Prior caregiving experience is helpful but not required. Final approval is subject to DSPD and agency standards."
  },
  {
    question: "How much daily support is usually required?",
    answer: "Support needs vary by individual and may include assistance with daily living activities, emotional support, transportation, medication reminders (if applicable), and skill-building. We carefully match individuals to host homes based on compatibility, preferences, and approved support capacity."
  },
  {
    question: "Do I receive training and respite support?",
    answer: "Yes. All Host Home Providers complete DSPD-approved training before placement. Ongoing training opportunities may also be available. Funded respite services are provided based on DSPD authorization and availability, allowing temporary relief through approved respite providers."
  },
  {
    question: "How much will I be paid as a Host Home Provider?",
    answer: "Host Home Providers receive a monthly stipend, which varies based on the individual’s assessed level of support and DSPD funding authorization. Compensation is typically structured as a non-taxable household support payment; however, providers should consult a tax professional for personal guidance."
  },
  {
    question: "How long does someone usually live in a Host Home?",
    answer: "Host Homes are intended to provide long-term, stable residential support. Length of placement depends on the individual’s preferences, needs, and DSPD approval, and may change over time based on person-centered planning."
  },
  {
    question: "Who decides placement into a Host Home?",
    answer: "All placements are client-driven and DSPD-approved. The individual, their support team, and DSPD jointly determine whether a Host Home is an appropriate fit. Hosts always have the right to accept or decline a placement."
  },
  {
    question: "What if the placement is not a good fit?",
    answer: "If challenges arise, we work closely with the individual, Host Home Provider, and DSPD to address concerns through support planning and services. If necessary, a transition may be arranged in accordance with DSPD policies to protect both the individual and the host family."
  }
];