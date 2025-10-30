"use client"

import { useState } from "react"
import { Lightbulb, Target, Users, Zap, MessageSquare, TrendingUp, Shield, Sparkles } from "lucide-react"

const BrandPositioning = () => {
  const [activeTab, setActiveTab] = useState("essencia")

  const tabs = [
    { id: "essencia", label: "Essência", icon: Sparkles },
    { id: "proposta", label: "Proposta de Valor", icon: Target },
    { id: "publico", label: "Público", icon: Users },
    { id: "diferenciacao", label: "Diferenciação", icon: Zap },
    { id: "mensagens", label: "Mensagens-Chave", icon: MessageSquare },
    { id: "tomvoz", label: "Tom de Voz", icon: TrendingUp },
  ]

  const TabIcon = tabs.find((t) => t.id === activeTab)?.icon || Sparkles

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">Lógos</h1>
          <p className="text-xl text-slate-400 font-medium">Venture Builder | Posicionamento de Marca</p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-lg transition-all font-medium ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 border-b-2 border-blue-400"
                    : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="bg-slate-900 rounded-2xl shadow-2xl p-10 border border-slate-800">
          {activeTab === "essencia" && (
            <div className="space-y-8">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-yellow-400" size={32} />
                <h2 className="text-4xl font-bold text-white">Essência da Marca</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800 p-6 rounded-xl border-t-4 border-blue-500 border border-slate-700 hover:border-slate-600 transition-colors">
                  <h3 className="text-xl font-bold text-blue-400 mb-3">Propósito</h3>
                  <p className="text-slate-200 text-lg leading-relaxed">
                    Transformar ideias visionárias em realidade concreta, desbloqueando o potencial de PMEs que estão
                    presas no passado.
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border-t-4 border-purple-500 border border-slate-700 hover:border-slate-600 transition-colors">
                  <h3 className="text-xl font-bold text-purple-400 mb-3">Missão</h3>
                  <p className="text-slate-200 text-lg leading-relaxed">
                    Reestruturar e inovar PMEs através de gestão estratégica, sem comprometer a operação existente.
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border-t-4 border-green-500 border border-slate-700 hover:border-slate-600 transition-colors">
                  <h3 className="text-xl font-bold text-green-400 mb-3">Visão</h3>
                  <p className="text-slate-200 text-lg leading-relaxed">
                    Ser a venture builder referência para empresários que querem se reinventar na nova revolução
                    industrial.
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border-t-4 border-orange-500 border border-slate-700 hover:border-slate-600 transition-colors">
                  <h3 className="text-xl font-bold text-orange-400 mb-3">Valores</h3>
                  <ul className="text-slate-200 space-y-2 text-lg">
                    <li>• Inovação pragmática</li>
                    <li>• Visão transformadora</li>
                    <li>• Execução sem risco</li>
                    <li>• Parceria verdadeira</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "proposta" && (
            <div className="space-y-8">
              <div className="flex items-center gap-3 mb-6">
                <Target className="text-red-400" size={32} />
                <h2 className="text-4xl font-bold text-white">Proposta de Valor</h2>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl border-l-4 border-red-500 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6">Declaração de Posicionamento</h3>
                <p className="text-xl text-slate-200 leading-relaxed mb-6">
                  Para <span className="font-bold text-yellow-400">empresários de PMEs (35-55 anos)</span> que
                  <span className="font-bold text-yellow-400"> se sentem perdidos na revolução digital</span> e
                  <span className="font-bold text-yellow-400"> travados por modelos de negócio ultrapassados</span>, a
                  Lógos é a <span className="font-bold text-yellow-400">venture builder</span> que
                  <span className="font-bold text-yellow-400"> transforma visões em realidade tangível</span>,
                  reestruturando setores defasados e implementando inovação
                  <span className="font-bold text-yellow-400"> sem colocar a operação em risco</span>.
                </p>
                <p className="text-lg text-blue-300">
                  Diferente de consultorias tradicionais, nós construímos junto com você, materializando ideias com
                  storytelling poderoso e execução estratégica.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-5 mt-8">
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-yellow-500/50 transition-colors">
                  <Lightbulb className="text-yellow-400 mb-4" size={32} />
                  <h4 className="text-lg font-bold text-white mb-2">Inovação Segura</h4>
                  <p className="text-slate-300 leading-relaxed">Transformação sem comprometer o que já funciona</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-green-500/50 transition-colors">
                  <Shield className="text-green-400 mb-4" size={32} />
                  <h4 className="text-lg font-bold text-white mb-2">Risco Zero</h4>
                  <p className="text-slate-300 leading-relaxed">Reestruturação sem parar a operação</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-purple-500/50 transition-colors">
                  <Zap className="text-purple-400 mb-4" size={32} />
                  <h4 className="text-lg font-bold text-white mb-2">Execução Real</h4>
                  <p className="text-slate-300 leading-relaxed">Não apenas consultoria, mas construção conjunta</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "publico" && (
            <div className="space-y-8">
              <div className="flex items-center gap-3 mb-6">
                <Users className="text-green-400" size={32} />
                <h2 className="text-4xl font-bold text-white">Público-Alvo & Personas</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800 p-7 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-5 shadow-lg shadow-blue-600/30">
                    <span className="text-2xl">👔</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">O Empresário Travado</h3>
                  <div className="space-y-3 text-slate-200">
                    <p>
                      <strong className="text-blue-400">Idade:</strong> 35-55 anos
                    </p>
                    <p>
                      <strong className="text-blue-400">Dores:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-2 text-slate-300">
                      <li>Preso em modelos ultrapassados</li>
                      <li>Time mal estruturado que não entrega</li>
                      <li>Não consegue escalar o negócio</li>
                      <li>Medo de arriscar a operação atual</li>
                      <li>Perdido na transformação digital</li>
                    </ul>
                    <p className="pt-2">
                      <strong className="text-blue-400">Desejo:</strong> Reinventar sem parar
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800 p-7 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors">
                  <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-5 shadow-lg shadow-purple-600/30">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">O Visionário Pragmático</h3>
                  <div className="space-y-3 text-slate-200">
                    <p>
                      <strong className="text-purple-400">Perfil:</strong> Líder de PME
                    </p>
                    <p>
                      <strong className="text-purple-400">Objetivos:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-2 text-slate-300">
                      <li>Inovar com segurança</li>
                      <li>Estruturar gestão moderna</li>
                      <li>Destravar crescimento</li>
                      <li>Implementar tecnologia</li>
                      <li>Transformar a cultura</li>
                    </ul>
                    <p className="pt-2">
                      <strong className="text-purple-400">Busca:</strong> Parceiro estratégico, não consultor
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-7 rounded-xl border-l-4 border-blue-500 border border-slate-700 mt-8">
                <h3 className="text-xl font-bold text-white mb-4">Momento de Compra</h3>
                <p className="text-slate-200 text-lg leading-relaxed">
                  O cliente nos procura quando está <strong className="text-blue-400">encurralado</strong> — seja por
                  pressão do mercado, equipe que não funciona, ou sentimento de estar "ficando para trás". Ele sabe que
                  precisa mudar, mas tem medo. É aí que entramos.
                </p>
              </div>
            </div>
          )}

          {activeTab === "diferenciacao" && (
            <div className="space-y-8">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="text-yellow-400" size={32} />
                <h2 className="text-4xl font-bold text-white">Diferenciação Competitiva</h2>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl border-t-4 border-yellow-500 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-4">O Que Nos Torna Únicos</h3>
                <p className="text-xl text-slate-200 leading-relaxed">
                  Não somos consultores que entregam um PowerPoint e vão embora.
                  <strong className="text-yellow-400"> Somos construtores que colocam a mão na massa</strong>,
                  transformando ideias em estruturas reais, com storytelling que vende antes mesmo do primeiro case.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-red-400 flex items-center gap-2">
                    <span>❌</span> Consultoria Tradicional
                  </h3>
                  <div className="bg-slate-800 p-6 rounded-lg border border-red-900/50 space-y-2 text-slate-300">
                    <p>• Diagnóstico e relatório</p>
                    <p>• Recomendações genéricas</p>
                    <p>• Implementação por conta do cliente</p>
                    <p>• Relacionamento transacional</p>
                    <p>• Precisa de cases para vender</p>
                    <p>• Foco em processos</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-green-400 flex items-center gap-2">
                    <span>✓</span> Lógos Venture Builder
                  </h3>
                  <div className="bg-slate-800 p-6 rounded-lg border border-green-900/50 space-y-2 text-slate-300">
                    <p>• Construção conjunta e execução</p>
                    <p>• Soluções customizadas e inovadoras</p>
                    <p>• Fazemos acontecer junto com você</p>
                    <p>• Parceria de longo prazo</p>
                    <p>• Vende pela visão e storytelling</p>
                    <p>• Foco em transformação real</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-5 mt-8">
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-purple-500/50 transition-colors">
                  <h4 className="text-lg font-bold text-purple-400 mb-3">🎭 Storytelling Potente</h4>
                  <p className="text-slate-300 leading-relaxed">
                    Vendemos percepção de valor brutal antes mesmo de ter cases
                  </p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-blue-500/50 transition-colors">
                  <h4 className="text-lg font-bold text-blue-400 mb-3">💡 Gerador de Ideias</h4>
                  <p className="text-slate-300 leading-relaxed">
                    Enxergamos soluções onde outros veem problemas impossíveis
                  </p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-green-500/50 transition-colors">
                  <h4 className="text-lg font-bold text-green-400 mb-3">🛡️ Inovação Segura</h4>
                  <p className="text-slate-300 leading-relaxed">Transformação profunda sem comprometer a operação</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "mensagens" && (
            <div className="space-y-8">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="text-blue-400" size={32} />
                <h2 className="text-4xl font-bold text-white">Mensagens-Chave</h2>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-800 p-8 rounded-xl border-t-4 border-blue-500 border border-slate-700">
                  <h3 className="text-xl font-bold text-blue-400 mb-4">Mensagem Principal (Tagline)</h3>
                  <p className="text-3xl font-bold text-white mb-3">"Transformamos visões em realidade"</p>
                  <p className="text-lg text-slate-300">
                    Alternativas: "Construímos o futuro da sua empresa, hoje" | "Inovação sem medo"
                  </p>
                </div>

                <div className="bg-slate-800 p-7 rounded-xl border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-6">Pilares de Comunicação</h3>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="bg-slate-900 p-5 rounded-lg border border-slate-700">
                      <h4 className="font-bold text-green-400 mb-3 text-lg">🎯 Para o Mercado</h4>
                      <p className="text-slate-300 leading-relaxed">
                        "Somos a venture builder que desbloqueia o crescimento de PMEs através de inovação estratégica e
                        reestruturação sem riscos."
                      </p>
                    </div>
                    <div className="bg-slate-900 p-5 rounded-lg border border-slate-700">
                      <h4 className="font-bold text-purple-400 mb-3 text-lg">💼 Para o Cliente</h4>
                      <p className="text-slate-300 leading-relaxed">
                        "Você tem a visão. Nós temos a expertise para torná-la real. Juntos, transformamos sua empresa
                        sem parar a operação."
                      </p>
                    </div>
                    <div className="bg-slate-900 p-5 rounded-lg border border-slate-700">
                      <h4 className="font-bold text-yellow-400 mb-3 text-lg">⚡ Para Prospects Frios</h4>
                      <p className="text-slate-300 leading-relaxed">
                        "Cansado de estar preso nos mesmos problemas? Vamos reestruturar seu negócio e implementar
                        inovação de verdade."
                      </p>
                    </div>
                    <div className="bg-slate-900 p-5 rounded-lg border border-slate-700">
                      <h4 className="font-bold text-red-400 mb-3 text-lg">🔥 Para Prospects Quentes</h4>
                      <p className="text-slate-300 leading-relaxed">
                        "Sei exatamente onde sua empresa está travada. Vamos destravar esse crescimento juntos, com
                        segurança total."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800 p-7 rounded-xl border-l-4 border-orange-500 border border-slate-700">
                  <h3 className="text-xl font-bold text-orange-400 mb-4">Elevator Pitch (30 segundos)</h3>
                  <p className="text-lg text-slate-200 leading-relaxed">
                    "Sabe aquele sentimento de estar preso no passado enquanto o mercado avança? A Lógos é uma venture
                    builder especializada em destravar PMEs. Não fazemos consultoria tradicional — nós construímos junto
                    com você. Reestruturamos setores defasados, implementamos inovação e modernizamos gestão, tudo isso
                    sem colocar sua operação em risco. Transformamos ideias em realidade."
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "tomvoz" && (
            <div className="space-y-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="text-purple-400" size={32} />
                <h2 className="text-4xl font-bold text-white">Tom de Voz & Personalidade</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-800 p-7 rounded-xl border-t-4 border-purple-500 border border-slate-700">
                  <h3 className="text-xl font-bold text-purple-400 mb-5">Arquétipo da Marca</h3>
                  <div className="space-y-4 text-slate-200">
                    <p className="text-2xl font-bold text-white">🧙‍♂️ O Mago + O Construtor</p>
                    <p className="text-lg leading-relaxed">
                      Transformamos o impossível em possível (Mago) através de execução prática e estruturada
                      (Construtor).
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800 p-7 rounded-xl border-t-4 border-blue-500 border border-slate-700">
                  <h3 className="text-xl font-bold text-blue-400 mb-5">Personalidade</h3>
                  <div className="space-y-2 text-slate-200 text-lg">
                    <p>
                      • <strong className="text-white">Visionário</strong> mas pragmático
                    </p>
                    <p>
                      • <strong className="text-white">Confiante</strong> mas humano
                    </p>
                    <p>
                      • <strong className="text-white">Inovador</strong> mas seguro
                    </p>
                    <p>
                      • <strong className="text-white">Direto</strong> mas empático
                    </p>
                    <p>
                      • <strong className="text-white">Ambicioso</strong> mas realista
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-7 rounded-xl border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6">Como Falamos</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-green-400 font-bold mb-3 text-lg">✓ SOMOS</h4>
                    <ul className="text-slate-300 space-y-2">
                      <li>• Inspiradores</li>
                      <li>• Assertivos</li>
                      <li>• Práticos</li>
                      <li>• Transformadores</li>
                      <li>• Parceiros reais</li>
                      <li>• Contadores de histórias</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-red-400 font-bold mb-3 text-lg">✗ NÃO SOMOS</h4>
                    <ul className="text-slate-300 space-y-2">
                      <li>• Arrogantes</li>
                      <li>• Teóricos</li>
                      <li>• Genéricos</li>
                      <li>• Distantes</li>
                      <li>• Corporativos frios</li>
                      <li>• Vendedores agressivos</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-yellow-400 font-bold mb-3 text-lg">💬 LINGUAGEM</h4>
                    <ul className="text-slate-300 space-y-2">
                      <li>• Direta e clara</li>
                      <li>• Metáforas visuais</li>
                      <li>• Storytelling forte</li>
                      <li>• Perguntas provocativas</li>
                      <li>• Exemplos concretos</li>
                      <li>• Energia contagiante</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="bg-slate-800 p-6 rounded-lg border border-red-900/50">
                  <h4 className="text-lg font-bold text-red-400 mb-4">❌ Evitar</h4>
                  <ul className="text-slate-300 space-y-2 leading-relaxed">
                    <li>"Pensamos fora da caixa"</li>
                    <li>"Somos especialistas em..."</li>
                    <li>"Metodologia proprietária"</li>
                    <li>"Soluções corporativas"</li>
                    <li>Jargões vazios de consultoria</li>
                  </ul>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg border border-green-900/50">
                  <h4 className="text-lg font-bold text-green-400 mb-4">✓ Usar</h4>
                  <ul className="text-slate-300 space-y-2 leading-relaxed">
                    <li>"Vamos construir isso juntos"</li>
                    <li>"Transformamos sua visão em..."</li>
                    <li>"Sem risco para a operação"</li>
                    <li>"Desbloqueamos o crescimento"</li>
                    <li>"Fazemos acontecer de verdade"</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with action items */}
        <div className="mt-10 bg-slate-800 p-8 rounded-xl border-t-4 border-green-500 border border-slate-700">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span>🚀</span> Próximos Passos
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-slate-200">
            <div>
              <p className="font-bold text-white mb-2 text-lg">1. Identidade Visual</p>
              <p className="text-slate-400 leading-relaxed">Logo, cores, tipografia alinhados ao posicionamento</p>
            </div>
            <div>
              <p className="font-bold text-white mb-2 text-lg">2. Materiais de Vendas</p>
              <p className="text-slate-400 leading-relaxed">Pitch deck, one-pager, cases (quando houver)</p>
            </div>
            <div>
              <p className="font-bold text-white mb-2 text-lg">3. Presença Digital</p>
              <p className="text-slate-400 leading-relaxed">Site, LinkedIn, conteúdo de autoridade</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BrandPositioning
