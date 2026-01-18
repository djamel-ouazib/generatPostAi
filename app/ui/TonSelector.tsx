import { Briefcase, Smile, Sparkles, BookOpen } from 'lucide-react'

type ButtonProps = {
    label: string
}
export default function TonSelector({ label }: ButtonProps) {
    return (
        <button
            className="border border-zinc-300 w-33.5 py-1 flex items-center gap-2 justify-center rounded-[5px] cursor-pointer text-zinc-600 focus:border-red-600"
            type="submit"
        >
            {' '}
            {label}
            {label === 'pro' ? <Briefcase color="black" /> : null}
            {label === 'fun' ? <Smile color="green" /> : null}
            {label === 'Inspirant' ? <Sparkles color="yellow" /> : null}
            {label === 'educatif' ? <BookOpen color="#1877F2" /> : null}
        </button>
    )
}
