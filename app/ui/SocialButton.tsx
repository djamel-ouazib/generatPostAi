import {
    type LucideIcon,
    Linkedin,
    Twitter,
    Instagram,
    Facebook,
    Briefcase,
    Smile,
    Sparkles,
    BookOpen,
} from 'lucide-react'

type ButtonProps = {
    label: string
    plateform: string
    setPlatform: React.Dispatch<React.SetStateAction<string>>
}
export default function Button({ label, plateform, setPlatform }: ButtonProps) {
    return (
        <button
            onClick={() => {
                setPlatform(label)
            }}
            className="border border-zinc-300 w-33.5 py-1 flex items-center gap-2 justify-center rounded-[5px] cursor-pointer text-zinc-600 focus:border-red-600"
        >
            {' '}
            {label}
            {label === 'Instagram' ? <Instagram color="#E1306C" /> : null}
            {label === 'Linkedin' ? <Linkedin color="#0A66C2" /> : null}
            {label === 'Twitter' ? <Twitter color="#1DA1F2" /> : null}
            {label === 'Facebook' ? <Facebook color="#1877F2" /> : null}
        </button>
    )
}
