import type { ReactElement } from 'react'
import { Circle, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useTranslate } from '@/i18n/use-translate'
import type { DiffSection } from '../../diff/sections/diff-section-types'
import { reviewSnapshot } from './use-combined-diff-file-review'

export function CombinedDiffFileReviewButton({
  section,
  reviewed,
  onToggle
}: {
  section: DiffSection
  reviewed: boolean
  onToggle: (section: DiffSection) => void
}): ReactElement {
  const t = useTranslate()
  const label = t('forklaneReview.fileReviewed', 'Reviewed: {{path}}', { path: section.path })
  const action = reviewed
    ? t('forklaneReview.markUnreviewed', 'Mark as unreviewed')
    : t('forklaneReview.markReviewed', 'Mark as reviewed')
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant={reviewed ? 'ghost' : 'ghost-muted'}
          size="icon-xs"
          disabled={!reviewSnapshot(section)}
          aria-label={label}
          aria-pressed={reviewed}
          onClick={(event) => {
            event.stopPropagation()
            onToggle(section)
          }}
        >
          {reviewed ? (
            <CircleCheck className="size-3.5" aria-hidden="true" />
          ) : (
            <Circle className="size-3.5" aria-hidden="true" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={4}>
        {action}
      </TooltipContent>
    </Tooltip>
  )
}
