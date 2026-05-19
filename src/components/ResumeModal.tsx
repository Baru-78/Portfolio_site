import { useEffect } from "react";
import { MdClose, MdDownload } from "react-icons/md";
import "./styles/ResumeModal.css";

interface Props {
  onClose: () => void;
}

const ResumeModal = ({ onClose }: Props) => {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Prevent background scroll while open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div
        className="resume-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="resume-modal-header">
          <div className="resume-modal-title">
            <span className="resume-modal-dot" />
            <span className="resume-modal-dot" />
            <span className="resume-modal-dot" />
            <p>Het_Barot_Resume.pdf</p>
          </div>
          <div className="resume-modal-actions">
            <a
              href="/Het_Barot_Resume.pdf"
              download="Het_Barot_Resume.pdf"
              className="resume-download-btn"
              data-cursor="disable"
              title="Download Resume"
            >
              <MdDownload />
              <span>Download</span>
            </a>
            <button
              className="resume-close-btn"
              onClick={onClose}
              data-cursor="disable"
              title="Close"
            >
              <MdClose />
            </button>
          </div>
        </div>

        {/* PDF viewer */}
        <div className="resume-modal-body">
          <iframe
            src="/Het_Barot_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
            title="Het Barot Resume"
            className="resume-iframe"
          />
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
