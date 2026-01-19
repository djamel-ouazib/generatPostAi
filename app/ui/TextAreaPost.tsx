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
            className="w-full border rounded-[10px] border-zinc-500 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Écris ton sujet ici..."
            rows={3}
        />
    )
}
