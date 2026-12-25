// All portfolio copy lives here. Edit this file to change what the site says.

export const profile = {
  name: 'Sachin Ballari',
  email: 'sachinballari061@gmail.com',
  resume: '/Sachin-Ballari-Resume.pdf',
  location: 'Dharwad, Karnataka, India',
};

// Every section, in page order. `nav` is its short name in the header; `under` highlights a parent instead.
export const sections = [
  { id: 'top', label: 'Home' },
  { id: 'academics', label: 'Academics', nav: 'Academics' },
  { id: 'engineering', label: 'Engineering projects', nav: 'Engineering' },
  { id: 'skills', label: 'Skills and tools', nav: 'Skills' },
  { id: 'design', label: 'Product design', nav: 'Design' },
  { id: 'creative', label: 'Film and photography', nav: 'Creative' },
  { id: 'sketchbook', label: 'Sketchbook', under: 'creative' },
  { id: 'leadership', label: 'Leadership', nav: 'Leadership' },
  { id: 'journey', label: 'Journey' },
  { id: 'about', label: 'About me', nav: 'About' },
  { id: 'contact', label: 'Contact', nav: 'Contact' },
];

// The four kinds of work, listed under the introduction.
export const areas = [
  { label: 'Engineering', text: 'Raspberry Pi, sensors and computer vision', icon: 'Nodes', tone: 'purple', href: '#engineering' },
  { label: 'Product design', text: 'Five case studies, from research to prototype', icon: 'Pens', tone: 'pink', href: '#design' },
  { label: 'Film and photography', text: 'Freelance work since 2022', icon: 'Camera', tone: 'orange', href: '#creative' },
  { label: 'Leadership', text: 'A college media team of about 25', icon: 'Members', tone: 'green', href: '#leadership' },
];

// The card that pops up on the landing screen.
export const studio = { title: 'Step inside my 3D portfolio', text: 'A cinematic studio you explore by scrolling.', action: 'Enter the studio', href: 'https://3d-portfolio-nine-ecru.vercel.app/' };

export const socials = [
  { label: 'LinkedIn', handle: 'sachin-s-b', href: 'https://www.linkedin.com/in/sachin-s-b-0715a6252/' },
  { label: 'GitHub', handle: 'SachinBallari', href: 'https://github.com/SachinBallari' },
  { label: 'Behance', handle: 'sachinballari', href: 'https://www.behance.net/sachinballari' },
  { label: 'Dribbble', handle: 'sachin-ballari', href: 'https://dribbble.com/sachin-ballari' },
  { label: 'Instagram', handle: '@sachframes', href: 'https://www.instagram.com/sachframes/' },
  { label: 'YouTube', handle: 'SachinSBallari', href: 'https://www.youtube.com/c/SachinSBallari' },
];

export const academics = [
  { term: 'Degree', detail: 'B.E. in Electronics and Communication Engineering', note: 'Nov 2023 to Jun 2027' },
  { term: 'College', detail: 'SDM College of Engineering and Technology', note: 'Dharwad, Karnataka' },
  { term: 'Working areas', detail: 'Embedded systems, IoT, computer vision, circuit design' },
  { term: 'Lab tools', detail: 'Proteus, Keil µVision, MATLAB, Xilinx, Cadence' },
  { term: 'Before this', detail: 'Pre-University Course at JSS PU College, Dharwad', note: '2021 to 2023' },
];

export const campus = [
  { id: 'campus', alt: 'Sachin writing in a notebook at a shared desk, a classmate beside him' },
  { id: 'campus-library', alt: 'Students choosing books from a shelf in the college library' },
  { id: 'campus-block', alt: 'Three students with backpacks in front of the central library and computing block' },
  { id: 'campus-shelves', alt: 'Sachin in the college library with his camera, shelves of bound journals behind him' },
];

export const story = [
  { id: 'd-desk', pos: '42% 50%', when: '2020', title: 'Drawing and video', text: 'I took up portrait drawing in the lockdown, and started making videos for YouTube.', alt: 'A portrait drawing in progress, pencils beside it' },
  { id: 'ph-tripod', pos: '30% 40%', when: '2022', title: 'Work for real businesses', text: 'Photographs, reels and social content for local brands. People either respond to a picture or they don’t.', alt: 'A photographer in a blue jacket working with a camera on a tripod' },
  { id: 'desk-writing', pos: '72% 40%', when: '2023', title: 'Electronics engineering', text: 'A different habit: trace the signal, find where it breaks, fix that. I joined the media team the same year.', alt: 'Sachin writing in a notebook at a classroom desk' },
  { id: 'work-tagx', pos: '50% 50%', when: '2025', title: 'Product design', text: 'Where both habits meet. I enjoy turning a complex problem into a simple interface.', alt: 'Three screens from the TAGX app' },
];

