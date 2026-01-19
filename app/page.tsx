'use client'
import { Copy, Pointer } from 'lucide-react'
import TextAreaPost from './ui/TextAreaPost'
import SocialButton from './ui/SocialButton'
import TonSelector from './ui/TonSelector'
import TextLengthSelector from './ui/TextLengthSelector'
import { useState, useTransition } from 'react'
import { generatePost } from './actions/generatePost'

export default function Home() {
    const [topic, setTopic] = useState('')
    const [platform, setPlatform] = useState('linkedin')
    const [tone, setTone] = useState('pro')
    const [length, setLength] = useState('court')
    const [result, setResult] = useState('')
    const [isPending, startTransition] = useTransition()

    const handleGenerate = () => {
        startTransition(async () => {
            const post = await generatePost({
                topic,
                platform,
                tone,
                length,
            })
            setResult(post)
        })
    }
    console.log('topic,plateform ,tone,length,:', topic, platform, tone, length)
    return (
        <main className="h-screen w-3xl  m-auto flex flex-col py-2 px-1">
            <h1 className="text-4xl text-center py-2 mb-3 text-gray-700">
                AI Social Post Generator
            </h1>
            <p className="text-zinc-500 text leading-5 tracking-wide">
                Générer automatiquement des posts pour réseaux sociaux
                (LinkedIn, X, Instagram – texte) à l’aide d’une IA gratuite,
                avec une stack moderne.
            </p>
            <section className="mt-16 flex flex-col gap-3.5 py-3">
                <div className="flex items-center">
                    <h2 className="text-zinc-700">Plateforme</h2>
                    <div className="flex gap-2 w-full justify-center">
                        <SocialButton
                            label={'Instagram'}
                            plateform={platform}
                            setPlatform={setPlatform}
                        />
                        <SocialButton
                            label={'Twitter'}
                            plateform={platform}
                            setPlatform={setPlatform}
                        />
                        <SocialButton
                            label={'Linkedin'}
                            plateform={platform}
                            setPlatform={setPlatform}
                        />
                        <SocialButton
                            label={'Facebook'}
                            plateform={platform}
                            setPlatform={setPlatform}
                        />
                    </div>
                </div>
                <div className="flex items-center">
                    <h2 className="text-zinc-700">Ton</h2>
                    <div className="flex gap-2 w-full justify-center">
                        <TonSelector
                            label={'pro'}
                            tone={tone}
                            setTone={setTone}
                        />
                        <TonSelector
                            label={'fun'}
                            tone={tone}
                            setTone={setTone}
                        />
                        <TonSelector
                            label={'Inspirant'}
                            tone={tone}
                            setTone={setTone}
                        />
                        <TonSelector
                            label={'educatif'}
                            tone={tone}
                            setTone={setTone}
                        />
                    </div>
                </div>
                <div className="flex items-center">
                    <h2>taille </h2>
                    <div className="flex gap-2 w-full justify-center">
                        <TextLengthSelector
                            label={'court'}
                            length={length}
                            setLength={setLength}
                        />
                        <TextLengthSelector
                            label={'moyen'}
                            length={length}
                            setLength={setLength}
                        />
                        <TextLengthSelector
                            label={'long'}
                            length={length}
                            setLength={setLength}
                        />
                    </div>
                </div>
                <div>
                    <TextAreaPost topic={topic} setTopic={setTopic} />
                </div>
                <div>
                    <button
                        className="bg-blue-500 text-white py-0.5  px-4 rounded-[5px] shadow-lg text-sm cursor-pointer"
                        onClick={handleGenerate}
                    >
                        {isPending ? 'Géneration...' : 'générer le post'}
                    </button>
                </div>
                {result && (
                    <div className="border border-zinc-100 shadow-xl px-5 py-1 rounded-xl">
                        <div className="flex gap-1.5 items-center justify-end mb-3">
                            <p className="text-zinc-600">copier le post</p>
                            <Copy
                                size={14}
                                color="gray"
                                className="cursor-pointer"
                            />
                        </div>
                        <p className="py-3"> {result}</p>
                    </div>
                )}
            </section>
        </main>
    )
}
