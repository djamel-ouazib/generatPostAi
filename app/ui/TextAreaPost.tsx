'use client'

import { useState } from 'react'

export default function TextAreaPost() {
    const [text, setText] = useState('')

    return (
        <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border rounded-[10px] border-zinc-500 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Écris ton sujet ici..."
            rows={6}
        />
    )
}
