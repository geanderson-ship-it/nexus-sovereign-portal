'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Lock, EyeOff, Server, CheckCircle2, Mail, ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen text-white relative bg-[#030712]">
      
      {/* FIXED BACKGROUND IMAGE & ATMOSPHERE */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/nexus-global/universe_network_bg.png"
          alt="Nexus Privacy Background"
          fill
          priority
          className="object-cover opacity-[0.06]"
          style={{ objectPosition: 'center center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/90 via-[#030712]/95 to-[#030712]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,119,6,0.06)_0%,transparent_60%)]" />
      </div>

      <div className="relative z-10 container mx-auto py-12 md:py-20 px-4 max-w-5xl">
        
        {/* TOP BREADCRUMB / BACK */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-amber-500 hover:text-amber-400 transition-colors uppercase tracking-wider">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Portal Institucional
          </Link>
        </div>

        {/* HERO HEADER */}
        <div className="bg-gradient-to-br from-neutral-900/90 via-[#0a1128]/80 to-neutral-950/90 border border-amber-500/30 rounded-3xl p-8 md:p-12 mb-10 shadow-[0_0_50px_rgba(217,119,6,0.1)] backdrop-blur-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest uppercase mb-4">
            <ShieldCheck className="w-4 h-4" />
            Governança & Cibersegurança Soberana
          </div>
          
          <h1 className="font-headline text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Política de Privacidade, Segurança da Informação & Conformidade LGPD
          </h1>
          
          <p className="text-neutral-300 font-sans text-base md:text-lg leading-relaxed max-w-3xl">
            A <strong>Nexus Holding Group</strong> e suas subsidiárias operacionais comprometem-se formalmente com a proteção intransigente dos dados pessoais, a soberania corporativa e a total conformidade com a <strong>Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD)</strong>, bem como com as diretrizes internacionais de cibersegurança e privacidade (GDPR).
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-white/10 text-xs text-neutral-400 font-mono">
            <span><strong>Versão:</strong> 2.4 / 2026</span>
            <span>•</span>
            <span><strong>Última Revisão:</strong> 27 de Novembro de 2026</span>
            <span>•</span>
            <span><strong>Encarregado (DPO):</strong> dpo@nexusholdinggroup.com.br</span>
          </div>
        </div>

        {/* 4 CARDS DE PILARES DE SEGURANÇA */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-neutral-950/70 border border-amber-500/20 p-5 rounded-2xl">
            <EyeOff className="w-8 h-8 text-amber-400 mb-3" />
            <h2 className="font-bold text-white text-sm uppercase tracking-wide mb-1">Zero Public Training</h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Nenhum dado institucional ou pessoal de clientes é utilizado para treinar modelos públicos de IA de terceiros.
            </p>
          </div>

          <div className="bg-neutral-950/70 border border-blue-500/20 p-5 rounded-2xl">
            <Lock className="w-8 h-8 text-blue-400 mb-3" />
            <h2 className="font-bold text-white text-sm uppercase tracking-wide mb-1">Criptografia Forte</h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Padrão militar com criptografia TLS 1.3 em trânsito e AES-256 em repouso em toda a esteira de dados.
            </p>
          </div>

          <div className="bg-neutral-950/70 border border-emerald-500/20 p-5 rounded-2xl">
            <Server className="w-8 h-8 text-emerald-400 mb-3" />
            <h2 className="font-bold text-white text-sm uppercase tracking-wide mb-1">VPC Isolada & Session Wipe</h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Sessões transientes com descarte automático de buffers efêmeros de voz e texto após a interação.
            </p>
          </div>

          <div className="bg-neutral-950/70 border border-purple-500/20 p-5 rounded-2xl">
            <ShieldCheck className="w-8 h-8 text-purple-400 mb-3" />
            <h2 className="font-bold text-white text-sm uppercase tracking-wide mb-1">Conformidade LGPD</h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Governança alinhada ao Art. 18 da Lei 13.709/2018 com canal direto de requisição do titular.
            </p>
          </div>
        </div>

        {/* CONTEÚDO FORMAL ARTICULADO */}
        <div className="bg-neutral-950/70 border border-white/10 rounded-3xl p-8 md:p-12 space-y-10 text-neutral-300 font-sans leading-relaxed shadow-xl">
          
          {/* SEÇÃO 1 */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold font-headline text-white flex items-center gap-3 border-l-4 border-amber-500 pl-4">
              1. Identificação do Controlador & Escopo de Aplicação
            </h2>
            <p>
              Esta Política de Privacidade e Proteção de Dados aplica-se integralmente a todos os serviços, plataformas web, ecossistemas de Inteligência Artificial Soberana, Concierges Virtuais, Embaixadoras Virtuais, APIs e interfaces operadas pela <strong>Nexus Holding Group</strong> e pela <strong>Nexus Tecnologia</strong> (denominadas em conjunto &quot;Nexus&quot; ou &quot;Nós&quot;).
            </p>
            <p>
              Na qualidade de Controladora e/ou Operadora de dados (conforme o escopo de cada contrato empresarial B2B), a Nexus adota medidas técnicas, organizacionais e jurídicas rigorosas para salvaguardar a confidencialidade e integridade das informações sob sua custódia.
            </p>
          </section>

          {/* SEÇÃO 2 */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold font-headline text-white flex items-center gap-3 border-l-4 border-amber-500 pl-4">
              2. Cláusula Soberana de Não-Treinamento Público de IA
            </h2>
            <div className="bg-amber-500/5 border border-amber-500/30 p-5 rounded-2xl space-y-2">
              <p className="text-amber-200 font-semibold text-sm">
                Compromisso Contratual e Tecnológico Inegociável:
              </p>
              <p className="text-sm text-neutral-300">
                A Nexus estabelece como princípio basilar que <strong>nenhum dado institucional, documento corporativo, fluxo de conversa, solicitação de hóspede ou dado pessoal</strong> transmitido através de nossas soluções de IA (incluindo Concierges Cognitivos, Embaixadoras Virtuais e motores neurais) é compartilhado para treinamento de modelos públicos ou reaproveitado por provedores de LLM terceiros. Nossas conexões com infraestruturas de inteligência artificial operam sob acordos de processamento de dados dedicados (Enterprise Data Processing Addendums) com política estrita de retenção zero para treinamento.
              </p>
            </div>
          </section>

          {/* SEÇÃO 3 */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold font-headline text-white flex items-center gap-3 border-l-4 border-amber-500 pl-4">
              3. Dados Pessoais Coletados e Finalidades do Tratamento
            </h2>
            <p>
              Em estrita observância ao princípio da necessidade e minimização de dados (Art. 6º, III da LGPD), coletamos apenas as informações estritamente necessárias para o cumprimento de finalidades legítimas:
            </p>
            <ul className="space-y-3 pl-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span><strong>Visitantes do Portal Institucional:</strong> Dados de navegação técnica e registros de conexão (endereço IP, navegador, horário de acesso) recolhidos para fins de segurança da informação, diagnóstico de desempenho e cumprimento do Marco Civil da Internet (Lei nº 12.965/2014).</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span><strong>Canais de Contato Comercial & Relações Corporativas:</strong> Nome, e-mail institucional, telefone/WhatsApp corporativo e cargo, fornecidos voluntariamente pelo titular para apresentação de propostas executivas e parcerias.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span><strong>Interações em Concierges Hoteleiros e Embaixadoras de Destino:</strong> Solicitações de concierge (ex: recomendações de passeios, agendamento de spa, room service ou pedidos de informação). Tais dados são processados em caráter transitório para atendimento imediato e integrados de forma segura ao PMS do hotel contratante, sem armazenamento permanente desnecessário no gateway da Nexus.</span>
              </li>
            </ul>
          </section>

          {/* SEÇÃO 4 */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold font-headline text-white flex items-center gap-3 border-l-4 border-amber-500 pl-4">
              4. Arquitetura de Segurança da Informação & Cibersegurança
            </h2>
            <p>
              A infraestrutura dos sistemas Nexus foi desenhada sobre padrões de alta soberania e resiliência:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-neutral-900/60 p-4 rounded-xl border border-white/5 space-y-1">
                <h3 className="text-white font-bold text-sm">Criptografia em Trânsito & Repouso</h3>
                <p className="text-xs text-neutral-400">Todo o tráfego de dados é encriptado via protocolo TLS 1.3 (HTTPS). Dados armazenados em bancos persistentes utilizam cifragem AES-256.</p>
              </div>
              <div className="bg-neutral-900/60 p-4 rounded-xl border border-white/5 space-y-1">
                <h3 className="text-white font-bold text-sm">Comunicação Zero-Inbound</h3>
                <p className="text-xs text-neutral-400">Em integrações hoteleiras e corporativas locais, não exigimos abertura de portas de entrada (inbound) no firewall do cliente, prevenindo vetores de ataque externos.</p>
              </div>
              <div className="bg-neutral-900/60 p-4 rounded-xl border border-white/5 space-y-1">
                <h3 className="text-white font-bold text-sm">Descarte Seguro (Session Wipe)</h3>
                <p className="text-xs text-neutral-400">Buffers temporários de áudio neural e síntese de voz são destruídos da memória operacional imediatamente após a entrega do áudio ao usuário.</p>
              </div>
              <div className="bg-neutral-900/60 p-4 rounded-xl border border-white/5 space-y-1">
                <h3 className="text-white font-bold text-sm">Hospedagem em Nuvem Soberana</h3>
                <p className="text-xs text-neutral-400">Servidores distribuídos em infraestrutura líder mundial (AWS / CloudFront com WAF e mitigação de DDoS) garantindo alta disponibilidade e proteção contínua.</p>
              </div>
            </div>
          </section>

          {/* SEÇÃO 5 */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold font-headline text-white flex items-center gap-3 border-l-4 border-amber-500 pl-4">
              5. Direitos dos Titulares de Dados Pessoais (LGPD)
            </h2>
            <p>
              Em conformidade com o Artigo 18 da LGPD, os titulares de dados pessoais podem, a qualquer momento, exercer perante a Nexus seus direitos de:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-neutral-900/40 rounded-lg border border-white/5">• Confirmação da existência de tratamento;</div>
              <div className="p-3 bg-neutral-900/40 rounded-lg border border-white/5">• Acesso facilitado aos dados coletados;</div>
              <div className="p-3 bg-neutral-900/40 rounded-lg border border-white/5">• Correção de dados incompletos ou desatualizados;</div>
              <div className="p-3 bg-neutral-900/40 rounded-lg border border-white/5">• Anonimização, bloqueio ou eliminação de dados;</div>
              <div className="p-3 bg-neutral-900/40 rounded-lg border border-white/5">• Portabilidade dos dados a outro fornecedor;</div>
              <div className="p-3 bg-neutral-900/40 rounded-lg border border-white/5">• Revogação do consentimento concedido.</div>
            </div>
          </section>

          {/* SEÇÃO 6 */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold font-headline text-white flex items-center gap-3 border-l-4 border-amber-500 pl-4">
              6. Canal Oficial do Encarregado de Proteção de Dados (DPO)
            </h2>
            <p>
              Para submeter requisições formais relativas aos seus dados pessoais, esclarecer dúvidas sobre esta Política ou reportar incidentes de segurança, disponibilizamos o canal direto com o nosso Encarregado pelo Tratamento de Dados Pessoais (DPO):
            </p>
            
            <div className="bg-gradient-to-r from-amber-500/10 via-neutral-900 to-neutral-950 border border-amber-500/30 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <div className="text-white font-bold text-base">Encarregado pelo Tratamento de Dados (DPO) — Nexus</div>
                <div className="text-neutral-400 text-xs">Canal exclusivo para questões de privacidade, auditoria e conformidade LGPD / GDPR.</div>
                <div className="text-amber-400 font-mono text-sm font-semibold pt-1">dpo@nexusholdinggroup.com.br</div>
              </div>
              <a
                href="mailto:dpo@nexusholdinggroup.com.br?subject=Requisi%C3%A7%C3%A3o%20LGPD%20-%20Nexus%20Holding%20Group"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-amber-500/20"
              >
                <Mail className="w-4 h-4" />
                Contatar DPO
              </a>
            </div>
          </section>

          {/* SEÇÃO 7 */}
          <section className="space-y-4 border-t border-white/10 pt-8 text-xs text-neutral-400">
            <h2 className="text-lg font-bold text-white font-headline">7. Atualizações Desta Política</h2>
            <p>
              Esta Política de Privacidade é revisada periodicamente para refletir avanços tecnológicos, novas soluções integradas e alterações legislativas. Quaisquer modificações substantivas serão publicadas nesta página com a correspondente data de vigência atualizada.
            </p>
            <p className="pt-2 font-mono">
              Nexus Holding Group &copy; 2026 • Todos os direitos reservados • Mato Leitão / RS — Brasil.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
