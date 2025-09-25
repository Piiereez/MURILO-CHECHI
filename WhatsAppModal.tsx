import { useState } from 'react';
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import logoImage from 'figma:asset/ac87bc951892d6d2c3f7fd5e95f292f23626a29c.png';

// Ícone do WhatsApp customizado
const WhatsAppIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516z"/>
  </svg>
);

interface WhatsAppModalProps {
  children: React.ReactNode;
  buttonText?: string;
  className?: string;
}

export function WhatsAppModal({ children, buttonText = "AGENDAR UMA CONSULTA", className = "" }: WhatsAppModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleStartConversation = () => {
    // Abrir WhatsApp com mensagem pré-definida
    window.open(
      "https://wa.me/555491396089?text=Ol%C3%A1%20Murilo%2C%20gostaria%20de%20agendar%20uma%20consulta%21",
      "_blank",
      "noopener,noreferrer"
    );
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-gray-100 border-none p-0 rounded-2xl overflow-hidden">
        <div className="flex flex-col items-center text-center p-8 space-y-6">
          {/* Logo do escritório */}
          <div className="flex items-center justify-center">
            <img 
              src={logoImage} 
              alt="MURILO CHECHI ADVOGADOS"
              className="h-16 w-auto"
              loading="eager"
            />
          </div>

          {/* Nome do advogado */}
          <h2 className="text-2xl font-semibold text-[#2a2a2a]">
            Murilo Chechi
          </h2>

          {/* Botão para iniciar conversa */}
          <Button 
            onClick={handleStartConversation}
            className="bg-[#25D366] hover:bg-[#20BC5A] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            Iniciar conversa
          </Button>

          {/* Mensagem prévia */}
          <p className="text-gray-600 text-sm max-w-xs">
            Olá Murilo, gostaria de agendar uma consulta!
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Componente específico para botões do header
export function WhatsAppHeaderButton({ className = "" }: { className?: string }) {
  return (
    <WhatsAppModal>
      <Button className={`bg-white hover:bg-white text-[#2a2a2a] hover:text-[#2a2a2a] px-6 py-3 rounded-md flex items-center gap-2 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer ${className}`}>
        <WhatsAppIcon size={20} />
        AGENDAR UMA CONSULTA
      </Button>
    </WhatsAppModal>
  );
}

// Componente para botão flutuante
export function FloatingWhatsAppButton() {
  return (
    <WhatsAppModal>
      <div className="fixed bottom-6 right-6 z-50">
        <Button className="bg-[#25D366] hover:bg-[#20BC5A] text-white p-4 rounded-full shadow-lg floating-btn transition-all duration-300 hover:scale-110 cursor-pointer">
          <WhatsAppIcon size={32} />
        </Button>
      </div>
    </WhatsAppModal>
  );
}

// Componente para botões de seção
export function WhatsAppSectionButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <WhatsAppModal>
      <div className={className}>
        {children}
      </div>
    </WhatsAppModal>
  );
}