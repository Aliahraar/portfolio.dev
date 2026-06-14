'use client'

import { X } from 'lucide-react'
import { useState } from 'react'

type Props = {
  images: string[]
  onClose: () => void
}

export default function ProjectGalleryModal({ images, onClose }: Props) {
  const [index, setIndex] = useState(0)

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur flex items-center justify-center">
      <div className="relative max-w-3xl w-full mx-4 bg-[#0f0f16] rounded-xl p-4">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Image */}
        <img
          src={images[index]}
          className="w-full h-[420px] object-contain rounded-lg"
          alt="Project preview"
        />

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 mt-4 justify-center">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`border rounded ${
                  i === index
                    ? 'border-purple-500'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  className="w-16 h-12 object-cover rounded"
                  alt=""
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}