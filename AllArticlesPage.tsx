import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { 
  MessageCircle, 
  UserX, 
  Lock, 
  Clock, 
  TrendingUp, 
  CheckSquare, 
  FileText, 
  Heart, 
  Settings,
  Scale,
  Building,
  Users,
  Shield,
  Award,
  BookOpen,
  Search,
  Calendar,
  Target,
  Filter
} from "lucide-react";

interface AllArticlesPageProps {
  onBack: () => void;
  onReadArticle: (articleId: number) => void;
}

// Dados expandidos de artigos
const allArticles = [
  {
    id: 1,
    title: "Demissão Sem Justa Causa",
    excerpt: "Entenda seus direitos e como proceder em casos de demissão sem justa causa. Saiba sobre o aviso prévio, multa do FGTS e seguro-desemprego.",
    icon: UserX,
    category: "Direito Trabalhista",
    readTime: "5 min",
    date: "2024-12-15"
  },
  {
    id: 2,
    title: "Assédio Moral no Trabalho",
    excerpt: "Como identificar e combater o assédio moral no ambiente de trabalho. Conheça as medidas legais disponíveis para proteção do trabalhador.",
    icon: Lock,
    category: "Direito Trabalhista", 
    readTime: "7 min",
    date: "2024-12-14"
  },
  {
    id: 3,
    title: "Horas Extras não Pagas",
    excerpt: "Saiba como calcular e reivindicar o pagamento de horas extras. Entenda a legislação e os prazos para ação trabalhista.",
    icon: Clock,
    category: "Direito Trabalhista",
    readTime: "6 min", 
    date: "2024-12-13"
  },
  {
    id: 4,
    title: "Aposentadoria por Tempo de Contribuição",
    excerpt: "Entenda as regras atuais para aposentadoria por tempo de contribuição e como otimizar seu benefício previdenciário.",
    icon: TrendingUp,
    category: "Direito Previdenciário",
    readTime: "8 min",
    date: "2024-12-12"
  },
  {
    id: 5,
    title: "Auxílio-Doença e Incapacidade",
    excerpt: "Como solicitar auxílio-doença e quando pode ser convertido em aposentadoria por invalidez. Guia completo do processo.",
    icon: CheckSquare,
    category: "Direito Previdenciário",
    readTime: "9 min",
    date: "2024-12-11"
  },
  {
    id: 6,
    title: "Revisão de Benefício Previdenciário",
    excerpt: "Quando e como solicitar revisão do seu benefício previdenciário para garantir o valor correto do seu direito.",
    icon: FileText,
    category: "Direito Previdenciário",
    readTime: "7 min",
    date: "2024-12-10"
  },
  {
    id: 7,
    title: "Licença Maternidade e Paternidade",
    excerpt: "Direitos dos pais trabalhadores: licença maternidade, paternidade e auxílio-maternal. Tudo sobre estabilidade no emprego.",
    icon: Heart,
    category: "Direito Trabalhista",
    readTime: "6 min",
    date: "2024-12-09"
  },
  {
    id: 8,
    title: "Aposentadoria Especial",
    excerpt: "Trabalhadores expostos a agentes nocivos têm direito à aposentadoria especial. Entenda as regras e documentação necessária.",
    icon: Shield,
    category: "Direito Previdenciário",
    readTime: "10 min",
    date: "2024-12-08"
  },
  {
    id: 9,
    title: "Rescisão Indireta do Contrato",
    excerpt: "Quando o empregador comete faltas graves, o trabalhador pode pedir rescisão indireta. Conheça seus direitos.",
    icon: Settings,
    category: "Direito Trabalhista",
    readTime: "8 min",
    date: "2024-12-07"
  },
  {
    id: 10,
    title: "Pensão por Morte INSS",
    excerpt: "Como solicitar pensão por morte no INSS, documentos necessários e direitos dos dependentes. Guia completo.",
    icon: Users,
    category: "Direito Previdenciário",
    readTime: "7 min",
    date: "2024-12-06"
  },
  {
    id: 11,
    title: "Acidente de Trabalho",
    excerpt: "Direitos do trabalhador em caso de acidente de trabalho, CAT, auxílio-acidente e responsabilidade do empregador.",
    icon: Building,
    category: "Direito Trabalhista",
    readTime: "9 min",
    date: "2024-12-05"
  },
  {
    id: 12,
    title: "BPC - Benefício de Prestação Continuada",
    excerpt: "Benefício assistencial para idosos e pessoas com deficiência. Requisitos, valores e processo de solicitação.",
    icon: Award,
    category: "Direito Previdenciário",
    readTime: "6 min",
    date: "2024-12-04"
  }
];

