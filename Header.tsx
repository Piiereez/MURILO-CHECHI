import { Button } from "./ui/button";

// Ícone do WhatsApp customizado
const WhatsAppIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516z"/>
  </svg>
);

export function Header({ onHomeClick, onArticlesClick, onLogoClick, onNavigateToSection }: { 
  onHomeClick?: () => void, 
  onArticlesClick?: () => void, 
  onLogoClick?: () => void,
  onNavigateToSection?: (sectionId: string) => void 
}) {
  return (
    <header className="bg-[#2a2a2a] text-white py-4">
      <div className="container mx-auto px-2 xs:px-3 md:px-4 flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src="https://i.postimg.cc/2SR065vq/Murilo-CHECHI-branco.png" 
            alt="MURILO CHECHI"
            className="h-6 xs:h-7 md:h-12 w-auto cursor-pointer"
            loading="eager"
            onClick={onLogoClick}
          />
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <span 
            onClick={onHomeClick} 
            className="text-white font-bold hover:scale-110 transition-transform duration-200 cursor-pointer text-[13px]"
          >
            INÍCIO
          </span>
          <span onClick={() => onNavigateToSection?.('servicos')} className="text-white font-bold hover:scale-105 transition-transform cursor-pointer text-[13px]">SERVIÇOS</span>
          <span onClick={onArticlesClick} className="text-white font-bold hover:scale-105 transition-transform cursor-pointer text-[13px]">ARTIGOS</span>
          <span onClick={() => onNavigateToSection?.('sobre')} className="text-white font-bold hover:scale-105 transition-transform cursor-pointer text-[13px]">SOBRE</span>
          <span onClick={() => onNavigateToSection?.('contatos')} className="text-white font-bold hover:scale-105 transition-transform cursor-pointer text-[13px]">CONTATO</span>
        </nav>

        <a 
          href="https://wa.me/555491396089?text=Ol%C3%A1%20Murilo%2C%20gostaria%20de%20agendar%20uma%20consulta%21" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <Button className="bg-white hover:bg-white text-[#2a2a2a] hover:text-[#2a2a2a] px-2 xs:px-3 md:px-6 py-1 xs:py-1.5 md:py-3 rounded-md flex items-center gap-1 xs:gap-1.5 md:gap-2 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer border border-gray-200 shadow-sm text-xs xs:text-xs md:text-[13px]">
            <WhatsAppIcon size={12} className="xs:w-4 xs:h-4 md:w-5 md:h-5" />
            AGENDAR UMA CONSULTA
          </Button>
        </a>
      </div>
    </header>
  );
}