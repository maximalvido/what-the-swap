export interface Token {
  symbol: string
  name: string
  logo?: string
  chain: string
  address?: string
}

// Default token for Sell input
export const DEFAULT_FROM_TOKEN: Token = {
  symbol: "ETH",
  name: "Ethereum",
  chain: "Ethereum",
  address: "0x...",
}

// Mock tokens - replace with real data
export const MOCK_TOKENS: Token[] = [
  DEFAULT_FROM_TOKEN,
  { symbol: "ETH", name: "Ethereum", chain: "base", address: "0x..." },
  { symbol: "USDC", name: "USD Coin", chain: "base", address: "0x..." },
  { symbol: "USDT", name: "Tether", chain: "base", address: "0x..." },
  { symbol: "WBTC", name: "Wrapped Bitcoin", chain: "base", address: "0x..." },
  { symbol: "WETH", name: "Wrapped Ethereum", chain: "base", address: "0x..." },
]