// `path` is the signal path: each step is a stage, `via` names what passes to the next one.
// `scene` picks the small animation in SignalDemo; `ms` is how long that step plays.
export const engineering = [
  {
    id: 'smart-camera',
    title: 'AI-based smart camera for suspicious activity detection', short: 'smart camera',
    date: 'Mar to Apr 2026',
    problem: 'A camera records everything and understands nothing, so someone still has to watch the feed. This one watches for suspicious activity itself and sends an alert when it sees it.',
    contribution: [
      'Used YOLOv8 with OpenCV and PyTorch to analyse each frame of live video.',
      'Ran detection on a Raspberry Pi, so one small, low-power device can cover a location.',
      'Connected a Telegram bot that sends security alerts automatically.',
      'Optimised the code to run smoothly on limited hardware.',
    ],
    hardware: 'Raspberry Pi 4, Pi Camera',
    software: 'Python, YOLOv8, OpenCV, PyTorch, Telegram Bot API',
    path: [
      { nodes: [{ scene: 'camera', logo: 'Raspberry Pi', ms: 2400, t: 'Pi Camera', s: 'Records live video' }], via: 'frames' },
      { nodes: [{ scene: 'opencv', logo: 'OpenCV', ms: 1900, t: 'OpenCV', s: 'Reads each frame' }], via: 'image' },
      { nodes: [{ scene: 'yolo', logo: 'YOLOv8', ms: 2100, t: 'YOLOv8', s: 'Detects suspicious activity on the Raspberry Pi 4' }], via: 'detection' },
      { nodes: [{ scene: 'telegram', logo: 'Telegram', ms: 2200, t: 'Telegram bot', s: 'Sends the alert to a phone' }] },
    ],
  },
  {
    id: 'navigation-stick',
    title: 'Smart navigation stick for visually impaired people', short: 'navigation stick',
    date: 'Aug to Dec 2025',
    problem: 'An ordinary cane only finds what it touches. This stick senses obstacles ahead of it and adds location, so its user can move more independently indoors and outdoors.',
    contribution: [
      'Wrote the Python code that reads sensor data and detects obstacles in real time.',
      'Added GPS and further sensors for guidance both indoors and outdoors.',
      'Connected the Raspberry Pi to the external sensors so every part works together.',
    ],
    hardware: 'Raspberry Pi, ultrasonic and time-of-flight sensors, GPS, motion sensors, audio and vibration feedback',
    software: 'Python',
    path: [
      { nodes: [{ scene: 'ultrasonic', ms: 1300, t: 'Ultrasonic', s: 'Detects an obstacle' }, { scene: 'tof', ms: 1200, t: 'Time of flight', s: 'Measures the distance' }, { scene: 'gps', ms: 1200, t: 'GPS', s: 'Finds the location' }, { scene: 'motion', ms: 1200, t: 'Motion', s: 'Senses movement' }], via: 'distance, position, movement' },
      { nodes: [{ scene: 'pi', logo: 'Raspberry Pi', ms: 1600, t: 'Raspberry Pi', s: 'Python reads the sensors and decides' }], via: 'warning' },
      { nodes: [{ scene: 'audio', ms: 2000, t: 'Audio', s: 'Speaks a warning' }, { scene: 'vibration', ms: 1600, t: 'Vibration', s: 'Shakes the handle' }] },
    ],
  },
];

