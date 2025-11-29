
export default function Footer() {
  return (
    <footer className='w-full border-t border-blue-200/50 bg-background'>
      <div className='max-w-6xl mx-auto px-6 py-8'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-muted-foreground'>
            &copy; {new Date().getFullYear()} Stories. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
