import { AlignLeft, AlignCenter, AlignJustify } from 'lucide-react'

type ButtonProps = {
    label: string
    length: string
    setLength: React.Dispatch<React.SetStateAction<string>>
}
export default function TextLengthSelector({
    label,
    length,
    setLength,
}: ButtonProps) {
    return (
        <button
            className="border border-zinc-300 text-sm w-33.5 py-1 hover:bg-[#F2F2F2] flex items-center gap-2 justify-center rounded-[5px] cursor-pointer text-[#171717] focus:border-red-600"
            onClick={() => {
                setLength(label)
            }}
        >
            {' '}
            {label}
            {label === 'court' ? <AlignLeft color="#171717" size={16} /> : null}
            {label === 'moyen' ? (
                <AlignCenter color="#171717" size={16} />
            ) : null}
            {label === 'long' ? (
                <AlignJustify color="#171717" size={16} />
            ) : null}
        </button>
    )
}
