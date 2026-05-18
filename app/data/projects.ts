export interface Project {
  id: string;
  num: string;
  title: string;
  tagline: string;
  type: string;
  emoji: string;
  bannerEmojis: string[];
  accentColor: string;
  tags: string[];
  stack: string[];
  description: string;
  features: string[];
  stats: { value: string; label: string }[];
  image: string;
}

export const projects: Project[] = [
  {
    id: "nexus",
    num: "01",
    title: "NEXUS",
    tagline: "Immersive 3D virtual communication with spatial audio & AI avatars.",
    type: "Communication / Unity 3D",
    emoji: "🌐",
    bannerEmojis: [],
    accentColor: "#378ADD",
    tags: ["Unity 3D", "Vivox", "Avaturn", "Photon"],
    stack: ["Unity 3D", "C#", "Vivox SDK", "Avaturn", "Photon Network", "WebSockets"],
    description:
      "NEXUS transforms meetings into immersive 3D experiences. Move freely in shared environments with real-time spatial audio and personalized AI avatars. Built for seamless, human-centric remote collaboration without VR hardware.",
    features: [
      "Real-time 3D Unity rendering",
      "Proximity-based spatial voice",
      "AI-generated personalized avatars",
      "No VR hardware required",
    ],
    stats: [
      { value: "3D", label: "IMMERSIVE ENVIRONMENT" },
      { value: "Spatial", label: "REAL-TIME AUDIO" },
      { value: "MULTI-USER", label: "LIVE INTERACTION" },
    ],
    image: "/nexus.png",
  },
  {
    id: "swipesync",
    num: "02",
    title: "SwipeSync",
    tagline: "Touchless App Transfer. Control your devices with hand gestures.",
    type: "Cross Platform Transfer / Python ",
    emoji: "👆",
    bannerEmojis: [],
    accentColor: "#1D9E75",
    tags: ["Python", "Electron", "WebSockets", "Flask"],
    stack: ["Python", "Electron", "WebSockets", "Flask", "OpenCV", "MediaPipe"],
    description:
      "SwipeSync is an innovative cross-device application that enables users to transfer apps or trigger actions using simple hand gestures. Built with gesture recognition, WebSocket communication, and real-time feedback, SwipeSync eliminates the need for traditional UI-based interactions, allowing seamless, intuitive control between connected devices.",
    features: [
      "Gesture Detection",
      "Real-Time Communication",
      "Cross-Platform Functionality",
      "App Launching and Transfer",
    ],
    stats: [
      { value: "Cross-Device", label: "Transfer" },
      { value: "Motion", label: "Detection" },
      { value: "Instant", label: "Transfer" },
    ],
    image: "/swipesync.png",
  },


  {
    id: "Image Classification Model Using CNN",
    num: "03",
    title: "Image Classification Model",
    tagline: "Classifying Images with the Power of CNN's.",
    type: "Deep Learning / Keras",
    emoji: "🔬",
    bannerEmojis: [],
    accentColor: "#EF9F27",
    tags: ["Python", "Keras", "TensorFlow", "Scikit-learn","NumPy"],
    stack: ["Python", "TensorFlow", "Keras", "scikit-learn", "Google Colab", "NumPy","Conv2D Layers","MaxPooling2D Layers"],
    description:
      "Built a CNN using Keras to classify images of cats and dogs. The model was trained on augmented image data to enhance generalization and evaluated using accuracy metrics. This project provided hands-on experience in deep learning, image preprocessing, and model optimization for real-world applications.",
    features: [
      "Feature Extraction with Conv2D",
      "Real-Time Classification",
      "Image Pattern Learning",
      "Binary Image Classification",
    ],
    stats: [
      { value: "Image", label: "Intelligence System" },
      { value: "Data", label: "Processing" },
      { value: "Pattern", label: "Recognition" },
    ],
    image: "/cnn.png",
  },
  {
    id: "linkedin-gen",
    num: "04",
    title: " Automatic LinkedIn Post Generator",
    tagline: "Smarter LinkedIn posts, instantly.",
    type: "NLP / GenAI",
    emoji: "✍️",
    bannerEmojis: [],
    accentColor: "#D85A30",
    tags: ["React.js", "Node.js", "OpenAI API", "Firebase"],
    stack: ["React.js", "Node.js", "OpenAI API", "Firebase"],
    description:
      "Built an AI-powered LinkedIn Post Generator to help people create engaging LinkedIn content faster and more consistently. The tool supports multiple content categories, generates professional posts with hooks and hashtags, and allows users to edit or regenerate content before posting. I’m currently looking for feedback on improving the content quality, personalization, and overall user experience.",
    features: [
      "AI-Powered Post Generation",
      "Multi-Category Content Creation",
      "Personalized LinkedIn Content",
      "Direct LinkedIn scheduling",
    ],
    stats: [
      { value: "AI", label: "Posting" },
      { value: "Content", label: "generation" },
      { value: "Post", label: "Builder" },
    ],
    image: "/auto.png",
  },
];