export const engineeringMore = [
  {
    id: 'tagx-platform',
    title: 'TAGX web platform',
    kind: 'Major project, in development',
    summary: 'The TAGX marketplace built as a working web application, with separate client, creator and admin workspaces. Clients book against real availability, and the database stops two people reserving the same slot.',
    stack: 'Next.js, TypeScript, PostgreSQL, Prisma',
    link: { label: 'Source on GitHub', href: 'https://github.com/SachinBallari/MJ_01' },
    path: [
      { nodes: [{ i: 'user', t: 'Client' }, { i: 'camera', t: 'Creator' }, { i: 'settings', t: 'Admin' }], via: 'requests' },
      { nodes: [{ i: 'app', t: 'Next.js application' }], via: 'transactions' },
      { nodes: [{ i: 'db', t: 'PostgreSQL', s: 'Bookings and availability' }] },
    ],
  },
  {
    id: 'traffic-light',
    title: 'Traffic light simulator',
    kind: 'Microcontroller simulation',
    summary: 'A traffic signal controller designed around the 8051 microcontroller, programmed in Embedded C and simulated in Proteus.',
    stack: '8051, Embedded C, Keil µVision, Proteus',
    path: [
      { nodes: [{ i: 'code', t: 'Embedded C', s: 'Written in Keil µVision' }], via: 'program' },
      { nodes: [{ i: 'chip', t: '8051 microcontroller', s: 'Simulated in Proteus' }], via: 'port outputs' },
      { nodes: [{ i: 'dot', t: 'Red' }, { i: 'dot', t: 'Amber' }, { i: 'dot', t: 'Green' }] },
    ],
  },
  {
    id: 'clap-switch',
    title: 'Clap switch circuit',
    kind: 'Analog electronics',
    summary: 'A sound-activated LED control circuit built from a microphone sensor, transistors and discrete components. No code involved.',
    stack: 'Analog electronics, transistors, circuit design',
    path: [
      { nodes: [{ i: 'mic', t: 'Microphone', s: 'Picks up the clap' }], via: 'small signal' },
      { nodes: [{ i: 'chip', t: 'Transistor stage' }], via: 'switched current' },
      { nodes: [{ i: 'idea', t: 'LED' }] },
    ],
  },
];

export const design = [
  { id: 'tagx', title: 'TAGX', category: 'Creative services marketplace', image: 'work-tagx', alt: 'TAGX app screens: onboarding, home feed and a photographer’s profile', description: 'A mobile marketplace that connects clients with photographers, videographers, designers and other creative professionals in Dharwad, Hubli and Belagavi. I interviewed six users and built the design system underneath it.', meta: 'Research, UX, UI, design system. Mobile, 2026', href: '/tagx-case-study-reference.html' },
  { id: 'boathelper', title: 'BoatHelper', category: 'Boat maintenance marketplace', image: 'work-boathelper', alt: 'BoatHelper app screens: boat overview, service offers and task progress', description: 'Boat owners post a repair, compare offers from craftsmen, follow the work and pay once they accept it. This covers the boat owner’s app.', meta: 'UX, UI, user flows. Mobile, 2026', href: '/boathelper-case-study.html' },
  { id: 'pop-upi', title: 'POP UPI website', category: 'Payments, commerce and rewards', image: 'work-pop-upi', alt: 'POP UPI desktop dashboard with payments, bills and shopping', description: 'A desktop experience that brings payments, bills, shopping, transactions and POPcoin rewards into one connected dashboard. An independent concept with a coded prototype.', meta: 'Visual system, interaction design. Desktop web', href: '/pop-upi-case-study.html' },
  { id: 'rbi', title: 'RBI website redesign', category: 'Public information', image: 'work-rbi', alt: 'Redesigned Reserve Bank of India homepage concept', description: 'A task-first redesign that makes official RBI information clearer, easier to verify and simpler to navigate. An independent concept, not affiliated with RBI.', meta: 'Research synthesis, information architecture, UI. Responsive web, 2026', href: '/rbi-case-study.html' },
  { id: 'interactive-portfolio', title: 'Interactive portfolio', category: 'Portfolio design system', image: 'work-studio', alt: 'A warm studio room with a desk, laptop, camera and album', description: 'My studio translated into a scroll-driven interface. The laptop opens projects, the camera holds photographs and film, and the album holds drawings.', meta: 'Design system, typography, motion. Web', href: '/interactive-portfolio-case-study.html', extra: { label: 'Visit the live site', href: 'https://3d-portfolio-nine-ecru.vercel.app' } },
];

export const films = [
  { id: 'aftermovie', title: 'Concert night', note: 'Event film', len: '1:00', w: 960, h: 540 },
  { id: 'product', title: 'Whisky Smoke', note: 'Product film', len: '0:08', w: 540, h: 960 },
  { id: 'library', title: 'On campus', note: 'Short film', len: '0:43', w: 640, h: 640 },
  { id: 'doors', title: 'All doors', note: 'Edit, for SACHFRAMES', len: '0:16', w: 540, h: 966 },
  { id: 'captures', title: 'The one who captures', note: 'Personal film', len: '0:12', w: 540, h: 966 },
  { id: 'passion', title: 'Love for my passion', note: 'Personal film', len: '0:32', w: 640, h: 640 },
  { id: 'engineer', title: 'Life of an average engineer', note: 'Reel', len: '0:17', w: 540, h: 960 },
  { id: 'concert', title: 'Live set', note: 'Event reel', len: '0:29', w: 540, h: 960 },
  { id: 'bts', title: 'Behind the scenes', note: 'Making of a short film', len: '0:47', w: 540, h: 960 },
  { id: 'tenthings', title: 'Before your shoot', note: 'Reel', len: '0:07', w: 640, h: 640 },
];

