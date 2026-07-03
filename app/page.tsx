'use client'

import React, { useEffect, useState } from 'react'
import { useMenuStore } from '../lib/store'
import EditorPanel from '../components/EditorPanel'
import PreviewPanel from '../components/PreviewPanel'
import { Utensils } from 'lucide-react'

export default function Home() {
  const { fetchData, categories, isLoading } = useMenuStore()
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit')

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Show a full-page loading spinner on initial load if we have no categories yet
  if (isLoading && categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#18181B] text-gray-200">
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 bg-[#800000] rounded-2xl animate-bounce shadow-lg">
            <Utensils className="w-10 h-10 text-[#FFF1C5]" />
          </div>
          <p className="text-sm font-bold font-serif uppercase tracking-widest animate-pulse text-[#FFF1C5]">
            Loading Aroma Menu Editor...
          </p>
          <div className="w-24 h-1 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-[#800000] animate-progress-bar rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row h-screen w-screen overflow-hidden bg-[#18181B]">
      {/* Mobile Tab Toggle Bar (visible only on mobile/tablet) */}
      <div className="flex lg:hidden bg-[#121214] border-b border-gray-800 p-2 shrink-0 justify-center z-20">
        <div className="flex bg-[#1E1E22] border border-gray-800 rounded-lg p-0.5 w-full max-w-sm">
          <button
            onClick={() => setActiveTab('edit')}
            className={`flex-1 py-1.5 text-center text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
              activeTab === 'edit'
                ? 'bg-[#800000] text-[#FFF1C5] shadow-sm font-extrabold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Edit Menu
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-1.5 text-center text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
              activeTab === 'preview'
                ? 'bg-[#800000] text-[#FFF1C5] shadow-sm font-extrabold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Preview & Print
          </button>
        </div>
      </div>

      {/* Left Panel: Editor */}
      <div className={`${activeTab === 'edit' ? 'flex' : 'hidden lg:flex'} w-full lg:w-[42%] h-full flex-col border-r border-gray-800 shrink-0`}>
        <EditorPanel />
      </div>

      {/* Right Panel: Live PDF Preview & Export */}
      <div className={`${activeTab === 'preview' ? 'flex' : 'hidden lg:flex'} w-full lg:w-[58%] h-full flex-col bg-[#1E1E22]`}>
        <PreviewPanel />
      </div>
    </div>
  )
}
