import { AlignLeft, AlignCenter, AlignJustify } from 'lucide-react'

type ButtonProps = {
    label: string
}
export default function TextLengthSelector({ label }: ButtonProps) {
    return (
        <button
            className="border border-zinc-300 w-33.5 py-1 flex items-center gap-2 justify-center rounded-[5px] cursor-pointer text-zinc-600 focus:border-red-600"
            type="submit"
        >
            {' '}
            {label}
            {label === 'court' ? <AlignLeft color="black" /> : null}
            {label === 'moyen' ? <AlignCenter color="green" /> : null}
            {label === 'long' ? <AlignJustify color="yellow" /> : null}
        </button>
    )
}
