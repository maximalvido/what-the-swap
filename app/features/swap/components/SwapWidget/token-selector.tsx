import { Button } from "@/components/ui/button"
import { Token } from "./constants"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

export const TokenSelector = ({
  selectedToken,
  onSelect,
  label,
  className,
}: {
  selectedToken?: Token
  onSelect: () => void
  label: string
  className?: string
}) => {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onSelect}
      className={cn(
        "h-auto gap-2 px-3 py-2 border-input/50 bg-background/50 hover:bg-background",
        className
      )}
    >
      {selectedToken ? (
        <>
          <div className="relative">
            <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold">
              {selectedToken.symbol.charAt(0)}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-blue-500 border-2 border-background flex items-center justify-center">
              <div className="size-1.5 rounded-full bg-white" />
            </div>
          </div>
          <span className="font-medium">{selectedToken.symbol}</span>
          <ChevronDown className="size-4 opacity-50" />
        </>
      ) : (
        <>
          <span className="text-lime-500 font-medium">{label}</span>
          <ChevronDown className="size-4" />
        </>
      )}
    </Button>
  )
}
