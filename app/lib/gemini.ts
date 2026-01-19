'use server'

export async function generateWithGemini(prompt: string) {
    try {
        const res = await fetch(
            `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: prompt }],
                        },
                    ],
                }),
            }
        )

        const data = await res.json()

        if (!res.ok) {
            console.error('Gemini API error:', data)
            throw new Error(data?.error?.message || 'Gemini API error')
        }

        return (
            data?.candidates?.[0]?.content?.parts?.[0]?.text ??
            'Aucune réponse générée par l’IA.'
        )
    } catch (error) {
        console.error('GEMINI ERROR:', error)
        throw error
    }
}
