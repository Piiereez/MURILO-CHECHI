import { Button } from "./ui/button";
import { ArrowLeft, MessageCircle } from "lucide-react";

// Ícone do WhatsApp customizado
const WhatsAppIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516z"/>
  </svg>
);
import { useState, useEffect, useMemo } from "react";

interface ArticlePageProps {
  articleId: number;
  onBack: () => void;
}

const useArticleContent = () => {
  return useMemo(() => ({
    1: {
      title: "APOSENTADORIA POR INVALIDEZ COM DEFICIÊNCIA GRAVE: ENTENDA COMO FUNCIONA",
      image: "https://images.unsplash.com/photo-1528752477378-485b46bedcde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080",
      content: `
        <p>A aposentadoria por invalidez com deficiência grave é um benefício previdenciário destinado aos segurados que se encontram permanentemente incapacitados para o trabalho devido a doença ou acidente.</p>
        
        <h3>Requisitos para Aposentadoria por Invalidez</h3>
        <p>Para ter direito ao benefício, o segurado deve:</p>
        <ul>
          <li>Comprovar a incapacidade total e permanente para o trabalho</li>
          <li>Ter qualidade de segurado na data do início da incapacidade</li>
          <li>Cumprir carência de 12 contribuições (exceto em casos de acidente ou doenças especificadas em lei)</li>
          <li>Passar por perícia médica do INSS</li>
        </ul>
        
        <h3>Valor do Benefício</h3>
        <p>O valor da aposentadoria por invalidez corresponde a 100% do salário de benefício, podendo ter acréscimo de 25% quando o aposentado necessitar de assistência permanente de terceiros.</p>
        
        <h3>Procedimentos para Solicitar</h3>
        <p>O primeiro passo é agendar uma perícia médica através do site ou aplicativo do INSS. É fundamental reunir toda a documentação médica que comprove a incapacidade.</p>
        
        <h3>Importância do Acompanhamento Jurídico</h3>
        <p>Contar com um advogado especializado é essencial para garantir que todos os direitos sejam respeitados e que o processo seja conduzido da melhor forma possível.</p>
      `
    },
    2: {
      title: "REVISÃO TRABALHISTA QUANDO O EMPREGADOR NÃO PAGA SEUS DIREITOS",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080",
      content: `
        <p>Quando o empregador não cumpre com suas obrigações trabalhistas, o trabalhador tem direitos garantidos por lei que podem ser reivindicados através de ação judicial.</p>
        
        <h3>Principais Direitos Trabalhistas</h3>
        <ul>
          <li>Salário e adicionais devidos</li>
          <li>Horas extras e adicional noturno</li>
          <li>Décimo terceiro salário</li>
          <li>Férias e terço constitucional</li>
          <li>FGTS e multa de 40%</li>
          <li>Seguro-desemprego</li>
        </ul>
        
        <h3>Quando Buscar Revisão</h3>
        <p>A revisão trabalhista deve ser buscada quando houver descumprimento de obrigações pelo empregador, como atraso de salários, não pagamento de horas extras ou outras verbas devidas.</p>
        
        <h3>Documentação Necessária</h3>
        <p>Para comprovar os direitos não pagos, é importante reunir: carteira de trabalho, contracheques, extratos do FGTS, testemunhas e qualquer documento que comprove a relação de trabalho.</p>
      `
    },
    3: {
      title: "DIREITOS PREVIDENCIÁRIOS: COMO GARANTIR SUA APOSENTADORIA",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080",
      content: `
        <p>Os direitos previdenciários são fundamentais para garantir a segurança financeira na aposentadoria. Compreender essas regras é essencial para um planejamento adequado.</p>
        
        <h3>Tipos de Aposentadoria</h3>
        <ul>
          <li>Aposentadoria por idade</li>
          <li>Aposentadoria por tempo de contribuição</li>
          <li>Aposentadoria especial</li>
          <li>Aposentadoria por invalidez</li>
        </ul>
        
        <h3>Requisitos Atuais</h3>
        <p>Com a reforma da previdência, os requisitos mudaram. É importante estar atualizado com as novas regras para planejar adequadamente sua aposentadoria.</p>
        
        <h3>Planejamento Previdenciário</h3>
        <p>Um planejamento adequado pode garantir o melhor benefício possível. Consulte um especialista para analisar sua situação específica.</p>
      `
    },
    4: {
      title: "AUXÍLIO-DOENÇA: QUANDO E COMO SOLICITAR",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080",
      content: `
        <p>O auxílio-doença é um benefício pago pelo INSS ao segurado temporariamente incapacitado para o trabalho.</p>
        
        <h3>Requisitos</h3>
        <ul>
          <li>Qualidade de segurado</li>
          <li>Carência de 12 contribuições</li>
          <li>Incapacidade temporária</li>
          <li>Perícia médica favorável</li>
        </ul>
        
        <h3>Valor do Benefício</h3>
        <p>O valor corresponde a 91% do salário de benefício, observado o limite máximo do RGPS.</p>
        
        <h3>Duração</h3>
        <p>O benefício é pago enquanto persistir a incapacidade, sendo reavaliado periodicamente pelo INSS.</p>
        
        <h3>Negativa do INSS</h3>
        <p>Em caso de negativa, é possível recorrer administrativamente ou judicialmente com auxílio de advogado especializado.</p>
      `
    },
    5: {
      title: "AÇÕES TRABALHISTAS: QUANDO E COMO ENTRAR",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080",
      content: `
        <p>As ações trabalhistas são o meio legal para reivindicar direitos não respeitados pelo empregador.</p>
        
        <h3>Quando Entrar com Ação</h3>
        <ul>
          <li>Direitos não pagos</li>
          <li>Demissão sem justa causa</li>
          <li>Assédio moral ou sexual</li>
          <li>Acidente de trabalho</li>
          <li>Discriminação</li>
        </ul>
        
        <h3>Documentação Necessária</h3>
        <p>Reúna todos os documentos relacionados ao trabalho: CTPS, holerites, contratos, e-mails, fotos, testemunhas.</p>
        
        <h3>Processo na Justiça do Trabalho</h3>
        <p>O processo tramita na Vara do Trabalho, com possibilidade de acordo em audiência de conciliação.</p>
      `
    },
    6: {
      title: "PRECEDÊNCIA JUDICIAL: FORTALECENDO SEUS DIREITOS",
      image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080",
      content: `
        <p>Os precedentes judiciais são decisões importantes que orientam casos similares e fortalecem argumentações jurídicas.</p>
        
        <h3>Súmulas do TST</h3>
        <ul>
          <li>Súmula 331 - Terceirização</li>
          <li>Súmula 444 - Jornada de trabalho</li>
          <li>Súmula 338 - Gratificação natalina</li>
          <li>Súmula 90 - Horas extras habituais</li>
        </ul>
        
        <h3>Importância dos Precedentes</h3>
        <p>Os precedentes criam segurança jurídica e orientam as decisões dos tribunais em casos semelhantes.</p>
        
        <h3>Aplicação Prática</h3>
        <p>Um advogado especializado sabe como utilizar os precedentes favoráveis para fortalecer o caso do cliente.</p>
      `
    }
  }), []);
};

