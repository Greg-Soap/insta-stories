import { useEffect, useState } from 'react'
import { X, Trash2 } from 'lucide-react'
import type { Story } from '@/hooks/use-stories'
import BaseDialog from '@/components/reusable/base-dialog'

interface StoryViewerProps {
  stories: Story[]
  initialIndex: number
  onClose: () => void
  onDelete: (storyId: string) => void
}

const STORY_DURATION = 5000 // 5 seconds in milliseconds

export function StoryViewer({ stories, initialIndex, onClose, onDelete }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [progress, setProgress] = useState(0)

  // Adjust index when stories array changes (e.g., after deletion)
  useEffect(() => {
    if (stories.length === 0) {
      onClose()
      return
    }

    // If current index is out of bounds, adjust it
    if (currentIndex >= stories.length) {
      setCurrentIndex(Math.max(0, stories.length - 1))
    }
  }, [stories.length, currentIndex, onClose])

  useEffect(() => {
    if (stories.length === 0) {
      onClose()
      return
    }

    // Reset progress when story changes
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        // Update by 1% every 50ms to reach 100% in 5000ms (5 seconds)
        const increment = (50 / STORY_DURATION) * 100
        const newProgress = prev + increment
        if (newProgress >= 100) {
          // Move to next story
          if (currentIndex < stories.length - 1) {
            setCurrentIndex((prev) => prev + 1)
          } else {
            // All stories finished, close viewer
            onClose()
          }
          return 0
        }
        return newProgress
      })
    }, 50)

    return () => clearInterval(interval)
  }, [currentIndex, stories.length, onClose])

  function handleNext(): void {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      onClose()
    }
  }

  function handlePrevious(): void {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  function handleKeyDown(event: React.KeyboardEvent): void {
    if (event.key === 'Escape') {
      onClose()
    } else if (event.key === 'ArrowRight') {
      handleNext()
    } else if (event.key === 'ArrowLeft') {
      handlePrevious()
    }
  }

  function handleConfirmDelete(): void {
    if (stories.length === 0 || currentIndex >= stories.length) return

    const currentStory = stories[currentIndex]
    const storyId = currentStory.id
    const wasLastStory = currentIndex === stories.length - 1
    const wasOnlyStory = stories.length === 1

    onDelete(storyId)

    if (wasOnlyStory) {
      onClose()
    } else if (wasLastStory) {
      // If it was the last story, move to the previous one
      setCurrentIndex((prev) => Math.max(0, prev - 1))
    }
    // Otherwise, stay on the same index (which will now show the next story)
  }

  if (stories.length === 0) return null

  const currentStory = stories[currentIndex]

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="dialog"
      aria-modal="true"
      aria-label="Story viewer"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 size-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors"
        aria-label="Close story viewer"
      >
        <X className="size-6 text-white" />
      </button>

      {/* Delete button with dialog */}
      <BaseDialog
        trigger={
          <button
            className="absolute top-4 right-20 z-10 size-10 rounded-full bg-black/50 hover:bg-red-600/70 flex items-center justify-center transition-colors"
            aria-label="Delete story"
          >
            <Trash2 className="size-5 text-white" />
          </button>
        }
        title="Delete Story?"
        description="Are you sure you want to delete this story? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        actionVariant="destructive"
        onConfirm={handleConfirmDelete}
      />

      {/* Progress bars */}
      <div className="absolute top-0 left-0 right-0 flex gap-1 p-4 z-10">
        {stories.map((_, index) => (
          <div
            key={index}
            className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-white transition-all duration-75 ease-linear"
              style={{
                width: index < currentIndex ? '100%' : index === currentIndex ? `${progress}%` : '0%',
              }}
            />
          </div>
        ))}
      </div>

      {/* Story image */}
      <div className="w-full h-full flex items-center justify-center">
        <img
          src={currentStory.image}
          alt={`Story ${currentIndex + 1}`}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Navigation areas */}
      <button
        onClick={handlePrevious}
        className="absolute left-0 top-0 bottom-0 w-1/3 cursor-pointer"
        aria-label="Previous story"
        disabled={currentIndex === 0}
      />
      <button
        onClick={handleNext}
        className="absolute right-0 top-0 bottom-0 w-1/3 cursor-pointer"
        aria-label="Next story"
      />
    </div>
  )
}

