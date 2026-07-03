import React, { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useMenuStore } from '../lib/store'
import { ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import InsidePage from './pages/InsidePage'

export default function PreviewPanel() {
  const {
    categories,
    dishes,
    zoomLevel,
    previewPage,
    setZoomLevel,
    setPreviewPage
  } = useMenuStore()

  const printContainerRef = useRef<HTMLDivElement>(null)

  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  // Page navigation (Total 6 inside pages)
  const handlePrevPage = () => {
    if (previewPage > 1) setPreviewPage(previewPage - 1)
  }

  const handleNextPage = () => {
    if (previewPage < 6) setPreviewPage(previewPage + 1)
  }

  // PDF Export Engine (opens native browser print preview dialog)
  const handleExportPDF = () => {
    window.print()
  }

  // Render current selected page (mapped from 1-6 to inside pages 2-7)
  const renderActivePage = (pageNumber: number) => {
    const mappedPageNumber = pageNumber + 1
    return <InsidePage pageNumber={mappedPageNumber} categories={categories} dishes={dishes} />
  }

  return (
    <div className="flex flex-col h-full bg-[#1F1F23] overflow-hidden select-none font-sans relative">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#18181B] border-b border-gray-800 shrink-0">
        {/* Navigation */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevPage}
            disabled={previewPage === 1}
            className="p-1.5 bg-gray-850 hover:bg-gray-800 disabled:opacity-20 text-gray-300 rounded cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <span className="text-xs font-bold text-gray-300 min-w-24 text-center">
            PAGE {previewPage} OF 6
          </span>

          <button
            onClick={handleNextPage}
            disabled={previewPage === 6}
            className="p-1.5 bg-gray-850 hover:bg-gray-800 disabled:opacity-20 text-gray-300 rounded cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Page Jumper */}
        <div className="flex items-center gap-1.5">
          <label className="text-[10px] text-gray-500 font-bold uppercase hidden sm:inline">Jump to:</label>
          <select
            value={previewPage}
            onChange={e => setPreviewPage(parseInt(e.target.value))}
            className="px-2 py-1 bg-gray-900 border border-gray-800 rounded text-xs text-gray-300 focus:outline-none"
          >
            <option value="1">Page 1: Breakfast & Juices</option>
            <option value="2">Page 2: Starters & Workout</option>
            <option value="3">Page 3: Tandoor & Kabab</option>
            <option value="4">Page 4: Indian Main Course</option>
            <option value="5">Page 5: Soups & Chinese</option>
            <option value="6">Page 6: Combos & Desserts</option>
          </select>
        </div>

        {/* Zoom & Export */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-gray-900 border border-gray-800 rounded p-0.5">
            <button
              onClick={() => setZoomLevel(Math.max(0.4, zoomLevel - 0.1))}
              className="p-1 text-gray-400 hover:text-white hover:bg-gray-800 rounded cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold text-gray-400 px-1.5 min-w-10 text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel(Math.min(1.5, zoomLevel + 0.1))}
              className="p-1 text-gray-400 hover:text-white hover:bg-gray-800 rounded cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleExportPDF}
            className="px-3 py-1.5 bg-[#800000] text-[#FFF1C5] font-bold text-xs rounded flex items-center gap-1.5 hover:bg-[#990000] cursor-pointer shadow-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Print PDF
          </button>
        </div>
      </div>

      {/* Viewport container */}
      <div className="flex-1 overflow-auto p-4 flex items-start justify-center bg-[#1E1E22]">
        <div 
          className="transition-transform duration-200 ease-out origin-top shadow-2xl relative"
          style={{ 
            transform: `scale(${zoomLevel})`,
            width: '794px', // Hardcoded A4 width in pixels at ~96 DPI
            height: '1123px' // Hardcoded A4 height in pixels
          }}
        >
          {renderActivePage(previewPage)}
        </div>
      </div>

      {/* React Portal to append print pages at body root for @media print styles */}
      {mounted && createPortal(
        <div id="print-container-root">
          <div ref={printContainerRef} className="flex flex-col text-black bg-white">
            <div className="print-page-sheet"><InsidePage pageNumber={2} categories={categories} dishes={dishes} /></div>
            <div className="print-page-sheet"><InsidePage pageNumber={3} categories={categories} dishes={dishes} /></div>
            <div className="print-page-sheet"><InsidePage pageNumber={4} categories={categories} dishes={dishes} /></div>
            <div className="print-page-sheet"><InsidePage pageNumber={5} categories={categories} dishes={dishes} /></div>
            <div className="print-page-sheet"><InsidePage pageNumber={6} categories={categories} dishes={dishes} /></div>
            <div className="print-page-sheet"><InsidePage pageNumber={7} categories={categories} dishes={dishes} /></div>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