// Rows keep every photograph uncropped: widths follow each picture's own proportions.
export const photoRows = [
  [
    { id: 'ph-concert', alt: 'A singer on stage under blue spotlights, seen past raised phones', cap: 'Nikon Z 50II, 66 mm, f/5, 1/160 s, ISO 1000. 18 Apr 2026' },
    { id: 'ph-monkeys', alt: 'Monkeys resting on a red rock cliff above the water' },
  ],
  [
    { id: 'ph-musicians', alt: 'Musicians at an evening gathering, with string lights behind them' },
    { id: 'ph-scaffold', alt: 'Two workers on scaffolding on top of a building, under a grey sky' },
    { id: 'ph-crowd', alt: 'A man in the audience at an evening event, framed by blurred figures' },
  ],
  [
    { id: 'ph-sunset', alt: 'A person sitting on rocks by the water at sunset' },
    { id: 'ph-harmonium', alt: 'Hands playing a harmonium' },
    { id: 'ph-hands', alt: 'Joined hands in close-up, with people seated behind' },
  ],
];

export const freelance = [
  { name: 'Shiv Sagar Restaurant', work: 'Commercial reels and food photography' },
  { name: 'LEA Canteen', work: 'Food photography, reels and social media content' },
  { name: 'Independent creators', work: 'Cinematic reels, portraits and behind-the-scenes films' },
  { name: 'Events and festivals', work: 'Photography, videography and aftermovies' },
];

export const drawingStudy = [
  { id: 'd-teresa', alt: 'Portrait of Mother Teresa in a blue-bordered sari' },
  { id: 'd-teresa-face', alt: 'Close view of the face in the Mother Teresa portrait' },
  { id: 'd-teresa-cross', alt: 'Close view of the crucifix and sari in the Mother Teresa portrait' },
];
export const drawingProcess = [
  { id: 'd-desk', alt: 'A portrait in progress on the desk, with pencils beside it' },
  { id: 'd-elder-wip', alt: 'Portrait of an elderly woman, with part of the page still unfinished' },
  { id: 'd-elder', alt: 'The finished portrait of the elderly woman, her head covered' },
];
export const drawings = [
  { id: 'd-beard', alt: 'Portrait of an old man with a long white beard and a knitted cap' },
  { id: 'd-turban', alt: 'Portrait of a man with a moustache and a large wrapped turban' },
  { id: 'd-dali', alt: 'Portrait after Dalí, with a long curled moustache' },
  { id: 'd-boy', alt: 'Portrait of a boy in a checked shirt' },
  { id: 'd-laugh', alt: 'Portrait of a laughing man in a patterned shirt' },
  { id: 'd-chin', alt: 'Portrait of a smiling woman with a red bindi, her hand at her chin' },
  { id: 'd-cap', alt: 'Portrait of a man in a black cap and thick glasses' },
  { id: 'd-suit', alt: 'Portrait of a man in a white turban and suit' },
  { id: 'd-shawl', alt: 'Portrait of a smiling woman with a red bindi and a shawl' },
  { id: 'd-sari', alt: 'Portrait of a woman in a patterned sari' },
  { id: 'd-profile', alt: 'A man’s profile and face joined in one portrait, with an earring' },
  { id: 'd-scarf', alt: 'Portrait of a bearded man in a white headscarf' },
  { id: 'd-frown', alt: 'Portrait of a frowning man with spiky hair and a beard' },
  { id: 'd-shout', alt: 'A man shouting with his hands on his head' },
  { id: 'd-colour', alt: 'Colour drawing of a man in yellow sunglasses and a striped shirt' },
  { id: 'd-mother', alt: 'Colour drawing of a mother kissing her baby' },
];

export const leadership = [
  { when: 'Before an event', icon: 'Calendar', tone: 'blue', what: 'I plan the photo and video coverage, split the work across the team, and agree with the organisers what they need and by when. The promotion starts here too.' },
  { when: 'On the day', icon: 'Camera', tone: 'orange', what: 'I direct photography and videography on the ground, make the creative calls, and move people when the schedule changes.' },
  { when: 'After it', icon: 'Film', tone: 'purple', what: 'I run the editing workflow, schedule what gets posted, and keep the team to its deadlines.' },
  { when: 'Between events', icon: 'Members', tone: 'green', what: 'I coordinate workshops, mentor newer members and look after the college’s social media.' },
];

