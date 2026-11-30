import { FaPrint, FaExternalLinkAlt, FaDownload } from "react-icons/fa";
import { resumeUrl } from "../constants/resume";
import { useEffect, useRef } from "react";

const Resume = ({ isOpen, onClose }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleOpenNewTab = () => {
    window.open(resumeUrl, "_blank", "noopener,noreferrer");
  };

  const handlePrint = () => {
    const w = window.open(resumeUrl, "_blank", "noopener,noreferrer");
    if (w) {
      w.focus();
      w.onload = () => w.print();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-title"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full max-w-6xl overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-950 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 px-4 py-3 text-left">
          <h3 id="resume-preview-title" className="font-semibold text-white">Resume Preview</h3>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href={resumeUrl}
              download="Uday_Sharma_Resume.pdf"
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-500 flex items-center gap-1.5 transition-colors"
              aria-label="Download resume PDF"
            >
              Download <FaDownload className="text-xs" />
            </a>
            <button
              type="button"
              onClick={handleOpenNewTab}
              className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm text-white hover:bg-neutral-800 flex items-center gap-1.5 transition-colors"
              aria-label="Open resume in new tab"
            >
              Open in tab <FaExternalLinkAlt className="text-xs" />
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm text-white hover:bg-neutral-800 flex items-center gap-1.5 transition-colors"
              aria-label="Print resume"
            >
              Print <FaPrint className="text-xs" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-neutral-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-neutral-700 transition-colors"
              aria-label="Close resume preview"
            >
              Close
            </button>
          </div>
        </div>
        <div className="h-[calc(100%-57px)] w-full">
          <iframe
            ref={iframeRef}
            src={resumeUrl}
            title="Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
};

export default Resume;
