import TextAreaPost from './ui/TextAreaPost'
import SocialButton from './ui/SocialButton'
import TonSelector from './ui/TonSelector'
import TextLengthSelector from './ui/TextLengthSelector'

export default function Home() {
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
            <section className="mt-16 flex flex-col gap-3.5">
                <div className="flex items-center">
                    <h2 className="text-zinc-700">Plateforme</h2>
                    <div className="flex gap-2 w-full justify-center">
                        <SocialButton label={'Instagram'} />
                        <SocialButton label={'Twitter'} />
                        <SocialButton label={'Linkedin'} />
                        <SocialButton label={'Facebook'} />
                    </div>
                </div>
                <div className="flex items-center">
                    <h2 className="text-zinc-700">Ton</h2>
                    <div className="flex gap-2 w-full justify-center">
                        <TonSelector label={'pro'} />
                        <TonSelector label={'fun'} />
                        <TonSelector label={'Inspirant'} />
                        <TonSelector label={'educatif'} />
                    </div>
                </div>
                <div className="flex items-center">
                    <h2>taille </h2>
                    <div className="flex gap-2 w-full justify-center">
                        <TextLengthSelector label={'court'} />
                        <TextLengthSelector label={'moyen'} />
                        <TextLengthSelector label={'long'} />
                    </div>
                </div>
                <div>
                    <TextAreaPost />
                </div>
                <div>
                    <button className="bg-blue-500 text-white py-0.5  px-4 rounded-[5px] shadow-lg text-sm cursor-pointer">
                        generat post
                    </button>
                </div>
            </section>
        </main>
    )
}
