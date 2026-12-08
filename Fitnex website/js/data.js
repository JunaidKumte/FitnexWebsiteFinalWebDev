(function (global) {
  'use strict';

  var REAL_CARDIO_FLOOR = './assets/images/image_8b5b1a27.png';
  var REAL_RECOVERY_ROOM = './assets/images/image_80a7e0a3.png';
  var REAL_RECEPTION_LOBBY = './assets/images/image_e71c2a77.png';
  var REAL_SHOWER_SUITE = './assets/images/image_b4edfd71.png';
  var WEIGHTS_ZONE_IMG = './assets/images/zone_weights_strength_1796745051203.jpg';
  var ZUMBA_STUDIO_IMG = './assets/images/zone_zumba_studio_1796745052337.jpg';
  var YOGA_STUDIO_IMG = './assets/images/zone_yoga_hygiene_1796745051625.jpg';

  global.FITNEX_DATA = {
    clubInfo: {
      phone: '+91 86697 91238',
      phoneHref: 'tel:+918669791238',
      hoursWeekday: '05:30 – 22:00',
      hoursSunday: '07:00 – 13:00',
    },

    disciplines: [
      {
        id: 'weights',
        name: 'Strength & Weights',
        tagline: 'Progressive overload on calibrated racks and free weights.',
        meta: 'Free Weights · Olympic Racks · Guided Form',
        description:
          'Dedicated strength floor equipped with competition-grade barbells, power racks, and matte dumbbells up to 50 kg, supervised by certified floor coaches.',
        highlights: [
          'Form verification on compound lifts',
          'Structured hypertrophy and strength splits',
          'Dedicated deadlift and squat platforms',
        ],
        image: WEIGHTS_ZONE_IMG,
        alt: 'Fitnex Gym Solapur free weights and dumbbell zone with warm cove lighting',
      },
      {
        id: 'cardio',
        name: 'Cardio Conditioning',
        tagline: 'Treadmill bays, heavy bags, and turf conditioning without joint strain.',
        meta: 'Treadmills · Boxing Bag · Turf Conditioning',
        description:
          'Climate-controlled cardio deck at Fitnex Gym Solapur featuring commercial treadmills, cable stations, heavy punching bag work, and dedicated turf lanes.',
        highlights: [
          'Row of commercial treadmills for zero wait times',
          'Heavy bag & functional cable conditioning',
          'Heart-rate pacing guidance from trainers',
        ],
        image: REAL_CARDIO_FLOOR,
        alt: 'Fitnex Gym Solapur actual cardio floor with treadmills, cable station, and heavy punching bag',
      },
      {
        id: 'zumba',
        name: 'Zumba Studio',
        tagline: 'High-energy rhythm conditioning in an acoustic studio.',
        meta: 'Group Batch · High Burn · Beginner Friendly',
        description:
          'Choreographed cardio-dance sessions on sprung hardwood flooring that build stamina, coordination, and calorie burn in an upbeat group setting.',
        highlights: [
          'Morning and evening mixed and women-friendly batches',
          'Sprung hardwood floor to protect knees and ankles',
          'Curated playlists led by licensed instructors',
        ],
        image: ZUMBA_STUDIO_IMG,
        alt: 'Fitnex Gym Solapur Zumba group studio with hardwood floor and warm lighting',
      },
      {
        id: 'yoga',
        name: 'Yoga & Mobility',
        tagline: 'Breath-led strength, posture correction, and recovery.',
        meta: 'Hatha & Vinyasa · Posture · Core Mobility',
        description:
          'Calm studio sessions focused on spinal decompression, hip and shoulder mobility, breath control, and active recovery between heavy lifting days.',
        highlights: [
          'Sanitized individual mats and props provided',
          'Guided flexibility work for desk workers and lifters',
          'Small-group alignment adjustments',
        ],
        image: YOGA_STUDIO_IMG,
        alt: 'Fitnex Gym Solapur serene yoga studio with neatly spaced dark mats on oak flooring',
      },
    ],

    standards: [
      {
        number: '01',
        title: 'Hygienic Maintenance',
        subtitle: 'Spotless floors, recovery suites & locker hygiene',
        description:
          'Every bench, barbell knurling, cardio console, and relaxation suite is disinfected on a strict rotation. Spotless locker rooms, glass shower enclosures, and organized weight racks ensure a clean training atmosphere from 5:30 AM to 10:00 PM.',
        detail: '2-Hour Disinfection Cycle · Fresh Air Flow · Clean Shower & Locker Suites',
        image: REAL_SHOWER_SUITE,
        alt: 'Fitnex Gym Solapur spotless glass shower and recovery suite',
      },
      {
        number: '02',
        title: 'Trained Coaching Staff',
        subtitle: 'Certified floor trainers present every hour',
        description:
          'Our coaching team does not sit behind a desk. Certified trainers actively monitor posture across our treadmill, boxing bag, and free-weight zones, spot heavy sets, and keep beginners confident.',
        detail: 'Active Floor Supervision · Injury Prevention · Spotter Support',
        image: REAL_CARDIO_FLOOR,
        alt: 'Fitnex Gym Solapur training floor with treadmills, cable machines, and punching bag',
      },
      {
        number: '03',
        title: 'Expert Guidance & Onboarding',
        subtitle: 'Structured welcome & personalized training splits',
        description:
          'From your first step at our Jule Solapur reception desk, every new member receives a baseline mobility check, body composition intake, and a clear 4-week workout blueprint tailored to fat loss, lean muscle, or stamina.',
        detail: 'Front-Desk Support · 4-Week Split · Progress Check-Ins',
        image: REAL_RECEPTION_LOBBY,
        alt: 'Fitnex Gym Solapur reception lobby with illuminated desk, lockers, and seating lounge',
      },
      {
        number: '04',
        title: 'Recovery & Wellness Suites',
        subtitle: 'Dedicated post-workout therapy & spa relaxation',
        description:
          'Training hard requires disciplined recovery. Fitnex pairs Weights, Cardio, Zumba, and Yoga with dedicated private recovery and massage rooms so members decompress and return stronger every session.',
        detail: 'Private Recovery Room · Glass Shower Enclosures · Hygienic Care',
        image: REAL_RECOVERY_ROOM,
        alt: 'Fitnex Gym Solapur private recovery and massage suite with warm wood paneling',
      },
    ],

    schedule: [
      {
        id: 'w-1',
        dayGroup: 'Mon – Sat',
        slot: 'Morning',
        time: '05:30 – 11:30',
        discipline: 'weights',
        title: 'Open Strength Floor & Assisted Lifting',
        coach: 'Floor Strength Team',
        zone: 'Main Iron Floor',
      },
      {
        id: 'c-1',
        dayGroup: 'Mon – Sat',
        slot: 'Morning',
        time: '06:00 – 11:30',
        discipline: 'cardio',
        title: 'Zone 2 & HIIT Conditioning Deck',
        coach: 'Coach Rohan',
        zone: 'Cardio Lounge',
      },
      {
        id: 'y-1',
        dayGroup: 'Mon – Sat',
        slot: 'Morning',
        time: '07:00 – 08:00',
        discipline: 'yoga',
        title: 'Morning Hatha, Mobility & Breathwork',
        coach: 'Coach Sneha',
        zone: 'Oak Studio',
      },
      {
        id: 'z-1',
        dayGroup: 'Mon – Sat',
        slot: 'Morning',
        time: '08:15 – 09:15',
        discipline: 'zumba',
        title: 'Morning Rhythm Zumba Burn',
        coach: 'Coach Priya',
        zone: 'Oak Studio',
      },
      {
        id: 'z-2',
        dayGroup: 'Mon – Sat',
        slot: 'Evening',
        time: '18:00 – 19:00',
        discipline: 'zumba',
        title: 'Evening High-Energy Zumba Batch',
        coach: 'Coach Priya',
        zone: 'Oak Studio',
      },
      {
        id: 'y-2',
        dayGroup: 'Mon – Sat',
        slot: 'Evening',
        time: '19:15 – 20:15',
        discipline: 'yoga',
        title: 'Post-Work Posture & Flexibility Flow',
        coach: 'Coach Sneha',
        zone: 'Oak Studio',
      },
      {
        id: 'w-2',
        dayGroup: 'Mon – Sat',
        slot: 'Evening',
        time: '16:30 – 22:00',
        discipline: 'weights',
        title: 'Peak-Hour Guided Strength & Hypertrophy',
        coach: 'Head Coach Vikram & Team',
        zone: 'Main Iron Floor',
      },
      {
        id: 'c-2',
        dayGroup: 'Sunday',
        slot: 'Morning',
        time: '07:00 – 13:00',
        discipline: 'cardio',
        title: 'Sunday Open Cardio & Active Recovery',
        coach: 'Floor Team',
        zone: 'Cardio Lounge & Floor',
      },
    ],

    memberships: [
      {
        id: 'monthly',
        duration: '1 Month',
        price: '₹2,000',
        cadence: 'per month',
        summary: 'Ideal for testing consistency with full access to gym floor and trainer floor support.',
        features: [
          'Full access to Weights & Cardio zones',
          'Initial fitness & posture orientation',
          'Locker & sanitized towel service',
        ],
      },
      {
        id: 'quarterly',
        duration: '3 Months',
        price: '₹5,000',
        cadence: '₹1,667 / month',
        summary: 'Our most popular 90-day transformation track with guided split revisions.',
        features: [
          'Unlimited Weights, Cardio, Zumba & Yoga',
          'Customized 12-week workout & nutrition plan',
          'Bi-weekly progress & body composition check-ins',
        ],
        featured: true,
      },
      {
        id: 'annual',
        duration: '12 Months',
        price: '₹14,000',
        cadence: '₹1,167 / month',
        summary: 'Year-round club commitment with priority batch access and freeze flexibility.',
        features: [
          'All-access pass across all 4 disciplines',
          'Quarterly 1-on-1 program redesign with Head Coach',
          '30-day membership freeze option for travel',
        ],
      },
    ],

    faqs: [
      {
        question: 'Where exactly is Fitnex Gym Solapur located?',
        answer:
          'We are located near Asra Bridge in Jule Solapur (close to the Mhetre Tower / Vishwakaran Park intersection, Solapur 413004). Two-wheeler and car parking space is conveniently available right outside the facility.',
      },
      {
        question: 'Do beginners receive guidance or do I need a personal trainer?',
        answer:
          'Every member receives expert floor guidance as part of membership. Our trained staff introduces you to machine mechanics, demonstrates proper form, and builds a beginner-friendly 4-week schedule before you lift heavy.',
      },
      {
        question: 'Are Zumba and Yoga included with Weights and Cardio?',
        answer:
          'Yes. Our Quarterly and Annual club memberships include full access to Weights, Cardio, Zumba, and Yoga group batches. You can also book a single-day guided trial session to experience any discipline first.',
      },
      {
        question: 'How is hygiene and equipment maintenance handled?',
        answer:
          'Hygienic maintenance is one of our core promises. Benches, dumbbells, cardio screens, and yoga mats are wiped down with hospital-grade disinfectant every two hours, plates are re-racked consistently, and restrooms are serviced throughout operating hours.',
      },
      {
        question: 'What are the daily opening hours at Fitnex Gym?',
        answer:
          'Monday through Saturday we are open from 05:30 AM to 10:00 PM (with peak morning and evening coached batches). On Sundays we are open from 07:00 AM to 01:00 PM for cardio and active recovery.',
      },
      {
        question: 'How can I book a trial visit or speak with a coach?',
        answer:
          'Click "Book a Trial" anywhere on this page to reserve your preferred morning or evening slot, or call us directly at +91 86697 91238 to schedule a guided club walkthrough.',
      },
    ],
  };
})(window);