const lobbyInfo = {
  totalArticles: allArticles.length,
  categories: [...new Set(allArticles.map(article => article.category))],
  totalReadTime: allArticles.reduce((acc, article) => acc + parseInt(article.readTime), 0),
  latestUpdate: "15 de Dezembro de 2024"
};

export function AllArticlesPage({ onBack, onReadArticle }: AllArticlesPageProps) {
  const [activeFilter, setActiveFilter] = useState<'todos' | 'trabalhista' | 'previdenciario'>('todos');

  const handleWhatsApp = () => {
    const phoneNumber = "555491396089";
    const message = "Olá! Gostaria de solicitar uma consulta jurídica.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const trabalhistas = allArticles.filter(article => article.category === "Direito Trabalhista");
  const previdenciarios = allArticles.filter(article => article.category === "Direito Previdenciário");

  const getFilteredArticles = () => {
    switch (activeFilter) {
      case 'trabalhista':
        return trabalhistas;
      case 'previdenciario':
        return previdenciarios;
      default:
        return allArticles;
    }
  };

  return (
    <div className="min-h-screen bg-[rgba(26,26,26,1)]">
      {/* Header */}


      <div className="container mx-auto px-4 py-8 bg-[rgba(26,26,26,1)]">
        {/* Lobby de Informações */}
        <div className="mb-12">
          <div className="text-center mb-8">         
          </div>



          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button
              onClick={() => setActiveFilter('todos')}
              className={`px-6 py-2 rounded-full border transition-none hover:transform-none hover:shadow-none cursor-pointer ${
                activeFilter === 'todos' 
                  ? 'bg-[#2a2a2a] text-white border-[#2a2a2a] hover:bg-[#2a2a2a] hover:text-white hover:border-[#2a2a2a]' 
                  : 'bg-white text-black border-white hover:bg-white hover:text-black hover:border-white'
              }`}
            >
              <Filter className="w-4 h-4 mr-2" />
              TODOS ({allArticles.length})
            </Button>
            <Button
              onClick={() => setActiveFilter('trabalhista')}
              className={`px-6 py-2 rounded-full border transition-none hover:transform-none hover:shadow-none cursor-pointer ${
                activeFilter === 'trabalhista' 
                  ? 'bg-[#2a2a2a] text-white border-[#2a2a2a] hover:bg-[#2a2a2a] hover:text-white hover:border-[#2a2a2a]' 
                  : 'bg-white text-black border-white hover:bg-white hover:text-black hover:border-white'
              }`}
            >
              DIREITO TRABALHISTA ({trabalhistas.length})
            </Button>
            <Button
              onClick={() => setActiveFilter('previdenciario')}
              className={`px-6 py-2 rounded-full border transition-none hover:transform-none hover:shadow-none cursor-pointer ${
                activeFilter === 'previdenciario' 
                  ? 'bg-[#2a2a2a] text-white border-[#2a2a2a] hover:bg-[#2a2a2a] hover:text-white hover:border-[#2a2a2a]' 
                  : 'bg-white text-black border-white hover:bg-white hover:text-black hover:border-white'
              }`}
            >
              DIREITO PREVIDENCIÁRIO ({previdenciarios.length})
            </Button>
          </div>
        </div>

        {/* Artigos Filtrados */}
        {activeFilter === 'todos' ? (
          // Layout em colunas separadas quando mostrar todos
          <div className="space-y-4 mb-12">
            {/* Direito Trabalhista */}
            <div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trabalhistas.map((article) => {
                  const IconComponent = article.icon;
                  return (
                    <Card key={article.id} className="bg-white border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
                      <CardContent className="p-6 flex flex-col h-full bg-white rounded-[10px] cursor-default">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="bg-[#2a2a2a] p-3 rounded-lg flex-shrink-0">
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="text-[rgba(42,42,42,1)] text-sm">{article.category}</span>
                            <h3 className="text-black mt-1 font-bold uppercase">
                            {article.title}
                            </h3>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                          {article.excerpt}
                        </p>
                        
                        <Button 
                          onClick={() => onReadArticle(article.id)}
                          className="w-full bg-[#2a2a2a] hover:bg-[#2a2a2a] text-white border-none transition-all duration-300 mt-auto cursor-pointer"
                        >
                          CONTINUE LENDO
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Direito Previdenciário */}
            <div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {previdenciarios.map((article) => {
                  const IconComponent = article.icon;
                  return (
                    <Card key={article.id} className="bg-white border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
                      <CardContent className="p-6 flex flex-col h-full rounded-[10px] bg-white cursor-default">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="bg-[#2a2a2a] p-3 rounded-lg flex-shrink-0">
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="text-[rgba(42,42,42,1)] text-sm">{article.category}</span>
                            <h3 className="text-black mt-1 font-bold uppercase">
                              {article.title}
                            </h3>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                          {article.excerpt}
                        </p>
                        
                        <Button 
                          onClick={() => onReadArticle(article.id)}
                          className="w-full bg-[#2a2a2a] hover:bg-[#2a2a2a] text-white border-none transition-all duration-300 mt-auto cursor-pointer"
                        >
                          CONTINUE LENDO
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          // Grid normal quando filtrar por categoria específica
          <div className="mb-12">
            <h2 className="text-2xl text-[rgba(255,255,255,1)] mb-6 flex items-center gap-3 font-bold">
              {activeFilter === 'trabalhista' ? (
                <>
                  <Building className="w-8 h-8" />
                  DIREITO TRABALHISTA ({getFilteredArticles().length} artigos)
                </>
              ) : (
                <>
                  <Shield className="w-8 h-8" />
                  DIREITO PREVIDENCIÁRIO ({getFilteredArticles().length} artigos)
                </>
              )}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {getFilteredArticles().map((article) => {
                const IconComponent = article.icon;
                return (
                  <Card key={article.id} className="bg-white border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
                    <CardContent className="p-6 flex flex-col h-full cursor-default">
                      <div className="flex items-start gap-4 mb-4 cursor-default">
                        <div className="bg-[#2a2a2a] p-3 rounded-lg flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <span className="text-[rgba(42,42,42,1)] text-sm">{article.category}</span>
                          <h3 className="text-black mt-1 font-bold uppercase">
                            {article.title}
                          </h3>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow cursor-default">
                        {article.excerpt}
                      </p>
                      
                      <Button 
                        onClick={() => onReadArticle(article.id)}
                        className="w-full bg-[#2a2a2a] hover:bg-[#2a2a2a] text-white border-none transition-all duration-300 mt-auto cursor-pointer"
                      >
                        CONTINUE LENDO
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 p-6 bg-[#2a2a2a] rounded-lg text-center">
          <h3 className="text-xl font-bold mb-4 text-[rgba(255,255,255,1)]">         
            PRECISA DE ORIENTAÇÃO JURIDICA ESPECIALIZADA?
          </h3>
          <p className="text-gray-300 mb-6">
            Entre em contato conosco para uma consulta personalizada sobre seu caso
          </p>
          <Button 
            onClick={handleWhatsApp}
            className="bg-white text-[#2a2a2a] border border-gray-200 hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.051 3.488"/>
            </svg>
            FALAR COM ADVOGADO
          </Button>
        </div>
      </div>
    </div>
  );
}

export default AllArticlesPage;