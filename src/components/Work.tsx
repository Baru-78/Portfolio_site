import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    num: "01",
    name: "AI Chess Engine",
    category: "Game AI / Python",
    tools: "Python, C#, Minimax, Alpha-Beta Pruning",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    accent: "#e94560",
    emoji: "♟️",
  },
  {
    num: "02",
    name: "RAG AI Chatbot",
    category: "Generative AI / NLP",
    tools: "Python, LangChain, FAISS, OpenAI API, Streamlit",
    gradient: "linear-gradient(135deg, #0d0d0d 0%, #1a0533 50%, #2d1b69 100%)",
    accent: "#a855f7",
    emoji: "🤖",
  },
  {
    num: "03",
    name: "Smart Traffic Analyzer",
    category: "Full-Stack / ML",
    tools: "MongoDB, React, Express, Flask, Scikit-learn",
    gradient: "linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a3d62 100%)",
    accent: "#3b82f6",
    emoji: "📊",
  },
  {
    num: "04",
    name: "Skip Core AI",
    category: "ML / Chrome Extension",
    tools: "Python, TensorFlow, FastAPI, NLP, Chrome APIs",
    gradient: "linear-gradient(135deg, #0d1f0d 0%, #1a3a1a 50%, #14532d 100%)",
    accent: "#22c55e",
    emoji: "⚡",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.num}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <div className="work-image">
                <div
                  className="work-project-card"
                  style={{ background: project.gradient }}
                >
                  <div
                    className="work-project-glow"
                    style={{ background: project.accent }}
                  />
                  <span className="work-project-emoji">{project.emoji}</span>
                  <div className="work-project-label">
                    <span style={{ color: project.accent }}>
                      {project.category}
                    </span>
                    <strong>{project.name}</strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
