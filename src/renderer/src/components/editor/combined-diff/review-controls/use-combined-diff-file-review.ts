import { useCallback, useMemo, useState } from 'react'
import type { DiffSection } from '../../diff/sections/diff-section-types'

type ReviewSnapshot = NonNullable<DiffSection['diffResult']>

export function reviewSnapshot(section: DiffSection): ReviewSnapshot | null {
  if (section.loading || section.error || section.dirty || section.saveConflict) {
    return null
  }
  return section.diffResult
}

export function useCombinedDiffFileReview(sections: DiffSection[]): {
  reviewedCount: number
  isReviewed: (section: DiffSection) => boolean
  toggleReviewed: (section: DiffSection) => void
} {
  const [reviewed, setReviewed] = useState<ReadonlyMap<string, ReviewSnapshot>>(() => new Map())
  const isReviewed = useCallback(
    (section: DiffSection) => reviewed.get(section.key) === reviewSnapshot(section),
    [reviewed]
  )
  const reviewedCount = useMemo(
    () =>
      reviewed.size === 0
        ? 0
        : sections.reduce((count, section) => count + Number(isReviewed(section)), 0),
    [isReviewed, reviewed.size, sections]
  )
  const toggleReviewed = useCallback((section: DiffSection) => {
    const snapshot = reviewSnapshot(section)
    if (!snapshot) {
      return
    }
    setReviewed((current) => {
      const next = new Map(current)
      if (next.get(section.key) === snapshot) {
        next.delete(section.key)
      } else {
        // Review the loaded snapshot so later content changes clear the mark for the same path.
        next.set(section.key, snapshot)
      }
      return next
    })
  }, [])
  return { reviewedCount, isReviewed, toggleReviewed }
}
