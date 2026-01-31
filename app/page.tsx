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
    const [result, setResult] = useState<string>('')
    const [isPending, startTransition] = useTransition()
    const [copied, setCopied] = useState<boolean>(false)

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
    const handleCopy = async () => {
        await navigator.clipboard.writeText(result)

        startTransition(() => {
            setCopied(true)
        })

        setTimeout(() => {
            startTransition(() => {
                setCopied(false)
            })
        }, 3000)
    }

    const [isActived, setIsActived] = useState<boolean>(false)
    console.log('topic,plateform ,tone,length,:', topic, platform, tone, length)
    return (
        <main className="h-screen w-3xl bg-[#FFFFFF] m-auto flex flex-col py-2 px-1">
            <h1 className="text-4xl text-center py-2 mb-3 text-[#171717] mt-2">
                AI Social Post Generator
            </h1>
            <p className="text-[#666666]  text leading-5 tracking-wide mt-6 text-heading-32">
                Générer automatiquement des posts pour réseaux sociaux
                (LinkedIn, X, Instagram – texte) à l’aide d’une IA gratuite,
                avec une stack moderne.
            </p>
            <section className="mt-16 flex flex-col gap-3.5 py-3">
                {platform}
                {'  '}
                {tone} {length}
                <div className="flex items-center">
                    <h2 className="text-zinc-700">Plateforme</h2>
                    <div className="flex gap-2 w-full justify-center">
                        <SocialButton
                            label={'Instagram'}
                            plateform={platform}
                            setPlatform={setPlatform}
                            isActived={isActived}
                            setIsActived={setIsActived}
                        />
                        <SocialButton
                            label={'Twitter'}
                            plateform={platform}
                            setPlatform={setPlatform}
                            isActived={isActived}
                            setIsActived={setIsActived}
                        />
                        <SocialButton
                            label={'Linkedin'}
                            plateform={platform}
                            setPlatform={setPlatform}
                            isActived={isActived}
                            setIsActived={setIsActived}
                        />
                        <SocialButton
                            label={'Facebook'}
                            plateform={platform}
                            setPlatform={setPlatform}
                            isActived={isActived}
                            setIsActived={setIsActived}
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
                        className="bg-[#171717]  text-white py-2  px-6 rounded-[5px] shadow-lg text-sm cursor-pointer hover:bg-[#000000E8] font-bold"
                        onClick={handleGenerate}
                    >
                        {isPending ? 'Géneration...' : 'générer le post'}
                    </button>
                </div>
                {result && (
                    <div className="border border-zinc-100 shadow-xl px-5 py-1 rounded-xl">
                        <button
                            onClick={handleCopy}
                            className="relative px-2 left-[80%] flex gap-1.5 cursor-pointer items-center justify-end mb-3"
                        >
                            <p className="text-zinc-600">
                                {copied ? 'post copié' : 'copier le post'}
                            </p>
                            <span className="p-4 ">
                                <Copy size={14} color="#171717" />
                            </span>
                        </button>
                        <p className="py-3 text-[#666666]"> {result}</p>
                    </div>
                )}
            </section>
        </main>
    )
}