// Years are decimals (2025.58 = Aug 2025). Items with show: false are not rendered.
export const axis = { from: 2020, to: 2027.5, now: 2026.98 };
export const journey = [
  { group: 'Education', items: [
    { title: 'Pre-University Course', org: 'JSS PU College, Dharwad', date: '2021 to 2023', s: 2021.42, e: 2023.33 },
    { title: 'B.E. in Electronics and Communication', org: 'SDMCET, Dharwad', date: '2023 to 2027', s: 2023.83, e: 2027.5 },
  ] },
  { group: 'Engineering', items: [
    { title: 'Smart navigation stick', org: 'Academic project', date: 'Aug to Dec 2025', s: 2025.58, e: 2026.0 },
    { title: 'AI-based smart camera', org: 'Academic project', date: 'Mar to Apr 2026', s: 2026.17, e: 2026.33 },
    // Not in either version of the resume, so it stays off the page until Sachin confirms it.
    { show: false, title: 'AI/ML development intern', org: 'Agamya Cyber Tech', date: 'Jul to Aug 2026', s: 2026.5, e: 2026.67 },
  ] },
  { group: 'Creative', items: [
    { title: 'YouTube content creator', org: 'Video creation, editing and storytelling, started during the pandemic', date: '2020', s: 2020.2, e: 2021.0 },
    { title: 'Freelance creative', org: 'Photography, short-form video and social content for local businesses', date: '2022 to now', s: 2022, e: 2026.98 },
    { title: 'Graphic designer', org: 'Visual identities, posters and social media creatives', date: '2023 to now', s: 2023, e: 2026.98 },
  ] },
  { group: 'Leadership', items: [
    { title: 'SDMCET media team', org: 'Joined as a volunteer, now team lead', date: '2023 to now', s: 2023.83, e: 2026.98 },
  ] },
  { group: 'Design', items: [
    { title: 'UI/UX design', org: 'Independent and academic projects', date: '2025 to now', s: 2025, e: 2026.98 },
  ] },
];

export const skills = [
  { group: 'Engineering and embedded systems', icon: 'Nodes', tone: 'purple', tools: ['Raspberry Pi', '8051 microcontroller', 'Sensors', 'IoT', 'Circuit design', 'Proteus', 'Keil µVision', 'MATLAB', 'Xilinx', 'Cadence'], used: [['Navigation stick', '#navigation-stick'], ['Traffic light simulator', '#traffic-light'], ['Clap switch', '#clap-switch']] },
  { group: 'Programming and development', icon: 'Code', tone: 'blue', tools: ['Python', 'C', 'Embedded C', 'Verilog HDL', 'VS Code', 'Git', 'GitHub'], used: [['Smart camera', '#smart-camera'], ['TAGX web platform', '#tagx-platform']] },
  { group: 'AI and computer vision', icon: 'Brain', tone: 'pink', tools: ['YOLOv8', 'OpenCV', 'PyTorch basics', 'Claude', 'Codex'], used: [['Smart camera', '#smart-camera']] },
  { group: 'UI/UX and product design', icon: 'Pens', tone: 'orange', tools: ['Figma', 'UX research', 'User flows', 'Wireframing', 'Prototyping', 'Interaction design', 'Design systems'], used: [['TAGX', '#design'], ['RBI redesign', '#design']] },
  { group: 'Filmmaking and creative production', icon: 'Film', tone: 'yellow', tools: ['Premiere Pro', 'Cinematography', 'Photography', 'Video editing', 'Graphic design', 'Drawing'], used: [['Films', '#films'], ['Photographs', '#photographs'], ['Sketchbook', '#sketchbook']] },
  { group: 'Leadership and collaboration', icon: 'Members', tone: 'green', tools: ['Team coordination', 'Event coverage', 'Creative planning', 'Task distribution', 'Mentoring'], used: [['SDMCET media team', '#leadership']] },
];

export const achievements = [
  { title: 'Best Designer, FIGMAVERSE workshop', org: 'QWERTY.I/O and SDMCET Dharwad', note: 'Recognised as best designer in a UI/UX workshop using Figma', year: '2023', kind: 'Award', lead: true },
  { title: 'Cloud Mania: cloud services and containerised web app deployment', org: 'Google Developer Student Clubs, SDMCET', year: 'Nov 2023', kind: 'Workshop' },
  { title: 'AI tools workshop', org: 'be10x', year: 'Oct 2023', kind: 'Workshop' },
  { title: 'Python workshop: AI in 50 lines of code', org: 'Google Developer Student Clubs, SDMCET', year: 'Oct 2023', kind: 'Workshop' },
];
