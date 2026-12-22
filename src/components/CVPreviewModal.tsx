import React, { useEffect } from 'react'
import { profileData } from '../data/portfolioData'
import { X, ExternalLink, Download, FileText, CheckCircle2 } from 'lucide-react'
import confetti from 'canvas-confetti'

interface CVPreviewModalProps {
  isOpen: boolean
  onClose: () => void
}

export const CVPreviewModal: React.FC<CVPreviewModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleDownloadConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffffff', '#a1a1aa', '#52525b', '#000000']
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 md:p-8" role="dialog" aria-modal="true" aria-labelledby="cv-modal-title">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl h-[90vh] sm:h-[88vh] rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0c0e14] border border-zinc-200 dark:border-zinc-800 shadow-2xl z-10 flex flex-col overflow-hidden">
        
        {/* Top Modal Bar */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Left: Title & File Badge */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white flex items-center justify-center shrink-0 shadow-2xs">
              <FileText className="w-5 h-5 stroke-[2]" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  id="cv-modal-title"
                  className="text-sm sm:text-base font-black text-zinc-950 dark:text-white truncate"
                >
                  Curriculum Vitae — {profileData.name}
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 shrink-0">
                  <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                  <span>PDF File</span>
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-mono truncate">
                Tran-Van-Cuong-CV.pdf • Interactive Preview
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 ml-auto">
            <a
              href={profileData.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 stroke-[2.2]" />
              <span className="hidden sm:inline">Open in New Tab</span>
              <span className="sm:hidden">Open</span>
            </a>

            <a
              href={profileData.cvUrl}
              download="Tran-Van-Cuong-CV.pdf"
              onClick={handleDownloadConfetti}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white dark:text-black bg-black dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-sm active:scale-95"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Download CV</span>
            </a>

            <button
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center transition-colors cursor-pointer border border-zinc-300 dark:border-zinc-700 active:scale-95"
            >
              <X className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>
        </div>

        {/* Center: Embedded PDF Viewer */}
        <div className="flex-1 min-h-0 bg-zinc-100 dark:bg-zinc-950 relative">
          <iframe
            src={`${profileData.cvUrl}#view=FitH`}
            title={`CV Preview - ${profileData.name}`}
            className="w-full h-full border-0"
          />
        </div>

        {/* Bottom Fallback Bar */}
        <div className="px-4 sm:px-6 py-2.5 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <span className="text-zinc-600 dark:text-zinc-400 font-medium">
            If your browser does not render the PDF preview directly above:
          </span>
          <a
            href={profileData.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono font-bold text-zinc-950 dark:text-white hover:underline"
          >
            <span>Click here to open PDF directly</span>
            <ExternalLink className="w-3.5 h-3.5 stroke-[2.2]" />
          </a>
        </div>

      </div>
    </div>
  )
}

export default CVPreviewModal
