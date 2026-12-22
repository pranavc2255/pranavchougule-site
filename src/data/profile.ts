export const focusAreas = [
  { label: 'Robot Learning', sub: 'Imitation Learning · Reinforcement Learning · Sim-to-Real Transfer' },
  { label: 'Robotic Manipulation & Control', sub: 'Contact-Rich Manipulation · Force Feedback · Sensor-Guided Control' },
  { label: 'Computer Vision & 3D Perception', sub: 'Object Detection · Instance Segmentation · 3D Reconstruction · Gaussian Splatting' },
  { label: 'Vision-Language Models & AI', sub: 'Multimodal Reasoning · Scene Understanding · Contact-Aware Planning' },
  { label: 'Robotics Simulation', sub: 'NVIDIA Isaac Lab · Isaac Sim · MuJoCo · ROS 2' },
  { label: 'Autonomous Robotic Inspection', sub: 'Nondestructive Evaluation · Ultrasonic Testing · Infrastructure, Manufacturing & Aerospace Structures' },
]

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

export const profileLinks = [
  { label: 'Email', href: 'mailto:pranavc2204@gmail.com', value: 'pranavc2204@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/pranavc2255/', value: '/pranavc2255' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranavc2255/', value: '/in/pranavc2255' },
]

export const hero = {
  headline: 'I build robots that see, touch, and measure the physical world.',
  summary: 'I work on robot learning, force-guided manipulation, and 3D perception, and I take systems from hardware and control code through to published results.',
  availability: 'Looking for Summer 2027 robotics internships',
}

export const homeProjects = [
  {
    title: 'A robot arm that decides where to touch',
    result: '90.3%',
    resultLabel: 'material identification accuracy (65 of 72)',
    summary: 'A UR3e with a depth camera finds a brick, concrete, or timber specimen, identifies it, and picks a clean spot for its ultrasonic sensors. It chose proper contact in 19 of 21 cases, with an F1 score of 0.867 against 0.764 for a computer vision baseline.',
    role: 'First author. I developed the vision-language pipeline and integrated the arm, camera, and ultrasonic hardware.',
    stack: 'ROS 2 · PyTorch · Qwen2.5-VL · Grounding DINO · SAM 2 · CLIP',
    image: { src: '/images/research/vlm-robotic-upv-platform.jpg', alt: 'UR3e robot arm with ultrasonic end-effector and depth camera above timber, concrete, and brick specimens' },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1016/j.eswa.2026.134816' },
      { label: 'Code', href: 'https://github.com/pranavc2255/Robotic_Contact_aware_VLM_UPV_System' },
    ],
  },
  {
    title: 'Robotic ultrasonic testing that matches a human operator',
    result: '0.59%',
    resultLabel: 'bias against manual measurement, over 300 points',
    summary: 'An automated end-effector presses ultrasonic transducers against reclaimed bricks to check whether they can be reused. Its readings matched manual ones on 10 bricks, with lower variability.',
    role: 'Co-author. I built the robotic system and wrote the UR3e and Arduino stepper control code.',
    stack: 'UR3e · UR RTDE · Arduino · Stepper control · Ultrasonics',
    image: { src: '/images/research/brick-robotic-upv.jpg', alt: 'Robot arm holding two ultrasonic transducers against a clay brick, beside the data acquisition device' },
    links: [{ label: 'Paper', href: 'https://doi.org/10.1016/j.jobe.2026.117547' }],
  },
  {
    title: 'Injecting CO\u2082 into fresh 3D-printed concrete',
    result: '28 of 30',
    resultLabel: 'injections detected by laser monitoring',
    summary: 'A robot arm injects CO\u2082 into fresh mortar while a laser profiler measures how the surface responds. Across 30 injections, depth had the largest effect on the surface.',
    role: 'First author. I automated the injection with a UR3e and a syringe pump, and built the 3D surface monitoring.',
    stack: 'UR3e · Arduino · Keyence laser profiler · Python',
    image: { src: '/images/research/co2-injection-setup.jpg', alt: 'Robot arm with a gas injection mechanism and laser profiler above fresh concrete slurry' },
    links: [{ label: 'Paper', href: 'https://doi.org/10.1117/12.3093819' }],
  },
]

export const moreWork = [
  { title: 'Learning force control for robotic inspection', note: 'Ongoing', text: 'Reinforcement and imitation learning controllers that hold steady sensor contact, trained in MuJoCo and Isaac Lab for transfer to a real UR3e.', href: '/research', linkLabel: 'Research' },
  { title: 'Gaussian splatting for photogrammetry', note: 'arXiv, 2025', text: 'Rendered new camera views from Blender poses. On an indoor scene, Gaussian splatting resolved 0.707 lp/mm against 0.561 for photogrammetry.', href: 'https://arxiv.org/abs/2508.07483', linkLabel: 'Preprint' },
  { title: 'Multi-robot search and rescue', note: '2023', text: 'TurtleBot3 robots explore and map a simulated search-and-rescue site together, using RRT exploration, 2D SLAM, and YOLO detection.', href: 'https://github.com/pranavc2255/multirobot-exploration-searchrescue', linkLabel: 'Code' },
]

export const educationSummary = [
  { school: 'Drexel University', degree: 'Ph.D. candidate', when: 'Expected 2028' },
  { school: 'Arizona State University', degree: 'M.S. Robotics and Autonomous Systems', when: '2024' },
  { school: 'VJTI Mumbai', degree: 'B.Tech. Mechanical Engineering', when: '2020' },
]
