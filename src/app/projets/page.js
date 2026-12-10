export default function projets() {
  return (
    <section className="flex-1 flex items-center justify-center overflow-hidden bg-black">
      <div className="text-white text-center text-lg sm:text-xl md:text-2xl leading-relaxed max-w-4xl px-8">
        <div className="flex flex-col gap-6 mb-8">
          <a 
            href="#bancs" 
            className="relative inline-block w-fit mx-auto cursor-pointer after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-white after:left-0 after:bottom-0 after:transition-all hover:after:w-full"
          >
            Créations de bancs in situ
          </a>
          <a 
            href="#landart" 
            className="relative inline-block w-fit mx-auto cursor-pointer after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-white after:left-0 after:bottom-0 after:transition-all hover:after:w-full"
          >
            Land art et jardins permaculturels
          </a>
          <a 
            href="#exposition" 
            className="relative inline-block w-fit mx-auto cursor-pointer after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-white after:left-0 after:bottom-0 after:transition-all hover:after:w-full"
          >
            Exposition d’œuvres
          </a>
        </div>

        <p className="mb-8">
Comme il s’agit de la première édition de la p’tite galerie, le champ des possibles est vaste. Cet appel de projets vise à mobiliser des esprits créatifs afin d’investir plusieurs axes essentiels au bon développement du projet aux points, soit la construction de bancs utilitaires, l’installation d’une serre et la réalisation de land art, de jardins permaculturels et d’œuvres d’art intégrées à l’espace extérieur d’exposition.        </p>     
      </div>
    </section>
  );
}
