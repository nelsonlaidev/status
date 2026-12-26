import { cn } from 'cn'
import { ArrowUpRightIcon, MoonIcon, SunIcon } from 'lucide-react'

import { IconButton } from '@/components/icon-button'
import { SITE_NAME } from '@/lib/seo'

const pageWidth = 'mx-auto w-[min(84%,1000px)] narrow:w-[90%]'
const year = new Date().getUTCFullYear()

type MainLayoutProps = {
  children: React.ReactNode
}

function toggleTheme() {
  const { dataset } = document.documentElement
  dataset.theme = dataset.theme === 'dark' ? 'light' : 'dark'

  try {
    localStorage.setItem('theme', dataset.theme)
  } catch {
    // Keep the current theme when browser storage is blocked.
  }
}

export function MainLayout(props: MainLayoutProps) {
  const { children } = props

  return (
    <>
      <header className='border-b'>
        <div className={cn(pageWidth, 'flex h-16 items-center gap-5 sm:h-20')}>
          <a href='https://nelsonlai.dev' aria-label='Nelson Lai home' className='mr-auto'>
            <span className="block h-6 w-8.5 bg-current mask-[url('/mark.svg')] mask-contain mask-center mask-no-repeat" />
          </a>
          <a href='https://nelsonlai.dev' className='flex items-center gap-1 text-sm hover:underline'>
            nelsonlai.dev <ArrowUpRightIcon size={16} />
          </a>
          <IconButton aria-label='Toggle color theme' onClick={toggleTheme}>
            <SunIcon className='dark:hidden' />
            <MoonIcon className='hidden dark:block' />
          </IconButton>
        </div>
      </header>

      <main className={cn(pageWidth, 'pt-[clamp(3rem,4.7vw,5rem)] pb-20 compact:pt-[2.4rem] compact:pb-12')}>
        {children}
      </main>

      <footer className={cn(pageWidth, 'border-t py-7 text-sm text-muted')}>{`© ${year} ${SITE_NAME}`}</footer>
    </>
  )
}
