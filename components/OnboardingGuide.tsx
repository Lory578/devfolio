'use client'

import { useEffect, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { getDictionary } from '@/lib/i18n'

type Step = 'input' | 'generate' | 'copy' | 'confirm'

const STORAGE_STEP = 'devfolio.onboarding.step'
const STORAGE_DONE = 'devfolio.onboarding.done'

function getStepForPath(pathname: string): Step {
  return pathname === '/' ? 'input' : 'copy'
}

function getSelector(step: Step): string | null {
  if (step === 'input') return '#onboarding-username'
  if (step === 'generate') return '#onboarding-generate'
  if (step === 'copy') return '#onboarding-copy'
  return null
}

function getMessage(step: Step, labels: ReturnType<typeof getDictionary>['onboarding']): string {
  if (step === 'input') return labels.step1
  if (step === 'generate') return labels.step2
  if (step === 'copy') return labels.step3
  return labels.confirmBody
}

interface Props {
  labels: ReturnType<typeof getDictionary>['onboarding']
}

export default function OnboardingGuide({ labels }: Props) {
  const pathname = usePathname()
  const [active, setActive] = useState(false)
  const [step, setStep] = useState<Step>('input')
  const [rect, setRect] = useState<DOMRect | null>(null)

  const currentStep = useMemo<Step>(() => {
    if (step === 'confirm') return 'confirm'
    if (pathname !== '/' && (step === 'input' || step === 'generate')) return 'copy'
    if (step === 'copy' && pathname === '/') return 'input'
    return step
  }, [step, pathname])

  const selector = useMemo(() => getSelector(currentStep), [currentStep])

  useEffect(() => {
    let disposed = false
    const timer = window.setTimeout(() => {
      if (disposed) return

      if (window.localStorage.getItem(STORAGE_DONE) === '1') {
        setActive(false)
        return
      }

      const savedStep = window.localStorage.getItem(STORAGE_STEP) as Step | null
      const initial = savedStep ?? getStepForPath(pathname)
      setStep(initial)
      setActive(true)
    }, 0)

    return () => {
      disposed = true
      window.clearTimeout(timer)
    }
  }, [pathname])

  useEffect(() => {
    if (!active) return
    window.localStorage.setItem(STORAGE_STEP, currentStep)
  }, [active, currentStep])

  useEffect(() => {
    if (!active || !selector) return

    const updateRect = () => {
      const el = document.querySelector(selector) as HTMLElement | null
      setRect(el ? el.getBoundingClientRect() : null)
    }

    updateRect()
    window.addEventListener('resize', updateRect)
    window.addEventListener('scroll', updateRect, true)

    const input = document.querySelector('#onboarding-username') as HTMLInputElement | null
    const generateButton = document.querySelector('#onboarding-generate') as HTMLButtonElement | null
    const copyButton = document.querySelector('#onboarding-copy') as HTMLButtonElement | null

    const handleInput = () => {
      if (currentStep === 'input' && input?.value.trim()) {
        setStep('generate')
        window.localStorage.setItem(STORAGE_STEP, 'generate')
      }
    }

    const handleGenerate = () => {
      if (currentStep === 'generate') {
        setStep('copy')
      }
    }

    const handleCopy = () => {
      if (currentStep === 'copy') {
        setStep('confirm')
      }
    }

    input?.addEventListener('input', handleInput)
    generateButton?.addEventListener('click', handleGenerate)
    copyButton?.addEventListener('click', handleCopy)

    return () => {
      window.removeEventListener('resize', updateRect)
      window.removeEventListener('scroll', updateRect, true)
      input?.removeEventListener('input', handleInput)
      generateButton?.removeEventListener('click', handleGenerate)
      copyButton?.removeEventListener('click', handleCopy)
    }
  }, [active, selector, currentStep])

  if (!active) return null

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-60 bg-black/25" />

      {rect && currentStep !== 'confirm' && (
        <>
          <div
            className="pointer-events-none fixed z-70 rounded-md border-4 border-(--brand) shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]"
            style={{
              top: rect.top - 6,
              left: rect.left - 6,
              width: rect.width + 12,
              height: rect.height + 12,
            }}
          />
          <div
            className="pointer-events-none fixed z-71 max-w-xs rounded-md border-2 border-(--line) bg-(--bg-elevated) px-3 py-2 text-xs font-semibold text-(--ink)"
            style={{
              top: Math.max(12, rect.top - 56),
              left: Math.max(12, rect.left),
            }}
          >
            <span className="absolute -bottom-2 left-4 h-3 w-3 rotate-45 border-b-2 border-r-2 border-(--line) bg-(--bg-elevated)" />
            {getMessage(currentStep, labels)}
          </div>
        </>
      )}

      {currentStep === 'confirm' && (
        <div className="fixed bottom-6 right-6 z-72 w-[min(92vw,340px)] rounded-md border-2 border-(--line) bg-(--bg-elevated) p-4 text-(--ink)">
          <p className="text-sm font-semibold">
            {labels.confirmTitle}
          </p>
          <p className="mt-1 text-xs text-(--ink-soft)">
            {labels.confirmBody}
          </p>
          <button
            type="button"
            onClick={() => {
              window.localStorage.setItem(STORAGE_DONE, '1')
              window.localStorage.removeItem(STORAGE_STEP)
              setActive(false)
            }}
            className="mt-3 rounded-md border-2 border-(--line) bg-(--ink) px-3 py-1.5 text-xs font-bold uppercase tracking-[0.04em] text-(--bg-elevated) transition hover:bg-(--brand)"
          >
            {labels.ok}
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setActive(false)
          window.localStorage.removeItem(STORAGE_STEP)
        }}
        className="fixed right-4 top-4 z-72 rounded-md border-2 border-(--line) bg-(--bg-elevated) px-3 py-1.5 text-xs font-bold uppercase tracking-[0.04em] text-(--ink)"
      >
        {labels.close}
      </button>
    </>
  )
}
