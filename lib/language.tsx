'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Lang = 'en' | 'es' | 'fr' | 'zh' | 'ko' | 'ja'

const translations: Record<Lang, { 
  copyright: string
  tagline: string
  overview: string
  tokens: string
  liquidity: string
  swap: string
  assistant: string
  activity: string
  connect: string
  connected: string
  heroTitle: string
  heroSubtitle: string
  heroDesc: string
  startSwap: string
  exploreTokens: string
  wallet: string
  notConnected: string
  balance: string
  network: string
  wrongNetwork: string
  quickSwap: string
  quickSwapDesc: string
  tokenIntel: string
  tokenIntelDesc: string
  aiAssist: string
  aiAssistDesc: string
  aiTitle: string
  aiSubtitle: string
  aiEmpty: string
  aiPlaceholder: string
  aiSend: string
  aiThinking: string
}> = {
  en: { copyright: '© 2026 LumaFi', tagline: 'DeFi on LitVM', overview: 'Overview', tokens: 'Tokens', liquidity: 'Liquidity', swap: 'Swap', assistant: 'AI Assistant', activity: 'Activity', connect: 'Connect Wallet', connected: 'Connected', heroTitle: 'DeFi, made clearer.', heroSubtitle: 'Your Intelligent DeFi Companion on LitVM', heroDesc: 'Live token data, swap quotes, and AI explanations grounded in actual blockchain information.', startSwap: 'Start Swap', exploreTokens: 'Explore Tokens', wallet: 'Wallet', notConnected: 'Not connected', balance: 'Balance', network: 'Network', wrongNetwork: 'Wrong network', quickSwap: 'Swap', quickSwapDesc: 'Get a live quote and review the transaction before signing.', tokenIntel: 'Token Intelligence', tokenIntelDesc: 'Browse live tokens and ask the AI about any of them.', aiAssist: 'AI Assistant', aiAssistDesc: 'Explain quotes, tokens, and transactions using real data.', aiTitle: 'AI Assistant', aiSubtitle: 'Grounded in LitVM and your current data', aiEmpty: 'Ask about tokens, quotes, or DeFi concepts on LitVM.', aiPlaceholder: 'Ask about a quote, token, or DeFi concept...', aiSend: 'Send', aiThinking: 'Thinking...' },
  es: { copyright: '© 2026 LumaFi', tagline: 'DeFi en LitVM', overview: 'Resumen', tokens: 'Tokens', liquidity: 'Liquidez', swap: 'Intercambio', assistant: 'Asistente IA', activity: 'Actividad', connect: 'Conectar Wallet', connected: 'Conectado', heroTitle: 'DeFi, más claro.', heroSubtitle: 'Tu Compañero Inteligente de DeFi en LitVM', heroDesc: 'Datos de tokens en vivo, cotizaciones de intercambio y explicaciones de IA basadas en información real de blockchain.', startSwap: 'Iniciar Intercambio', exploreTokens: 'Explorar Tokens', wallet: 'Wallet', notConnected: 'No conectado', balance: 'Saldo', network: 'Red', wrongNetwork: 'Red incorrecta', quickSwap: 'Intercambio', quickSwapDesc: 'Obtén una cotización en vivo y revisa la transacción antes de firmar.', tokenIntel: 'Inteligencia de Tokens', tokenIntelDesc: 'Explora tokens en vivo y pregunta a la IA sobre cualquiera de ellos.', aiAssist: 'Asistente IA', aiAssistDesc: 'Explica cotizaciones, tokens y transacciones usando datos reales.', aiTitle: 'Asistente IA', aiSubtitle: 'Basado en LitVM y tus datos actuales', aiEmpty: 'Pregunta sobre tokens, cotizaciones o conceptos DeFi en LitVM.', aiPlaceholder: 'Pregunta sobre una cotización, token o concepto DeFi...', aiSend: 'Enviar', aiThinking: 'Pensando...' },
  fr: { copyright: '© 2026 LumaFi', tagline: 'DeFi sur LitVM', overview: 'Aperçu', tokens: 'Jetons', liquidity: 'Liquidité', swap: 'Échange', assistant: 'Assistant IA', activity: 'Activité', connect: 'Connecter Wallet', connected: 'Connecté', heroTitle: 'DeFi, plus clair.', heroSubtitle: 'Votre Compagnon DeFi Intelligent sur LitVM', heroDesc: 'Données de tokens en direct, devis d\'échange et explications IA basées sur des informations blockchain réelles.', startSwap: 'Commencer l\'Échange', exploreTokens: 'Explorer les Tokens', wallet: 'Portefeuille', notConnected: 'Non connecté', balance: 'Solde', network: 'Réseau', wrongNetwork: 'Mauvais réseau', quickSwap: 'Échange', quickSwapDesc: 'Obtenez un devis en direct et examinez la transaction avant de signer.', tokenIntel: 'Intelligence des Tokens', tokenIntelDesc: 'Parcourez les tokens en direct et interrogez l\'IA à leur sujet.', aiAssist: 'Assistant IA', aiAssistDesc: 'Expliquez les devis, tokens et transactions avec des données réelles.', aiTitle: 'Assistant IA', aiSubtitle: 'Basé sur LitVM et vos données actuelles', aiEmpty: 'Posez des questions sur les tokens, devis ou concepts DeFi sur LitVM.', aiPlaceholder: 'Posez une question sur un devis, token ou concept DeFi...', aiSend: 'Envoyer', aiThinking: 'Réflexion...' },
  zh: { copyright: '© 2026 LumaFi', tagline: 'LitVM 上的 DeFi', overview: '概览', tokens: '代币', liquidity: '流动性', swap: '兑换', assistant: 'AI 助手', activity: '活动', connect: '连接钱包', connected: '已连接', heroTitle: 'DeFi，更清晰。', heroSubtitle: '您在 LitVM 上的智能 DeFi 伙伴', heroDesc: '实时代币数据、兑换报价和基于真实区块链信息的 AI 解释。', startSwap: '开始兑换', exploreTokens: '探索代币', wallet: '钱包', notConnected: '未连接', balance: '余额', network: '网络', wrongNetwork: '错误网络', quickSwap: '兑换', quickSwapDesc: '获取实时报价并在签名前审查交易。', tokenIntel: '代币智能', tokenIntelDesc: '浏览实时代币并向 AI 询问任何代币。', aiAssist: 'AI 助手', aiAssistDesc: '使用真实数据解释报价、代币和交易。', aiTitle: 'AI 助手', aiSubtitle: '基于 LitVM 和您当前的数据', aiEmpty: '询问关于 LitVM 上的代币、报价或 DeFi 概念。', aiPlaceholder: '询问报价、代币或 DeFi 概念...', aiSend: '发送', aiThinking: '思考中...' },
  ko: { copyright: '© 2026 LumaFi', tagline: 'LitVM의 DeFi', overview: '개요', tokens: '토큰', liquidity: '유동성', swap: '스왑', assistant: 'AI 어시스턴트', activity: '활동', connect: '지갑 연결', connected: '연결됨', heroTitle: 'DeFi, 더 명확하게.', heroSubtitle: 'LitVM의 지능형 DeFi 동반자', heroDesc: '실시간 토큰 데이터, 스왑 견적 및 실제 블록체인 정보에 기반한 AI 설명.', startSwap: '스왑 시작', exploreTokens: '토큰 탐색', wallet: '지갑', notConnected: '연결되지 않음', balance: '잔액', network: '네트워크', wrongNetwork: '잘못된 네트워크', quickSwap: '스왑', quickSwapDesc: '실시간 견적을 받고 서명 전에 트랜잭션을 검토하세요.', tokenIntel: '토큰 인텔리전스', tokenIntelDesc: '실시간 토큰을 탐색하고 AI에게 물어보세요.', aiAssist: 'AI 어시스턴트', aiAssistDesc: '실제 데이터를 사용하여 견적, 토큰 및 트랜잭션을 설명합니다.', aiTitle: 'AI 어시스턴트', aiSubtitle: 'LitVM 및 현재 데이터 기반', aiEmpty: 'LitVM의 토큰, 견적 또는 DeFi 개념에 대해 질문하세요.', aiPlaceholder: '견적, 토큰 또는 DeFi 개념에 대해 질문...', aiSend: '보내기', aiThinking: '생각 중...' },
  ja: { copyright: '© 2026 LumaFi', tagline: 'LitVM上のDeFi', overview: '概要', tokens: 'トークン', liquidity: '流動性', swap: 'スワップ', assistant: 'AIアシスタント', activity: 'アクティビティ', connect: 'ウォレット接続', connected: '接続済み', heroTitle: 'DeFiをより明確に。', heroSubtitle: 'LitVM上のインテリジェントなDeFiコンパニオン', heroDesc: 'ライブトークンデータ、スワップ見積もり、実際のブロックチェーン情報に基づくAI説明。', startSwap: 'スワップを開始', exploreTokens: 'トークンを探索', wallet: 'ウォレット', notConnected: '未接続', balance: '残高', network: 'ネットワーク', wrongNetwork: '間違ったネットワーク', quickSwap: 'スワップ', quickSwapDesc: 'ライブ見積もりを取得し、署名前にトランザクションを確認します。', tokenIntel: 'トークンインテリジェンス', tokenIntelDesc: 'ライブトークンを閲覧し、AIに質問します。', aiAssist: 'AIアシスタント', aiAssistDesc: '実際のデータを使用して見積もり、トークン、トランザクションを説明します。', aiTitle: 'AIアシスタント', aiSubtitle: 'LitVMと現在のデータに基づく', aiEmpty: 'LitVM上のトークン、見積もり、DeFi概念について質問してください。', aiPlaceholder: '見積もり、トークン、DeFi概念について質問...', aiSend: '送信', aiThinking: '考え中...' },
}

const LanguageContext = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
  t: (typeof translations)[Lang]
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = localStorage.getItem('lumafi-lang') as Lang | null
    if (saved && translations[saved]) setLangState(saved)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('lumafi-lang', l)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
