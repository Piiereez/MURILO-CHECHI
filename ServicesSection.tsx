import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { 
  User, 
  Calculator, 
  FileCheck, 
  Scale, 
  DollarSign, 
  Building,
  Shield,
  Baby
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "QUERO ME APOSENTAR",
    description: "Orientação completa para solicitar sua aposentadoria com segurança e agilidade.",
    icon: User
  },
  {
    id: 2,
    title: "CALCULAR MINHA APOSENTADORIA",
    description: "Quer saber como é calculada a sua aposentadoria? Fale com o advogado agora.",
    icon: Calculator
  },
  {
    id: 3,
    title: "REVISAR MINHA APOSENTADORIA",
    description: "Verifique se sua aposentadoria está sendo paga corretamente e solicite revisão.",
    icon: FileCheck
  },
  {
    id: 4,
    title: "ENTRAR COM CAUSA TRABALHISTAS",
    description: "Defenda seus direitos trabalhistas com nossa equipe especializada.",
    icon: Scale
  },
  {
    id: 5,
    title: "CALCULAR RESCISÃO DE VERBAS TRABALHISTAS",
    description: "Calcule os valores corretos da sua rescisão trabalhista.",
    icon: DollarSign
  },
  {
    id: 6,
    title: "CONSULTORIA PARA MINHA EMPRESA",
    description: "Consultoria jurídica especializada para empresas em direito trabalhista.",
    icon: Building
  },
  {
    id: 7,
    title: "AUXÍLIO-DOENÇA E BENEFÍCIOS",
    description: "Orientação para solicitar auxílio-doença, BPC e outros benefícios previdenciários.",
    icon: Shield
  },
  {
    id: 8,
    title: "LICENÇA MATERNIDADE E PATERNIDADE",
    description: "Garantia dos seus direitos relacionados à licença maternidade e paternidade.",
    icon: Baby
  }
];

const whatsappUrl = "https://wa.me/555491396089?text=Ol%C3%A1%20Murilo%2C%20gostaria%20de%20agendar%20uma%20consulta%21";

export function ServicesSection() {
  return (
    <section id="servicos" className="py-6 bg-[#2a2a2a] px-[0px] py-[20px]">
      <div className="container mx-auto px-2 xs:px-3 md:px-4">
        <div className="text-center mb-6">
          <h2 className="text-lg xs:text-xl md:text-3xl mb-3 font-bold text-white">
            SAIBA COMO PODEMOS TE AJUDAR
          </h2>
        </div>
        
        <div className="grid xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 md:gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id} 
                className="overflow-hidden flex flex-col h-full border border-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out transform-gpu"
              >
                <div className="bg-[#2a2a2a] p-2 xs:p-3 md:p-4 flex justify-center items-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <IconComponent size={20} className="text-[#2a2a2a]" />
                  </div>
                </div>
                <CardContent className="p-2 xs:p-3 flex-grow text-center">
                  <h3 className="text-xs xs:text-sm mb-1 xs:mb-1.5 font-semibold font-bold text-[rgba(42,42,42,1)]">
                    {service.title}
                  </h3>
                  <p className="text-[rgba(42,42,42,1)] text-[10px] xs:text-xs leading-snug">
                    {service.description}
                  </p>
                </CardContent>
                <CardFooter className="px-2 xs:px-3 pb-2 xs:pb-3 mt-auto">
                  <a 
                    href={whatsappUrl}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full bg-[#2a2a2a] hover:bg-[#2a2a2a] text-white hover:text-white py-1 xs:py-1.5 text-[10px] xs:text-xs cursor-pointer border border-gray-600" style={{ backgroundColor: '#2a2a2a' }}>
                      SOLICITAR ATENDIMENTO
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}