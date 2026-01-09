import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { X, Search, ChevronDown } from "lucide-react"
import { useState } from "react"
import { MOCK_TOKENS, Token } from "./constants"

export const TokenModal = ({
  isOpen,
  onClose,
  onSelectToken,
  selectedChain,
  onSelectChain,
}: {
  isOpen: boolean
  onClose: () => void
  onSelectToken: (token: Token) => void
  selectedChain?: string
  onSelectChain?: (chain: string) => void
}) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [showNetworkDropdown, setShowNetworkDropdown] = useState(false)

  if (!isOpen) return null

  const filteredTokens = MOCK_TOKENS.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative z-50 w-full max-w-md mx-4 bg-card border rounded-2xl shadow-xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Select a token</h2>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            className="size-8"
          >
            <X className="size-4" />
          </Button>
        </div>

        {/* Search and Network Selector */}
        <div className="p-4 space-y-3 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search tokens"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <div className="relative">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowNetworkDropdown(!showNetworkDropdown)}
              className="w-full justify-between"
            >
              <span>{selectedChain || "All networks"}</span>
              <ChevronDown className={cn("size-4 transition-transform", showNetworkDropdown && "rotate-180")} />
            </Button>
            
            {showNetworkDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border rounded-lg shadow-lg max-h-60 overflow-y-auto z-10">
                {["All networks", "Ethereum", "Base", "Arbitrum", "Polygon", "Solana"].map((chain) => (
                  <button
                    key={chain}
                    type="button"
                    onClick={() => {
                      onSelectChain?.(chain)
                      setShowNetworkDropdown(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-accent flex items-center justify-between"
                  >
                    <span>{chain}</span>
                    {selectedChain === chain && (
                      <div className="size-2 rounded-full bg-lime-500" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Popular Tokens */}
        <div className="p-4 border-b">
          <div className="flex gap-2">
            {MOCK_TOKENS.slice(0, 5).map((token) => (
              <button
                key={token.symbol}
                type="button"
                onClick={() => onSelectToken(token)}
                className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold">
                  {token.symbol.charAt(0)}
                </div>
                <span className="text-xs">{token.symbol}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Token List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
            <span>Tokens by 24H volume</span>
          </div>
          <div className="space-y-1">
            {filteredTokens.map((token) => (
              <button
                key={`${token.symbol}-${token.chain}`}
                type="button"
                onClick={() => {
                  onSelectToken(token)
                  onClose()
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold">
                  {token.symbol.charAt(0)}
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">{token.name}</div>
                  <div className="text-sm text-muted-foreground">{token.symbol}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
