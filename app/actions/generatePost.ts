'use server'

import { generateWithGemini } from '../lib/gemini'

type GeneratePostInput = {
    topic: string
    platform: string
    tone: string
    length: string
}

export async function generatePost(data: GeneratePostInput) {
    try {
        const prompt = `
Tu es un expert en social media marketing.
Génère un post pour ${data.platform}.
Sujet : ${data.topic}
Ton : ${data.tone}
Longueur : ${data.length}
Langue : français.
`

        const result = await generateWithGemini(prompt)
        return result
    } catch (error) {
        console.log(error)
    }
}
