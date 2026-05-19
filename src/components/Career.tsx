import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br />
          Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – Computer Science & Engineering</h4>
                <h5>Pandit Deendayal Energy University</h5>
              </div>
              <h3>2023 – Now</h3>
            </div>
            <p>
              Currently pursuing B.Tech in Computer Science and Engineering with a CGPA of <strong>8.9</strong>.
              Focused on building AI/ML systems, full-stack web applications, and intelligent automation tools.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Content & Documentation Leader</h4>
                <h5>Social and Science Committee</h5>
              </div>
              <h3>2025 – 2026</h3>
            </div>
            <p>
              Led documentation and content strategy for cultural events engaging over 7000+ participants across the university.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Documentation Head</h4>
                <h5>Mind Ripple – Quizzing Club</h5>
              </div>
              <h3>2024 – 2025</h3>
            </div>
            <p>
              Organized quiz competitions and intellectual events across the university, managing documentation and content outreach.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Content Sub-Committee Member</h4>
                <h5>Brahman – Technical Committee</h5>
              </div>
              <h3>2024 – 2025</h3>
            </div>
            <p>
              Assisted in organizing technical events focused on innovation and problem solving within the university tech community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
