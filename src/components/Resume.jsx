import { FaPrint, FaExternalLinkAlt } from "react-icons/fa";
import { resumeUrl } from "../constants/resume";
import { useRef } from "react";

const Resume = ({ isOpen, onOpen, onClose }) => {
  const iframeRef = useRef(null);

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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-title"
    >
      <div className="relative w-full h-full max-w-none overflow-hidden rounded-0 border border-neutral-700 bg-neutral-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-3 text-left">
          <h3 id="resume-preview-title" className="font-semibold text-white">Resume Preview</h3>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleOpenNewTab}
              className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm text-white hover:bg-neutral-800 flex items-center gap-1.5"
              aria-label="Open resume in new tab"
            >
              Open in tab <FaExternalLinkAlt className="text-xs" />
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm text-white hover:bg-neutral-800 flex items-center gap-1.5"
              aria-label="Print resume"
            >
              Print <FaPrint className="text-xs" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-neutral-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-neutral-700"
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
