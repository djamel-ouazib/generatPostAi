'use client'

import React, { useState } from 'react'
type Props = {
    topic: string
    setTopic: React.Dispatch<React.SetStateAction<string>>
}
export default function TextAreaPost({ topic, setTopic }: Props) {
    return (
        <textarea
            onChange={(e) => setTopic(e.target.value)}
            className="w-full border bg-[#F9FAFB] rounded-[10px] border-[#EAEAEA] p-3 focus:outline-none focus:ring-1 focus:ring-[#A8A8A8]"
            placeholder="Écris ton sujet ici..."
            rows={3}
        />
    )
}
