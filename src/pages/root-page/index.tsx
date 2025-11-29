import { SEO } from '@/components/seo'
import { StoriesList } from '@/components/stories'

export default function HomePage() {
  return (
    <>
      <SEO
        title='Stories - Share Your Moments'
        description='A practice demo project showcasing a social stories feature. Upload images, view them in fullscreen, and experience auto-advancing stories. This is a frontend-only demonstration project.'
      />
      <div className='w-full max-w-6xl mx-auto px-6'>
        {/* Hero Section */}
        <div className='text-center mb-16 mt-12 md:mt-20'>
          <h1 className='text-4xl md:text-5xl font-semibold mb-4 tracking-tight bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-600 bg-clip-text text-transparent'>
            Share Your Stories
          </h1>
          <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
            Create and share your moments. Upload images, view them in fullscreen, and let them tell
            your story.
          </p>
        </div>

        {/* Stories Section */}
        <div className='mb-16'>
          <div className='mb-8'>
            <h2 className='text-2xl font-semibold text-foreground mb-2'>Your Stories</h2>
            <p className='text-muted-foreground'>
              Click the plus icon to add a new story, or click on any story to view it.
            </p>
          </div>
          <div className='bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 border border-blue-200/50 rounded-xl p-8 shadow-lg'>
            <StoriesList />
          </div>
        </div>

        {/* Features Section */}
        <div className='grid md:grid-cols-3 gap-6 mb-16'>
          <div className='text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200/50 hover:shadow-lg transition-all'>
            <div className='size-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-md'>
              <svg
                className='size-6 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 4v16m8-8H4'
                />
              </svg>
            </div>
            <h3 className='font-semibold text-foreground mb-2'>Easy Upload</h3>
            <p className='text-sm text-muted-foreground'>
              Simply click the plus icon to upload your images and create stories instantly.
            </p>
          </div>
          <div className='text-center p-6 rounded-xl bg-gradient-to-br from-cyan-50 to-teal-50 border border-cyan-200/50 hover:shadow-lg transition-all'>
            <div className='size-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center mx-auto mb-4 shadow-md'>
              <svg
                className='size-6 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                />
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                />
              </svg>
            </div>
            <h3 className='font-semibold text-foreground mb-2'>Fullscreen View</h3>
            <p className='text-sm text-muted-foreground'>
              Experience your stories in immersive fullscreen mode with smooth transitions.
            </p>
          </div>
          <div className='text-center p-6 rounded-xl bg-gradient-to-br from-teal-50 to-blue-50 border border-teal-200/50 hover:shadow-lg transition-all'>
            <div className='size-12 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center mx-auto mb-4 shadow-md'>
              <svg
                className='size-6 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
                />
              </svg>
            </div>
            <h3 className='font-semibold text-foreground mb-2'>Auto-Advance</h3>
            <p className='text-sm text-muted-foreground'>
              Stories automatically advance every 5 seconds, creating a seamless viewing experience.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
