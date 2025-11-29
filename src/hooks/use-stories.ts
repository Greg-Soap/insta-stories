import { useState, useEffect } from 'react'

export interface Story {
  id: string
  image: string // base64 string
  createdAt: number
}

const STORAGE_KEY = 'insta-stories'
const STORY_LIFETIME_MS = 5 * 60 * 1000 // 5 minutes

function getStoriesFromStorage(): Story[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function filterExpiredStories(stories: Story[]): Story[] {
  const now = Date.now()
  return stories.filter((story) => now - story.createdAt < STORY_LIFETIME_MS)
}

function saveStoriesToStorage(stories: Story[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stories))
  } catch {
    // Storage quota exceeded or other error
  }
}

export function useStories() {
  const [stories, setStories] = useState<Story[]>([])

  useEffect(() => {
    // Load and filter expired stories on mount
    const rawStories = getStoriesFromStorage()
    const filteredStories = filterExpiredStories(rawStories)
    setStories(filteredStories)
    // If any stories were filtered out, save the filtered list back to storage
    if (filteredStories.length !== rawStories.length) {
      saveStoriesToStorage(filteredStories)
    }
  }, [])

  useEffect(() => {
    // Set up interval to check and remove expired stories every 30 seconds
    const interval = setInterval(() => {
      setStories((prevStories) => {
        const filtered = filterExpiredStories(prevStories)
        if (filtered.length !== prevStories.length) {
          saveStoriesToStorage(filtered)
        }
        return filtered
      })
    }, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [])

  function addStory(imageBase64: string): void {
    const newStory: Story = {
      id: crypto.randomUUID(),
      image: imageBase64,
      createdAt: Date.now(),
    }
    setStories((prevStories) => {
      const updatedStories = [...prevStories, newStory]
      saveStoriesToStorage(updatedStories)
      return updatedStories
    })
  }

  function removeStory(id: string): void {
    const updatedStories = stories.filter((story) => story.id !== id)
    setStories(updatedStories)
    saveStoriesToStorage(updatedStories)
  }

  function clearAllStories(): void {
    setStories([])
    saveStoriesToStorage([])
  }

  return {
    stories,
    addStory,
    removeStory,
    clearAllStories,
  }
}

