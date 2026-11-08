'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
    Sparkles,
    AlertTriangle, 
    Plus, 
    CheckCircle2, 
    Clock, 
    Tv, 
    Cpu, 
    ShieldCheck, 
    ArrowRight, 
    BadgeCheck, 
    MessageSquare, 
    Hotel,
    Layers,
    DollarSign,
    ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HotelPilotBanner() {
    return (
        <section className="relative w-full py-16 md:py-24 overflow-hidden border-y border-amber-500/20 bg-gradient-to-b from-[#0a0f18] via-[#06090e] to-[#080b10]">
            {/* Ambient Lighting & Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
            
            {/* Cyber Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

            <div className="container max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                {/* Header: Card Amarelo Âmbar de Atenção */}
                <div 
                    className="relative max-w-5xl mx-auto mb-14 md:mb-16 rounded-2xl md:rounded-3xl border-2 border-amber-400 bg-[#0c1017] p-6 sm:p-8 md:p-10 shadow-[0_0_50px_rgba(245,158,11,0.25)] overflow-hidden text-center z-10"
                >
                    {/* Tarja luminosa superior de atenção */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)]" />
                    
                    {/* Cantos cibernéticos de alerta */}
                    <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-amber-400 rounded-tl-sm pointer-events-none" />
                    <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-amber-400 rounded-tr-sm pointer-events-none" />
                    <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-amber-400 rounded-bl-sm pointer-events-none" />
                    <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-amber-400 rounded-br-sm pointer-events-none" />

                    {/* Badge de Alerta / Atenção com Pulso Lento de Luminosidade */}
                    <motion.div 
                        animate={{ 
                            boxShadow: [
                                "0 0 15px rgba(245, 158, 11, 0.35)",
                                "0 0 35px rgba(245, 158, 11, 0.85)",
                                "0 0 15px rgba(245, 158, 11, 0.35)"
                            ],
                            filter: [
                                "brightness(0.95)",
                                "brightness(1.18)",
                                "brightness(0.95)"
                            ]
                        }}
                        transition={{ 
                            duration: 3.2, 
                            repeat: Infinity, 
                            ease: "easeInOut" 
                        }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400 text-black font-extrabold text-xs uppercase tracking-widest mb-5 cursor-default select-none"
                    >
                        <AlertTriangle className="w-4 h-4 text-black stroke-[2.5]" />
                        <span>Atenção Executiva • Condição Exclusiva de Entrada para os 10 Primeiros Clientes</span>
                    </motion.div>

                    <div className="mb-3">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
                            Programa Piloto VIP Exclusivo • Redes Hoteleiras
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-black font-headline tracking-tight leading-tight mb-5 text-white">
                        Valide a Concierge Digital de IA
                        <br />
                        <motion.span 
                            animate={{ 
                                opacity: [0.85, 1, 0.85],
                                textShadow: [
                                    "0 0 8px rgba(245, 158, 11, 0.2)",
                                    "0 0 28px rgba(245, 158, 11, 0.9)",
                                    "0 0 8px rgba(245, 158, 11, 0.2)"
                                ]
                            }}
                            transition={{ 
                                duration: 3.2, 
                                repeat: Infinity, 
                                ease: "easeInOut" 
                            }}
                            className="inline-block text-amber-400"
                        >
                            na sua Rede com Risco Zero
                        </motion.span>
                    </h2>

                    <p className="text-base md:text-xl text-slate-200 leading-relaxed font-light max-w-3xl mx-auto">
                        A fórmula comprovada da <strong className="text-amber-300 font-bold underline decoration-amber-400 decoration-2 underline-offset-4">Nexus Hospitality Suite</strong> para encantar hóspedes, desintermediar comissões de OTAs e aliviar a recepção desde o primeiro dia.
                    </p>
                </div>

                {/* The Formula Architecture: [Card 1] + [Card 2] + [Card 3] */}
                <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center mb-14">
                    
                    {/* CARD 1: Atendente VIP */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-3 rounded-2xl border border-amber-500/30 bg-black/50 backdrop-blur-xl p-5 shadow-[0_0_30px_rgba(245,158,11,0.15)] flex flex-col h-full group hover:border-amber-400/60 transition-all duration-300"
                    >
                        <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden mb-4 border border-white/10 shadow-lg">
                            <Image
                                src="/hotel-concierge-vip.jpg"
                                alt="Concierge Digital VIP - Nexus Hospitality"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3">
                                <span className="inline-block px-2 py-0.5 rounded bg-amber-500/80 text-[10px] font-bold text-black uppercase tracking-wider mb-1">
                                    Voz Neural & Live Avatar
                                </span>
                                <h3 className="text-lg font-bold text-white font-headline leading-tight">
                                    Atendente VIP Exclusiva
                                </h3>
                            </div>
                        </div>

                        <div className="space-y-2 text-xs text-slate-300 flex-grow">
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                <span><strong>Persona Sob Medida:</strong> Imagem, tom e elegância alinhados à alma da sua bandeira.</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                <span><strong>50+ Idiomas Nativos:</strong> Atendimento sem barreiras com voz calorosa e fluente.</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                <span><strong>Treinada na Sua História:</strong> Domínio de gastronomia, spa, lazer e diferenciais.</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* SINAL DE + (1) */}
                    <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-black flex items-center justify-center font-bold text-2xl shadow-[0_0_25px_rgba(245,158,11,0.6)] animate-pulse">
                            <Plus className="w-7 h-7 stroke-[3]" />
                        </div>
                    </div>

                    {/* CARD 2: Integrações */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="lg:col-span-3 rounded-2xl border border-blue-500/30 bg-black/50 backdrop-blur-xl p-5 shadow-[0_0_30px_rgba(37,99,235,0.15)] flex flex-col h-full group hover:border-blue-400/60 transition-all duration-300"
                    >
                        <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden mb-4 border border-white/10 shadow-lg bg-slate-900">
                            <Image
                                src="/integracao_pms.jpg"
                                alt="Integração PMS e Sistemas Nexus"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3">
                                <span className="inline-block px-2 py-0.5 rounded bg-blue-500/80 text-[10px] font-bold text-white uppercase tracking-wider mb-1">
                                    Camada 2 Soberana
                                </span>
                                <h3 className="text-lg font-bold text-white font-headline leading-tight">
                                    Integrações Completas
                                </h3>
                            </div>
                        </div>

                        <div className="space-y-2 text-xs text-slate-300 flex-grow">
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                                <span><strong>Conectada ao PMS:</strong> Desbravador, Opera, Totvs e motores de reservas.</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                                <span><strong>Omnichannel:</strong> Presente no Totem do Lobby, WhatsApp Oficial e Site do hotel.</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                                <span><strong>Lançamentos em Folio:</strong> Room service e serviços debitados diretamente no quarto.</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* SINAL DE + (2) */}
                    <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-black flex items-center justify-center font-bold text-2xl shadow-[0_0_25px_rgba(245,158,11,0.6)] animate-pulse">
                            <Plus className="w-7 h-7 stroke-[3]" />
                        </div>
                    </div>

                    {/* CARD 3: 1 Suíte Conceito */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="lg:col-span-3 rounded-2xl border border-emerald-500/30 bg-black/50 backdrop-blur-xl p-5 shadow-[0_0_30px_rgba(16,185,129,0.15)] flex flex-col h-full group hover:border-emerald-400/60 transition-all duration-300"
                    >
                        <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden mb-4 border border-white/10 shadow-lg">
                            <Image
                                src="/hotel-suite-concept.jpg"
                                alt="1 Suíte Conceito na Smart TV - Nexus"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3">
                                <span className="inline-block px-2 py-0.5 rounded bg-emerald-500/80 text-[10px] font-bold text-black uppercase tracking-wider mb-1">
                                    Smart Room Experience
                                </span>
                                <h3 className="text-lg font-bold text-white font-headline leading-tight">
                                    1 Suíte Conceito na TV
                                </h3>
                            </div>
                        </div>

                        <div className="space-y-2 text-xs text-slate-300 flex-grow">
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span><strong>Na Smart TV do Quarto:</strong> Compatível com LG webOS, Samsung Tizen e Android TV.</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span><strong>Saudação Nominal:</strong> Boas-vindas calorosas personalizadas ao entrar na suíte.</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span><strong>QR Code Interativo:</strong> Leva a Concierge para o WhatsApp do hóspede na cidade.</span>
                            </div>
                        </div>
                    </motion.div>

                </div>

                {/* The Value Box: 15 Dias + Prompt + 30 Dias + Risco Zero (Devolução em Desconto) */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="relative rounded-2xl md:rounded-3xl border border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-black/70 to-blue-950/40 backdrop-blur-2xl p-6 md:p-10 shadow-[0_0_60px_rgba(245,158,11,0.2)] overflow-hidden"
                >
                    {/* Golden accent bar top */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-blue-500" />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        
                        {/* Item 1: Instalação em 15 dias */}
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                            <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm mb-1">Instalação em 15 Dias</h4>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Desdobramento ágil e sem fricção na infraestrutura existente do hotel.
                                </p>
                            </div>
                        </div>

                        {/* Item 2: Prompt da Concierge */}
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                            <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30">
                                <Cpu className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm mb-1">Engenharia de Prompt & IA</h4>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Criação completa do prompt cognitivo, personalidade e base do conhecimento.
                                </p>
                            </div>
                        </div>

                        {/* Item 3: 30 dias de teste */}
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                                <BadgeCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm mb-1">30 Dias de Teste Real</h4>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Validação prática com hóspedes reais na suíte modelo e no balcão digital.
                                </p>
                            </div>
                        </div>

                        {/* Item 4: Risco Zero / 100% Devolvido em Desconto */}
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-amber-500/15 to-amber-900/30 border border-amber-400/40 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                            <div className="w-10 h-10 rounded-lg bg-amber-400 text-black flex items-center justify-center shrink-0 font-bold shadow-md">
                                <DollarSign className="w-5 h-5 stroke-[2.5]" />
                            </div>
                            <div>
                                <h4 className="text-amber-300 font-bold text-sm mb-1">100% em Desconto no Setup</h4>
                                <p className="text-xs text-amber-100/90 leading-relaxed">
                                    Se aprovado, o valor pago no piloto é integralmente abatido do contrato geral.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Action Strip */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10">
                        <div className="text-center md:text-left">
                            <div className="text-xs uppercase tracking-wider text-amber-400 font-bold mb-1">
                                Garantia Soberana Nexus
                            </div>
                            <p className="text-sm md:text-base text-slate-200">
                                Se por qualquer razão a diretoria optar por não avançar após o piloto de 30 dias, não há multas ou taxas adicionais.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 shrink-0">
                            <Button asChild size="lg" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-base px-8 h-12 shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-amber-300">
                                <Link href="https://wa.me/5554999651525?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20o%20Piloto%20VIP%20da%20Concierge%20Digital%20Nexus%20para%20minha%20rede%20hoteleira." target="_blank">
                                    Solicitar Piloto VIP para Meu Hotel
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>

                            <Button asChild variant="outline" size="lg" className="border-white/20 hover:bg-white/10 text-white font-semibold h-12">
                                <Link href="/concierges">
                                    Ver Dossiê da Hospitality Suite
                                    <ExternalLink className="w-4 h-4 ml-2 text-slate-400" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}
