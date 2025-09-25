import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { 
  UserX, 
  Lock, 
  Clock, 
  TrendingUp, 
  CheckSquare, 
  FileText, 
  Heart, 
  Settings 
} from "lucide-react";

interface ArticlesSectionProps {
  onReadArticle: (articleId: number) => void;
  onViewAllArticles: () => void;
}

const articles = [
  {
    id: 1,
    title: "APOSENTADORIA POR INVALIDEZ",
    description: "Entenda como funciona a aposentadoria por invalidez e quais são os requisitos necessários.",
    icon: UserX
  },
  {
    id: 2,
    title: "REVISÃO TRABALHISTA",
    description: "Saiba como proceder quando o empregador não cumpre com suas obrigações trabalhistas.",
    icon: Lock
  },
  {
    id: 3,
    title: "INDENIZAÇÃO TRABALHISTA",
    description: "Entenda como buscar indenização quando seus direitos trabalhistas não são respeitados.",
    icon: Clock
  },
  {
    id: 4,
    title: "DIREITOS DOS TRABALHADORES",
    description: "Conheça os principais direitos dos trabalhadores baseados em decisões dos tribunais.",
    icon: TrendingUp
  },
  {
    id: 5,
    title: "AÇÕES TRABALHISTAS",
    description: "Saiba como agir quando há negligência dos direitos fundamentais no ambiente de trabalho.",
    icon: CheckSquare
  },
  {
    id: 6,
    title: "PRECEDÊNCIA JUDICIAL",
    description: "Como usar precedentes judiciais para fundamentar e fortalecer seus direitos trabalhistas.",
    icon: FileText
  },
  {
    id: 7,
    title: "AUXÍLIO-DOENÇA",
    description: "Entenda os requisitos e procedimentos para solicitar o auxílio-doença do INSS.",
    icon: Heart
  },
  {
    id: 8,
    title: "RESCISÃO CONTRATUAL",
    description: "Saiba quais são seus direitos na rescisão do contrato de trabalho e como calculá-los.",
    icon: Settings
  }
];

export function ArticlesSection({ onReadArticle, onViewAllArticles }: ArticlesSectionProps) {
  return (
    <section id="artigos" className="bg-[#2a2a2a] text-white py-4 py-[5px] px-[0px]">
      <div className="container mx-auto px-5">
        <div className="text-center mb-5">
          <h2 className="text-3xl mb-[25px] mt-[5px] font-bold mr-[400px] ml-[400px]">ARTIGOS</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {articles.map((article) => {
            const IconComponent = article.icon;
            return (
              <Card 
                key={article.id} 
                className="bg-white text-gray-900 overflow-hidden flex flex-col h-full rounded-lg hover:scale-105 transition-all duration-300 ease-out hover:shadow-2xl transform-gpu"
              >
                <div className="bg-[#2a2a2a] p-4 flex justify-center items-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <IconComponent size={20} className="text-[#2a2a2a]" />
                  </div>
                </div>
                <CardContent className="p-4 flex flex-col flex-1">
                  <h3 className="text-base mb-2 leading-tight text-center font-bold text-[rgba(42,42,42,1)]">
                    {article.title}
                  </h3>
                  <p className="text-[rgba(42,42,42,1)] leading-relaxed mb-3 flex-1 text-center font-bold font-normal text-[12px]">
                    {article.description}
                  </p>
                  <Button 
                    className="bg-[#2a2a2a] hover:bg-[#2a2a2a] text-white mt-auto w-full text-xs py-2 cursor-pointer"
                    onClick={() => onReadArticle(article.id)}
                    style={{ backgroundColor: '#2a2a2a' }}
                  >
                    CONTINUE LENDO
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center mb-5">
          <Button 
            onClick={onViewAllArticles}
            className="bg-[#2a2a2a] hover:bg-white text-white hover:text-[#2a2a2a] border border-white hover:border-[#2a2a2a] px-8 py-3 transition-all duration-300 cursor-pointer"
          >
            VER MAIS ARTIGOS
          </Button>
        </div>
      </div>
    </section>
  );
}