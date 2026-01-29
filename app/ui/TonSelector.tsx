import { Briefcase, Smile, Sparkles, BookOpen } from 'lucide-react'

type ButtonProps = {
    label: string
    tone: string
    setTone: React.Dispatch<React.SetStateAction<string>>
}
export default function TonSelector({ label, tone, setTone }: ButtonProps) {
    return (
        <button
            onClick={() => {
                setTone(label)
            }}
            className="border text-sm hover:bg-[#F2F2F2] border-zinc-300 w-33.5 py-1 flex items-center gap-2 justify-center rounded-[5px] cursor-pointer text-[#171717] focus:border-red-600"
        >
            {' '}
            {label}
            {label === 'pro' ? <Briefcase color="#171717" size={16} /> : null}
            {label === 'fun' ? <Smile color="#171717" size={16} /> : null}
            {label === 'Inspirant' ? (
                <Sparkles color="#171717" size={16} />
            ) : null}
            {label === 'educatif' ? (
                <BookOpen color="#171717" size={16} />
            ) : null}
        </button>
    )
}
