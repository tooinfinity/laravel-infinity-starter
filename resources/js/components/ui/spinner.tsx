import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useTranslations } from "@tooinfinity/lingua-react"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const { __ } = useTranslations()

  return (
    <Loader2Icon
      role="status"
      aria-label={__('messages.ui.loading')}
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
