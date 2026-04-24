"use client"

import { useState } from "react"
import { MoreHorizontal, Send, Paperclip, Mic } from "lucide-react"

export function ChatPreview() {
  const [inputValue, setInputValue] = useState("")

  return (
    <div className="bg-shadow-blue">
      <img src="./assets/Hero-image.png" alt="Hero-image" className="" />
    </div>
  )
}