export function ArticlePage({ articleId, onBack }: ArticlePageProps) {
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const articles = useArticleContent();

  useEffect(() => {
    let isMounted = true;
    
    const loadArticle = () => {
      try {
        // Validação de segurança
        if (!articleId || articleId < 1 || articleId > 6) {
          if (isMounted) {
            setError('ID de artigo inválido');
            setLoading(false);
          }
          return;
        }
        
        const foundArticle = articles[articleId as keyof typeof articles];
        
        if (!foundArticle) {
          if (isMounted) {
            setError('Artigo não encontrado');
            setLoading(false);
          }
          return;
        }
        
        if (isMounted) {
          setArticle(foundArticle);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError('Erro ao carregar artigo');
          console.error('Erro ao carregar artigo:', err);
          setLoading(false);
        }
      }
    };

    // Carregamento com timeout de segurança
    const timeoutId = setTimeout(loadArticle, 50);
    
    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [articleId, articles]);

  const handleWhatsAppClick = () => {
    const phoneNumber = "5551999887766";
    const message = encodeURIComponent(`Olá! Tenho interesse em saber mais sobre: ${article?.title}`);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
          <p>Carregando artigo...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-center max-w-md mx-auto px-4">
          <h2 className="text-xl mb-4">Artigo não encontrado</h2>
          <p className="mb-6 text-gray-300">{error || 'O artigo solicitado não existe.'}</p>
          <Button onClick={onBack} className="bg-white text-[#2a2a2a] hover:bg-gray-100">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header da página do artigo */}
      <div className="bg-slate-800/50 border-b border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <Button 
            onClick={onBack}
            variant="ghost"
            className="text-white hover:bg-slate-700/50 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>
      </div>

      {/* Conteúdo do artigo */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <article className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-lg overflow-hidden">
          {/* Imagem do artigo */}
          <div className="aspect-video overflow-hidden">
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          {/* Conteúdo */}
          <div className="p-6 xs:p-4 md:p-8">
            <h1 className="text-white text-xl xs:text-2xl md:text-3xl font-semibold mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div 
              className="article-content text-white space-y-4"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Call to Action */}
            <div className="mt-8 p-6 bg-slate-700/30 rounded-lg border border-slate-600">
              <h3 className="text-white text-lg font-semibold mb-3">
                Precisa de Ajuda Jurídica?
              </h3>
              <p className="text-gray-300 mb-4 text-sm">
                Entre em contato conosco para uma consultoria especializada sobre seu caso.
              </p>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-white hover:bg-white text-[#2a2a2a] hover:text-[#2a2a2a] px-4 py-2 rounded-md flex items-center gap-2 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer border border-gray-200 shadow-sm"
              >
                <WhatsAppIcon size={18} />
                FALAR COM ADVOGADO
              </Button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}