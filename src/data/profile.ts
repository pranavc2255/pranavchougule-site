export const focusAreas = [
  { label: 'Robot Learning', sub: 'Imitation Learning · Reinforcement Learning · Sim-to-Real Transfer' },
  { label: 'Robotic Manipulation & Control', sub: 'Contact-Rich Manipulation · Force Feedback · Sensor-Guided Control' },
  { label: 'Computer Vision & 3D Perception', sub: 'Object Detection · Instance Segmentation · 3D Reconstruction · Gaussian Splatting' },
  { label: 'Vision-Language Models & AI', sub: 'Multimodal Reasoning · Scene Understanding · Contact-Aware Planning' },
  { label: 'Robotics Simulation', sub: 'NVIDIA Isaac Lab · Isaac Sim · MuJoCo · ROS 2' },
  { label: 'Autonomous Robotic Inspection', sub: 'Nondestructive Evaluation · Ultrasonic Testing · Infrastructure, Manufacturing & Aerospace Structures' },
]

export const introduction = 'I am a Ph.D. candidate at Drexel University working on intelligent robotic systems, robot learning, and AI-driven perception. My research focuses on robotic manipulation, multimodal sensing, and autonomous inspection using vision-language models, imitation learning, reinforcement learning, and sim-to-real transfer.'
export const interaction = 'I develop robotic systems that use visual and sensor feedback to improve physical interaction, decision-making, and measurement reliability, with applications in the inspection of civil infrastructure, manufactured components, and aerospace structures.'

export const projects = [
  {
    title: 'Force-Guided Robotic Ultrasonic Inspection Using Imitation and Reinforcement Learning',
    status: 'Ongoing Research',
    topics: 'Robot Learning · Reinforcement Learning · Imitation Learning · Sim-to-Real',
    description: 'Developing learning-based approaches for robotic ultrasonic inspection using force-sensor feedback. Designing force-guided contact-control policies and sim-to-real transfer using MuJoCo, NVIDIA Isaac Sim, and Isaac Lab.',
    results: null,
    technologies: ['Python', 'PyTorch', 'MuJoCo', 'Isaac Sim', 'Isaac Lab', 'ROS 2', 'Force Sensing'],
    figure: { src: '/images/research/force-guided-upv-setup.jpg', width: 614, height: 580, alt: 'UR3e robot arm with the UPV end-effector, Jetson Nano, stepper driver, Arduino Mega, sensor amplifiers, and UPV instrument', caption: 'Robotic ultrasonic pulse velocity testing system (Ph.D. candidacy report, Fig. 6).' },
  },
  {
    title: 'Vision-Language AI-Guided Robotic Ultrasonic Inspection',
    status: null,
    topics: 'Robotic Perception · Multimodal AI · Computer Vision · Autonomous Inspection',
    description: 'Developed a vision-language-guided robotic inspection framework using Grounding DINO, SAM 2, CLIP, and Qwen2.5-VL-32B for material identification and contact-aware inspection planning.',
    results: 'Achieved 90.3% material-identification accuracy, 90.5% proper-contact selection, and an F1 score of 0.867 in the evaluated tasks.',
    technologies: ['UR3e', 'ROS 2', 'Intel RealSense D435i', 'Qwen2.5-VL', 'Grounding DINO', 'SAM 2', 'CLIP', 'Python', 'PyTorch'],
    figure: { src: '/images/research/vlm-robotic-upv-platform.jpg', width: 1000, height: 754, alt: 'UR3e robot arm with a UPV end-effector and depth camera above timber, concrete, and brick specimens, with the ultrasonic data acquisition device', caption: 'Robotic UPV platform and test materials. Chougule & Ebrahimkhanlou (2026), Expert Systems with Applications, Fig. 6.' },
  },
]

export const publications = [
  {
    category: 'Journal Articles',
    title: 'A Vision-Language Artificial Intelligence System for Contact-Aware Robotic Ultrasonic Inspection of Reclaimed Construction Materials',
    authors: 'Chougule, P., & Ebrahimkhanlou, A. (2026).',
    venue: 'Expert Systems with Applications, 335, 134816',
    status: 'Published',
    doi: '10.1016/j.eswa.2026.134816',
    figure: { src: '/images/research/vlm-contact-conditions.jpg', width: 622, height: 236, alt: 'Two photos of ultrasonic transducers on a construction material: (a) poor contact near mortar residue, (b) proper contact on a clean surface', caption: 'Transducer contact conditions: (a) poor contact, (b) proper contact. Chougule & Ebrahimkhanlou (2026), Expert Systems with Applications, Fig. 10.' },
    firstAuthor: true,
    underReview: false,
  },
  {
    category: 'Journal Articles',
    title: 'A Robotic Ultrasonic Pulse Velocity System for Reclaimed Clay Bricks: A Statistical Comparison Between Manual and Robotic Measurements',
    authors: 'Nguyen, D. H. N., Chougule, P., Holgate, A., Cruz Rios, F., & Ebrahimkhanlou, A. (2026).',
    venue: 'Journal of Building Engineering',
    status: 'Published',
    doi: '10.1016/j.jobe.2026.117547',
    figure: { src: '/images/research/brick-robotic-upv.jpg', width: 840, height: 695, alt: 'Robotic arm with 3D-printed holders and dry-contact ultrasonic transducers on a clay brick, with the data acquisition device', caption: 'Experimental setup for robotic UPV measurements. Nguyen et al. (2026), Journal of Building Engineering, Fig. 5 (CC BY 4.0).' },
    firstAuthor: false,
    underReview: false,
  },
  {
    category: 'Conference Proceedings',
    title: 'Laser-Based Monitoring of Robotic Carbon Dioxide Injection in Fresh Additively Manufactured Concrete',
    authors: 'Chougule, P., Abraham, D., Farnam, Y., & Ebrahimkhanlou, A. (2026).',
    venue: 'Proceedings of SPIE, 13952, 139520L',
    status: 'Published',
    doi: '10.1117/12.3093819',
    figure: { src: '/images/research/co2-injection-setup.jpg', width: 976, height: 836, alt: 'UR3e robot arm with a gas-injection mechanism and Keyence laser profiler above fresh concrete slurry', caption: 'Robotic CO\u2082 injection and laser profiling setup. Chougule et al. (2026), Proc. SPIE, Fig. 1(a).' },
    firstAuthor: true,
    underReview: false,
  },
]

export const about = [
  'I am a Ph.D. candidate at Drexel University specializing in Robotics, Physical AI, Computer Vision, and Robot Learning.',
  'My research investigates how robots can perceive their environments, interact with physical objects, and use sensor feedback to make intelligent decisions. I develop robotic inspection systems using vision-language models, multimodal perception, force sensing, and autonomous robotic manipulation.',
  'My ongoing research explores imitation learning, reinforcement learning, and sim-to-real transfer for force-guided robotic inspection using MuJoCo, NVIDIA Isaac Sim, and Isaac Lab.',
  'Previously, I earned an M.S. in Robotics and Autonomous Systems from Arizona State University and a B.Tech. in Mechanical Engineering from VJTI Mumbai.',
]
export const interests = 'Robot Learning, Embodied AI, Physical AI, Reinforcement Learning, Imitation Learning, Robotic Manipulation, Computer Vision, Multimodal Perception, and Autonomous Robotics.'
export const profileLinks = [
  { label: 'Email', href: 'mailto:pranavc2204@gmail.com', value: 'pranavc2204@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/pranavc2255/', value: '/pranavc2255' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranavc2255/', value: '/in/pranavc2255' },
]
