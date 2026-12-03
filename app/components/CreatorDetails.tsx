import { GiEternalLove } from "react-icons/gi";

export default function CreatorDetails(){
    return <div className="rounded-xl p-5 mb-5 w-2/5 max-md:w-5/6 max-md:mx-auto bg-gray-100">
        <h3 className="font-semibold text-md">About Nelson</h3>

        <p className="mt-5 text-sm pb-10 border-b-1 border-b-gray-300">
            En Mundo Beto, exploramos el mundo como nunca lo has visto. Desde rincones escondidos hasta destinos icónicos, cada video te lleva a descubrir lugares, culturas y experiencias desde una perspectiva inesperada. Únete a la aventura y déjate sorprender por lo extraordinario en lo cotidiano. ¡El mundo te espera! 
        </p>

        <div className="mt-2">
            <h2 className="font-semibold text-xl my-3">Recent Supporters</h2>

            <div className="flex flex-col">
                <div className="flex items-start mb-1 pb-3">
                    <GiEternalLove className="text-lg mr-2 flex-shrink-0" />

                    <div>
                        <p className="text-sm">
                            <span className="font-semibold mr-1">Eni</span>

                            became a supporter
                        </p>

                        <p className="text-sm p-2 bg-slate-200 rounded-lg">
                            Bravo por la excelencia y variedad de reportajes que hacen descubrir tantas cosas que a menudo se ignora
                        </p>
                    </div>
                </div>

                <div className="flex items-start mb-1 pb-3">
                    <GiEternalLove className="text-lg mr-2 flex-shrink-0" />

                    <p className="text-sm">
                        <span className="font-semibold mr-1">Drake</span>

                        became a supporter
                    </p>
                </div>

                <div className="flex items-start mb-1 pb-3">
                    <GiEternalLove className="text-lg mr-2 flex-shrink-0" />

                    <p className="text-sm">
                        <span className="font-semibold mr-1">Minaj</span>

                        became a supporter
                    </p>
                </div>

                <div className="flex items-start mb-1 pb-3">
                    <GiEternalLove className="text-lg mr-2 flex-shrink-0" />

                    <div>
                        <p className="text-sm">
                            <span className="font-semibold mr-1">Jennifer</span>

                            became a supporter
                        </p>

                        <p className="text-sm p-2 bg-slate-200 rounded-lg">
                            Feliz Navidad!! Señor Beto !
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
}