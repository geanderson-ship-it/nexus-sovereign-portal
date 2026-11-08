'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
    X, 
    Sparkles, 
    Plus, 
    CheckCircle2, 
    Clock, 
    Cpu, 
    BadgeCheck, 
    DollarSign, 
    PhoneCall, 
    ArrowRight, 
    Building2, 
    Tv, 
    Layers,
    ShieldAlert
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HotelPilotModalGate() {
    const [isOpen, setIsOpen] = useState(true);

    // Evita scroll da página de fundo quando a modal estiver aberta
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/90 backdrop-blur-2xl overflow-y-auto animate-in fade-in duration-300">
            {/* Ambient Background Glows */}
            <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none" />
            <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[140px] pointer-events-none" />

            {/* Modal Container */}
            <div className="relative w-full max-w-5xl my-auto bg-gradient-to-b from-[#0f141f] via-[#090d14] to-[#06080d] border border-amber-500/30 rounded-2xl md:rounded-[28px] p-5 sm:p-7 md:p-9 shadow-[0_0_80px_rgba(245,158,11,0.25)] flex flex-col gap-6 overflow-hidden">
                
                {/* Cyber Corner Accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-400 rounded-tl-xl pointer-events-none" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-400 rounded-tr-xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-400 rounded-bl-xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-400 rounded-br-xl pointer-events-none" />

                {/* Close Button Top Right */}
                <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 hover:text-white transition-all shadow-lg hover:scale-110 cursor-pointer"
                    title="Fechar e ir para o Portal"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Top Badge: Scarcity & VIP Program */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 pr-12">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30">
                        <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-amber-300">
                            Programa Piloto VIP • Hotelaria Soberana
                        </span>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-red-300">
                            Exclusivo: Apenas para os 10 Primeiros Clientes
                        </span>
                    </div>
                </div>

                {/* Main Headline */}
                <div className="text-center md:text-left space-y-2">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-headline tracking-tight text-white leading-tight">
                        Valide a Concierge Digital de IA na sua Rede com <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-amber-500">Risco Zero</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 font-light max-w-3xl">
                        Uma oportunidade exclusiva para diretores gerais e executivos de hotelaria implementarem IA de fronteira no quarto e na recepção sem riscos operacionais.
                    </p>
                </div>

                {/* The Visual Formula Grid: [Card 1] + [Card 2] + [Card 3] */}
                <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center py-2">
                    
                    {/* CARD 1: Atendente VIP */}
                    <div className="md:col-span-3 rounded-xl border border-amber-500/30 bg-black/60 p-3.5 flex flex-col group hover:border-amber-400 transition-all">
                        <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-lg overflow-hidden mb-2.5 border border-white/10">
                            <Image
                                src="/hotel-concierge-vip.jpg"
                                alt="Atendente VIP de IA"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-amber-500/90 text-[9px] font-black text-black uppercase tracking-wider">
                                Atendente VIP
                            </span>
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1">Persona Exclusiva de IA</h4>
                        <p className="text-[11px] text-slate-300 leading-tight">
                            Voz neural calorosa, 50+ idiomas nativos e prompt sob medida para a sua bandeira.
                        </p>
                    </div>

                    {/* SINAL DE + */}
                    <div className="md:col-span-1 flex items-center justify-center py-1 md:py-0">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-black flex items-center justify-center font-bold shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                            <Plus className="w-5 h-5 stroke-[3]" />
                        </div>
                    </div>

                    {/* CARD 2: Integrações */}
                    <div className="md:col-span-3 rounded-xl border border-blue-500/30 bg-black/60 p-3.5 flex flex-col group hover:border-blue-400 transition-all">
                        <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-lg overflow-hidden mb-2.5 border border-white/10 bg-slate-900">
                            <Image
                                src="/integracao_pms.jpg"
                                alt="Integração PMS Hotel"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-blue-500/90 text-[9px] font-black text-white uppercase tracking-wider">
                                Camada 2 Soberana
                            </span>
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1">Integrações Totais</h4>
                        <p className="text-[11px] text-slate-300 leading-tight">
                            PMS (Desbravador, Opera, Totvs), Room Service, WhatsApp Oficial e Totem do Lobby.
                        </p>
                    </div>

                    {/* SINAL DE + */}
                    <div className="md:col-span-1 flex items-center justify-center py-1 md:py-0">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-black flex items-center justify-center font-bold shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                            <Plus className="w-5 h-5 stroke-[3]" />
                        </div>
                    </div>

                    {/* CARD 3: 1 Suíte Conceito */}
                    <div className="md:col-span-3 rounded-xl border border-emerald-500/30 bg-black/60 p-3.5 flex flex-col group hover:border-emerald-400 transition-all">
                        <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-lg overflow-hidden mb-2.5 border border-white/10">
                            <Image
                                src="/hotel-suite-concept.jpg"
                                alt="1 Suíte Conceito na Smart TV"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-emerald-500/90 text-[9px] font-black text-black uppercase tracking-wider">
                                Smart TV no Quarto
                            </span>
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1">1 Suíte Conceito</h4>
                        <p className="text-[11px] text-slate-300 leading-tight">
                            Saudação nominal na TV da suíte modelo, controle do quarto e QR Code interativo.
                        </p>
                    </div>

                </div>

                {/* 4 Pillars Strip (15 dias, Prompt, 30 dias, 100% Devolvido em Desconto) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                            <span className="block text-[11px] font-bold text-white">Instalação em 15 Dias</span>
                            <span className="text-[10px] text-slate-400">Ativação técnica ágil</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Cpu className="w-4 h-4 text-blue-400 shrink-0" />
                        <div>
                            <span className="block text-[11px] font-bold text-white">Prompt Cognitivo Total</span>
                            <span className="text-[10px] text-slate-400">Engenharia de IA inclusa</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                            <span className="block text-[11px] font-bold text-white">30 Dias de Teste</span>
                            <span className="text-[10px] text-slate-400">Validação com hóspedes</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 bg-amber-500/10 p-1.5 rounded-lg border border-amber-400/20">
                        <DollarSign className="w-4 h-4 text-amber-400 shrink-0 font-bold" />
                        <div>
                            <span className="block text-[11px] font-black text-amber-300">100% em Desconto</span>
                            <span className="text-[10px] text-amber-200/80">Piloto abatido no setup</span>
                        </div>
                    </div>
                </div>

                {/* Footer CTAs: Falar com Consultor & Continuar no Portal */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-white/10">
                    <p className="text-[11px] text-slate-400 text-center sm:text-left">
                        * Condição especial por ordem de contato, estritamente limitada aos 10 primeiros clientes.
                    </p>

                    <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 w-full sm:w-auto">
                        {/* Botão Elegante para Fechar */}
                        <button 
                            onClick={() => setIsOpen(false)}
                            className="px-5 py-2.5 rounded-full border border-slate-700 hover:border-slate-500 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
                        >
                            Continuar no Portal
                        </button>

                        {/* Botão de Falar com um Consultor */}
                        <a 
                            href="https://wa.me/5551999799582?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20consultor%20sobre%20o%20Programa%20Piloto%20VIP%20da%20Concierge%20Digital%20Nexus%20para%20minha%20rede%20hoteleira."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-black uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:scale-105 cursor-pointer"
                        >
                            <PhoneCall className="w-3.5 h-3.5" />
                            Falar com um Consultor
                            <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
}
