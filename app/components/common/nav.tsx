"use client"

import { ModeToggle } from "./mode-toggle"

export const Nav = () => {
  return (
    <nav className="flex items-center justify-end p-4">
      <ModeToggle />
    </nav>
  )
}