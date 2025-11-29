import { useRef, useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { useStories } from '@/hooks/use-stories'
import { StoryViewer } from './story-viewer'
import { cn } from '@/lib/utils'

interface StoriesListProps {
  className?: string
}

const STORY_SIZE = 64 // size-16 = 64px
const GAP_SIZE = 16 // gap-4 = 16px
const PLUS_BUTTON_WIDTH = STORY_SIZE + GAP_SIZE // 80px
const COLLAPSED_INDICATOR_WIDTH = STORY_SIZE + GAP_SIZE // 80px

export function StoriesList({ className }: StoriesListProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { stories, addStory, removeStory } = useStories()
  const [viewingIndex, setViewingIndex] = useState<number | null>(null)
  const [maxVisibleStories, setMaxVisibleStories] = useState(5)

  useEffect(() => {
    function calculateVisibleStories() {
      if (!containerRef.current) return

      const containerWidth = containerRef.current.clientWidth
      // Account for plus button width
      let availableWidth = containerWidth - PLUS_BUTTON_WIDTH

      // Calculate how many stories can fit without collapsed indicator
      let storiesThatFit = Math.floor(availableWidth / (STORY_SIZE + GAP_SIZE))

      // If we have more stories than can fit, reserve space for collapsed indicator and recalculate
      if (stories.length > storiesThatFit) {
        availableWidth -= COLLAPSED_INDICATOR_WIDTH
        storiesThatFit = Math.floor(availableWidth / (STORY_SIZE + GAP_SIZE))
      }

      setMaxVisibleStories(Math.max(1, storiesThatFit)) // At least show 1 story
    }

    calculateVisibleStories()

    const resizeObserver = new ResizeObserver(() => {
      calculateVisibleStories()
    })

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }

    return () => {
      resizeObserver.disconnect()
    }
  }, [stories.length])

  const visibleStories = stories.slice(0, maxVisibleStories)
  const remainingCount = stories.length - maxVisibleStories
  const hasMoreStories = remainingCount > 0

  function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>): void {
    const files = event.target.files
    if (!files || files.length === 0) return

    const imageFiles = Array.from(files).filter((file) => file.type.startsWith('image/'))

    if (imageFiles.length === 0) {
      alert('Please select image files')
      return
    }

    // Process all selected images
    imageFiles.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const base64 = e.target?.result as string
        if (base64) {
          addStory(base64)
        }
      }
      reader.readAsDataURL(file)
    })

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  function handlePlusClick(): void {
    fileInputRef.current?.click()
  }

  function handleStoryClick(index: number): void {
    setViewingIndex(index)
  }

  function handleCloseViewer(): void {
    setViewingIndex(null)
  }

  return (
    <>
      <div
        ref={containerRef}
        className={cn('flex gap-4 overflow-x-auto pb-2 scrollbar-hide', className)}
      >
        {/* Plus button for adding new story */}
        <button
          onClick={handlePlusClick}
          className="flex-shrink-0 size-16 rounded-full border-2 border-dashed border-blue-300 flex items-center justify-center hover:border-blue-500 hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 transition-all cursor-pointer bg-card shadow-sm hover:shadow-md"
          aria-label="Add new story"
        >
          <Plus className="size-6 text-blue-600" />
        </button>

        {/* Story circles */}
        {visibleStories.map((story, index) => {
          const colors = [
            'border-blue-400 hover:ring-blue-300',
            'border-cyan-400 hover:ring-cyan-300',
            'border-teal-400 hover:ring-teal-300',
          ]
          const colorClass = colors[index % colors.length]
          return (
            <button
              key={story.id}
              onClick={() => handleStoryClick(index)}
              className={`flex-shrink-0 size-16 rounded-full overflow-hidden border-2 ${colorClass} hover:scale-105 transition-all cursor-pointer ring-2 ring-transparent shadow-md hover:shadow-lg`}
              aria-label={`View story ${index + 1}`}
            >
              <img
                src={story.image}
                alt={`Story ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          )
        })}

        {/* Collapsed indicator for remaining stories */}
        {hasMoreStories && (
          <button
            onClick={() => handleStoryClick(maxVisibleStories)}
            className="flex-shrink-0 size-16 rounded-full border-2 border-blue-400 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 flex items-center justify-center hover:scale-105 transition-all cursor-pointer ring-2 ring-transparent hover:ring-blue-300 shadow-md hover:shadow-lg"
            aria-label={`View ${remainingCount} more stories`}
          >
            <span className="text-sm font-semibold text-blue-600">
              +{remainingCount}
            </span>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          aria-label="Upload story images"
        />
      </div>

      {viewingIndex !== null && (
        <StoryViewer
          stories={stories}
          initialIndex={viewingIndex}
          onClose={handleCloseViewer}
          onDelete={removeStory}
        />
      )}
    </>
  )
}

