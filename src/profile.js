export const github = 'https://github.com/AyoubGourstane04'
export const linkedin = 'https://www.linkedin.com/in/ayoub-gourstane-545308363/'
export const email = 'ayoubgourstan@gmail.com'

export const projects = [
  {
    title: 'Form & Field',
    image: 'shop.jpg',
    alt: 'Form & Field clothing storefront',
    description: 'I built a clothing store with guest checkout, stock reservations and a role-based admin dashboard. I deployed the React storefront and Spring Boot API on Oracle Cloud behind Nginx and Cloudflare.',
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'Redis'],
    demo: 'https://formandfield.dpdns.org/',
    repo: 'shop-app-frontend',
    backend: 'shop-app-backend',
  },
  {
    title: 'Campus Notes',
    image: 'campus.jpg',
    alt: 'Campus Notes with sample class notes in French',
    description: 'I built a web and Android notebook for pairing lecture notes with photos of the board. Students can search their notes by title or text, and everything stays on their device without an account.',
    tags: ['Ionic', 'Capacitor', 'JavaScript', 'Vite'],
    demo: 'https://classy-brigadeiros-30d82e.netlify.app/',
    repo: 'campus-notes',
  },
  {
    title: 'Student Enrollment',
    image: 'student-enrollment.png',
    description: 'I split student records, course listings and enrollment into three services. Each owns its MySQL data, and a Spring Cloud gateway routes requests using Eureka service discovery.',
    tags: ['Java', 'Spring Cloud', 'MySQL', 'Docker'],
    repo: 'student-enrollment-system',
  },
  {
    title: 'Album of the Day',
    image: 'album.png',
    alt: 'Desktop app with album artwork and track details',
    description: 'I built a desktop app that picks a random album from MusicBrainz and displays its artwork, release details and track list. It caches covers locally to avoid downloading the same image twice.',
    tags: ['Python', 'Tkinter', 'MusicBrainz API'],
    repo: 'Album-Of-The-Day-App',
  },
  {
    title: 'Short Links & QR Codes',
    image: 'url-shortener.png',
    description: 'I built a Spring Boot API and React interface that turn long URLs into short links and QR codes. PostgreSQL stores each destination and Redis caches frequent redirects.',
    tags: ['Spring Boot', 'TypeScript', 'Redis'],
    repo: 'url-shortener',
  },
  {
    title: 'Audio Denoising',
    image: 'noise-reduction.png',
    description: 'I trained a U-Net on a TPU to separate vocals from background noise. The model works on spectrograms, identifying which parts of the recording to keep before converting them back to audio.',
    tags: ['Python', 'TensorFlow', 'Librosa'],
    repo: 'Noise-Reduction-Project',
  },
  {
    title: 'Visual Product Search',
    image: 'cibr_proj.png',
    description: 'Shoppers can upload a photo to find similar products. I used MobileNetV2 to extract visual features and compare them with images in the catalog.',
    tags: ['React', 'Flask', 'TensorFlow'],
    repo: 'ecommerce-cbir-project',
  },
  {
    title: 'Virtual Museum',
    image: 'project_robot.png',
    description: 'Visitors explore a 3D museum in first person and ask a robot guide about the exhibits. The guide uses Gemini and speech synthesis to answer aloud.',
    tags: ['Java', 'JMonkeyEngine', 'Gemini'],
    url: "https://github.com/mohamedbenzraidi/robot-3d-java/tree/ayoub's_branch",
  },
  {
    title: 'Real-Time Age Estimation',
    image: 'ml_proj.jpg',
    description: 'I combined OpenCV face detection with a custom-trained MobileNetV2 model to estimate age from a live video feed.',
    tags: ['Python', 'OpenCV', 'Keras'],
    repo: 'Facial-Expression-age-Recognition-System',
  },
]
