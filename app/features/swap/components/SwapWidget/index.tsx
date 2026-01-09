"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, useWatch } from "react-hook-form"
import * as z from "zod"
import { ChevronDown, ArrowDown, X, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { DEFAULT_FROM_TOKEN, Token } from "./constants"
import { TokenModal } from "./token-modal"
import { TokenSelector } from "./token-selector"




const formSchema = z.object({
  fromToken: z.string().min(1, { message: "From token is required" }),
  fromChain: z.string().min(1, { message: "From chain is required" }),
  fromAmount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
    message: "Amount must be a valid number",
  }),
  toToken: z.string().min(1, { message: "To token is required" }),
  toChain: z.string().min(1, { message: "To chain is required" }),
  toAmount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
    message: "Amount must be a valid number",
  }),
})

type FormData = z.infer<typeof formSchema>

export const SwapWidget = () => {
  const [showFromTokenModal, setShowFromTokenModal] = useState(false)
  const [showToTokenModal, setShowToTokenModal] = useState(false)
  const [fromToken, setFromToken] = useState<Token | undefined>(DEFAULT_FROM_TOKEN)
  const [toToken, setToToken] = useState<Token | undefined>()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fromToken: DEFAULT_FROM_TOKEN.symbol,
      fromChain: DEFAULT_FROM_TOKEN.chain,
      fromAmount: "0",
      toToken: "",
      toChain: "",
      toAmount: "0",
    },
  })

  // Sanitize input to only allow numeric values and decimal point
  const handleNumericInput = (value: string): string => {
    // Remove any non-numeric characters except decimal point
    let sanitized = value.replace(/[^\d.]/g, "")
    
    // Ensure only one decimal point
    const parts = sanitized.split(".")
    if (parts.length > 2) {
      sanitized = parts[0] + "." + parts.slice(1).join("")
    }
    
    // Prevent multiple leading zeros (but allow "0.")
    if (sanitized.startsWith("00") && !sanitized.startsWith("0.")) {
      sanitized = "0" + sanitized.slice(2)
    }
    
    return sanitized
  }

  // Calculate fiat value (mock - replace with real price data)
  const calculateFiatValue = (amount: string, token?: Token) => {
    const numAmount = Number(amount) || 0
    if (!token || numAmount === 0) return "$0"
    // Mock price: ETH = $3082.57, USDC = $1, etc.
    const mockPrice = token.symbol === "ETH" ? 3082.57 : 1
    return `$${(numAmount * mockPrice).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const handleSwap = () => {
    const fromTokenValue = form.getValues("fromToken")
    const toTokenValue = form.getValues("toToken")
    const fromAmount = form.getValues("fromAmount")
    const toAmount = form.getValues("toAmount")

    form.setValue("fromToken", toTokenValue)
    form.setValue("toToken", fromTokenValue)
    form.setValue("fromAmount", toAmount)
    form.setValue("toAmount", fromAmount)

    const tempToken = fromToken
    setFromToken(toToken)
    setToToken(tempToken)
  }

  const handleSelectFromToken = (token: Token) => {
    setFromToken(token)
    form.setValue("fromToken", token.symbol)
    form.setValue("fromChain", token.chain)
  }

  const handleSelectToToken = (token: Token) => {
    setToToken(token)
    form.setValue("toToken", token.symbol)
    form.setValue("toChain", token.chain)
  }

  const onSubmit = (data: FormData) => {
    console.log(data)
  }

  const fromAmount = useWatch({ control: form.control, name: "fromAmount" })
  const toAmount = useWatch({ control: form.control, name: "toAmount" })
  const fromChain = useWatch({ control: form.control, name: "fromChain" })
  const toChain = useWatch({ control: form.control, name: "toChain" })

  return (
    <>
      <Card className="w-full sm:max-w-md bg-card/50 backdrop-blur-sm">
        <CardContent className="py-2 px-6 space-y-4">
          <form id="form-swap-widget" onSubmit={form.handleSubmit(onSubmit)}>
            {/* Sell Section */}
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Sell</div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-1">
                  <Controller
                    name="fromAmount"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <>
                        <input
                          {...field}
                          type="text"
                          inputMode="decimal"
                          className="w-full bg-transparent text-4xl font-semibold outline-none placeholder:text-muted-foreground/50"
                          placeholder="0"
                          aria-invalid={fieldState.invalid}
                          onChange={(e) => {
                            const sanitized = handleNumericInput(e.target.value)
                            field.onChange(sanitized)
                          }}
                          onKeyDown={(e) => {
                            // Prevent non-numeric keys except: numbers, decimal point, backspace, delete, arrow keys, tab
                            if (
                              !/[0-9.]/.test(e.key) &&
                              !["Backspace", "Delete", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab", "Home", "End"].includes(e.key) &&
                              !(e.ctrlKey || e.metaKey) && // Allow Ctrl/Cmd + A, C, V, etc.
                              !e.shiftKey
                            ) {
                              e.preventDefault()
                            }
                          }}
                          onPaste={(e) => {
                            e.preventDefault()
                            const pastedText = e.clipboardData.getData("text")
                            const sanitized = handleNumericInput(pastedText)
                            field.onChange(sanitized)
                          }}
                        />
                        <div className="text-sm text-muted-foreground">
                          {calculateFiatValue(fromAmount, fromToken)}
                        </div>
                        {fieldState.error && (
                          <div className="text-xs text-destructive">{fieldState.error.message}</div>
                        )}
                      </>
                    )}
                  />
                </div>
                <TokenSelector
                  selectedToken={fromToken}
                  onSelect={() => setShowFromTokenModal(true)}
                  label="Select token"
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <Separator className="absolute top-1/2 -translate-y-8 z-0" />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleSwap}
                className="size-10 rounded-full bg-background border border-input hover:bg-accent z-10 cursor-pointer"
              >
                <ArrowDown className="size-5" />
              </Button>
            </div>

            {/* Buy Section */}
            <div className="space-y-2 mb-4">
              <div className="text-sm text-muted-foreground">Buy</div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-1">
                  <Controller
                    name="toAmount"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <>
                        <input
                          {...field}
                          type="text"
                          inputMode="decimal"
                          className="w-full bg-transparent text-4xl font-semibold outline-none placeholder:text-muted-foreground/50"
                          placeholder="0"
                          aria-invalid={fieldState.invalid}
                          onChange={(e) => {
                            const sanitized = handleNumericInput(e.target.value)
                            field.onChange(sanitized)
                          }}
                          onKeyDown={(e) => {
                            // Prevent non-numeric keys except: numbers, decimal point, backspace, delete, arrow keys, tab
                            if (
                              !/[0-9.]/.test(e.key) &&
                              !["Backspace", "Delete", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab", "Home", "End"].includes(e.key) &&
                              !(e.ctrlKey || e.metaKey) && // Allow Ctrl/Cmd + A, C, V, etc.
                              !e.shiftKey
                            ) {
                              e.preventDefault()
                            }
                          }}
                          onPaste={(e) => {
                            e.preventDefault()
                            const pastedText = e.clipboardData.getData("text")
                            const sanitized = handleNumericInput(pastedText)
                            field.onChange(sanitized)
                          }}
                        />
                        <div className="text-sm text-muted-foreground">
                          {calculateFiatValue(toAmount, toToken)}
                        </div>
                        {fieldState.error && (
                          <div className="text-xs text-destructive">{fieldState.error.message}</div>
                        )}
                      </>
                    )}
                  />
                </div>
                <TokenSelector
                  selectedToken={toToken}
                  onSelect={() => setShowToTokenModal(true)}
                  label="Select token"
                />
              </div>
            </div>

            {/* CTA Button */}
            <Button
              type="submit"
              form="form-swap-widget"
              className="w-full h-12 rounded-xl bg-lime-500/15 hover:bg-lime-500 border border-lime-500/40 text-lime-500 hover:text-white font-semibold text-base cursor-pointer transition-all duration-300"
            >
              Swap!
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Token Selection Modals */}
      <TokenModal
        isOpen={showFromTokenModal}
        onClose={() => setShowFromTokenModal(false)}
        onSelectToken={handleSelectFromToken}
        selectedChain={fromChain}
        onSelectChain={(chain) => form.setValue("fromChain", chain)}
      />
      <TokenModal
        isOpen={showToTokenModal}
        onClose={() => setShowToTokenModal(false)}
        onSelectToken={handleSelectToToken}
        selectedChain={toChain}
        onSelectChain={(chain) => form.setValue("toChain", chain)}
      />
    </>
  )
}
