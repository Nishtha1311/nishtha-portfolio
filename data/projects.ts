export type Project = {
  title: string;
  subtitle: string;
  image: string;
  description: string;
  /** Optional; card hides the row when missing. Never fill with guesses. */
  problem?: string;
  built?: string[];
  result?: string;
  tech: string[];
  github: string;
  live: string;
};

export const projects: Project[] = [
  {
    title: "TravelAI",
    subtitle: "AI Travel Planner",
    image: "/images/projects/travelai.png",
    description:
      "A full-stack AI travel planner that generates personalized itineraries, hotel suggestions and budget estimates using the Google Gemini API.",
    built: [
      "Travel planning, itinerary generation and trip management workflows with REST APIs.",
      "JWT authentication and protected middleware.",
      "Deployed on Render with MongoDB Atlas.",
    ],
    tech: ["Next.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT"],
    github: "https://github.com/Nishtha1311/ai-travel-planner",
    live: "https://travelai-jet-ten.vercel.app",
  },
  {
    title: "CodeForge AI",
    subtitle: "AI Coding Platform",
    image: "/images/projects/codeforge.png",
    description:
      "A full-stack AI coding platform that runs code with the Judge0 API and gives code explanations and debugging help with the Groq AI API.",
    built: [
      "Interactive code editor, submission handling and progress tracking.",
      "RESTful APIs with JWT authentication.",
      "Deployed on Render with MongoDB Atlas.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Judge0", "Groq AI", "JWT"],
    github: "https://github.com/Nishtha1311/CodeForge-AI",
    live: "https://codeforge-ai-git-main-nishtha-vatsa-s-projects.vercel.app",
  },
  {
    title: "iMessage Master",
    subtitle: "Real-Time Chat Application",
    image: "/images/projects/imessage.png",
    description:
      "Real-time chat application built using Socket.IO, Clerk authentication, Cloudinary image uploads, and MongoDB.",
    tech: ["React", "Socket.IO", "Node.js", "MongoDB", "Clerk"],
    github: "https://github.com/Nishtha1311/imessage-real-time-chat",
    live: "https://imessage-real-time-chat.vercel.app",
  },
];
