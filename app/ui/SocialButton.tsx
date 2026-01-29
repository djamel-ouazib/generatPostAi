'use client'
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
import { useState } from 'react'

type ButtonProps = {
    label: string
    plateform: string
    setPlatform: React.Dispatch<React.SetStateAction<string>>
    isActived: boolean
    setIsActived: React.Dispatch<React.SetStateAction<boolean>>
}
export default function Button({
    label,
    plateform,
    setPlatform,
    isActived,
    setIsActived,
}: ButtonProps) {
    return (
        <button
            onClick={() => {
                setPlatform(label)
                setIsActived(true)
            }}
            style={style}
            className={`border text-sm border-zinc-300 w-33.5 py-1  flex items-center gap-2 justify-center rounded-[5px] cursor-pointer text-[#171717] active:border-[#A8A8A8] ${isActived ? 'bg-[#E6E6E6]' : null} active:scale-97 transition-transform`}
        >
            {' '}
            {label}
            {label === 'Instagram' ? (
                <Instagram color="#171717" size={16} />
            ) : null}
            {label === 'Linkedin' ? (
                <Linkedin color="#171717" size={16} />
            ) : null}
            {label === 'Twitter' ? <Twitter color="#171717" size={16} /> : null}
            {label === 'Facebook' ? (
                <Facebook color="#171717" size={16} />
            ) : null}
        </button>
    )
}
const style = {
    color: 'var(--ds-blue-400)',
}
