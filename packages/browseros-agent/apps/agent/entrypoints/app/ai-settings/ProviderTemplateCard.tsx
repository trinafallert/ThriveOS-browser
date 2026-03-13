import type { FC } from 'react'
import { Badge } from '@/components/ui/badge'
import { ProviderIcon } from '@/lib/llm-providers/providerIcons'
import type { ProviderTemplate } from '@/lib/llm-providers/providerTemplates'
import { cn } from '@/lib/utils'

interface ProviderTemplateCardProps {
  template: ProviderTemplate
  highlighted?: boolean
  onUseTemplate: (template: ProviderTemplate) => void
}

export const ProviderTemplateCard: FC<ProviderTemplateCardProps> = ({
  template,
  highlighted = false,
  onUseTemplate,
}) => {
  return (
    <button
      type="button"
      onClick={() => onUseTemplate(template)}
      className={cn(
        'group flex w-full items-center gap-3 rounded-lg border bg-background p-4 text-left transition-all hover:border-[var(--accent-teal)] hover:shadow-md',
        highlighted
          ? 'border-sky-300/80 bg-sky-50/30 shadow-sm ring-1 ring-sky-300/45 dark:bg-sky-500/5'
          : 'border-border',
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <ProviderIcon
          type={template.id}
          size={28}
          className="shrink-0 text-accent-teal/70 transition-colors group-hover:text-accent-teal"
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-foreground">{template.name}</span>
            {highlighted && (
              <span className="rounded-full border border-sky-300/60 bg-sky-100/70 px-2 py-0.5 font-semibold text-[10px] text-sky-700 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-300">
                Recommended
              </span>
            )}
          </div>
        </div>
      </div>
      <Badge
        variant="outline"
        className={cn(
          'shrink-0 rounded-md px-3 py-1 transition-colors group-hover:border-[var(--accent-teal)] group-hover:text-[var(--accent-teal)]',
          highlighted &&
            'border-[var(--accent-teal)] bg-[var(--accent-teal)]/5 text-[var(--accent-teal)]',
        )}
      >
        USE
      </Badge>
    </button>
  )
}
