'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type Lang = 'en' | 'es' | 'fr' | 'zh' | 'ko' | 'ja'
type T = {
  copyright: string; tagline: string; overview: string; tokens: string; liquidity: string; swap: string; assistant: string; activity: string; connect: string; connected: string
  heroTitle: string; heroSub: string; statusWallet: string; statusNetwork: string; statusData: string; correctNetwork: string; wrongNetwork: string; live: string; offline: string
  quickActions: string; swapDesc: string; tokenDesc: string; aiDesc: string; open: string
  walletOverview: string; privacy: string; hide: string; show: string; nativeBalance: string; notConnected: string
  about: string; aboutTitle: string; aboutBody: string
  aiTitle: string; aiSubtitle: string; aiEmpty: string; aiPlaceholder: string; aiSend: string; aiThinking: string
  swapTitle: string; swapSubtitle: string; connectWallet: string; switchNetwork: string; loadingTokens: string; getQuote: string; quoteResult: string; youPay: string; youReceive: string; askAI: string; buildSwap: string; readyConfirm: string; minReceived: string; approve: string; confirming: string; confirmSwap: string; swapSuccess: string; viewExplorer: string
  tokenTitle: string; searchTokens: string; noTokens: string; askAIToken: string; decimals: string; nativeLabel: string; erc20Label: string; nativeNoContract: string; copy: string; copied: string; explorer: string; priceUnavail: string
}

const translations: Record<Lang, T> = {
  en: {
    copyright: '© 2026 LumaFi. All rights reserved.', tagline: 'LitVM DeFi Companion', overview: 'Overview', tokens: 'Tokens', liquidity: 'Liquidity', swap: 'Swap', assistant: 'AI Assistant', activity: 'Activity', connect: 'Connect Wallet', connected: 'Connected',
    heroTitle: 'Your Intelligent DeFi Companion on LitVM', heroSub: 'Understand tokens, quotes, and transactions with verified data and AI explanations.',
    statusWallet: 'Wallet', statusNetwork: 'Network', statusData: 'Data', correctNetwork: 'LitVM', wrongNetwork: 'Wrong Network', live: 'Live', offline: 'Offline',
    quickActions: 'Quick Actions', swapDesc: 'Get live quotes and swap tokens.', tokenDesc: 'Explore tokens and their details.', aiDesc: 'Ask about quotes, tokens, and transactions.', open: 'Open',
    walletOverview: 'Wallet Overview', privacy: 'Privacy', hide: 'Hide', show: 'Show', nativeBalance: 'Native Balance', notConnected: 'Not connected',
    about: 'About', aboutTitle: 'About LumaFi', aboutBody: 'LumaFi is an AI-powered DeFi companion for the LitVM ecosystem. It helps users understand tokens, liquidity, swaps, and transactions using verified on-chain data and clear explanations.',
    aiTitle: 'AI Assistant', aiSubtitle: 'Grounded in LitVM and your current data', aiEmpty: 'Ask about tokens, quotes, or DeFi concepts on LitVM.', aiPlaceholder: 'Ask about a quote, token, or DeFi concept...', aiSend: 'Send', aiThinking: 'Thinking...',
    swapTitle: 'Swap', swapSubtitle: 'Live quote and swap on LitVM', connectWallet: 'Connect your wallet to swap.', switchNetwork: 'Switch to LitVM (Chain ID 4441).', loadingTokens: 'Loading tokens...', getQuote: 'Get Quote', quoteResult: 'Quote Result', youPay: 'You pay:', youReceive: 'You receive:', askAI: 'Ask LumaFi AI about this quote', buildSwap: 'Build Swap Transaction', readyConfirm: 'Ready to Confirm', minReceived: 'Minimum received:', approve: 'Approve', confirming: 'Confirming Swap...', confirmSwap: 'Confirm Swap', swapSuccess: 'Swap successful!', viewExplorer: 'View on explorer',
    tokenTitle: 'Token Intelligence', searchTokens: 'Search tokens...', noTokens: 'No tokens found.', askAIToken: 'Ask AI', decimals: 'Decimals:', nativeLabel: 'Native', erc20Label: 'ERC-20', nativeNoContract: 'Native zkLTC (no contract address)', copy: 'Copy', copied: 'Copied', explorer: 'Explorer', priceUnavail: 'Price: Unavailable · Liquidity: Unavailable · Volume: Unavailable',
  },
  es: {
    copyright: '© 2026 LumaFi. Todos los derechos reservados.', tagline: 'Compañero DeFi de LitVM', overview: 'Resumen', tokens: 'Tokens', liquidity: 'Liquidez', swap: 'Intercambio', assistant: 'Asistente IA', activity: 'Actividad', connect: 'Conectar Wallet', connected: 'Conectado',
    heroTitle: 'Tu Compañero DeFi Inteligente en LitVM', heroSub: 'Comprende tokens, cotizaciones y transacciones con datos verificados y explicaciones de IA.',
    statusWallet: 'Wallet', statusNetwork: 'Red', statusData: 'Datos', correctNetwork: 'LitVM', wrongNetwork: 'Red Incorrecta', live: 'En vivo', offline: 'Desconectado',
    quickActions: 'Acciones Rápidas', swapDesc: 'Obtén cotizaciones en vivo e intercambia tokens.', tokenDesc: 'Explora tokens y sus detalles.', aiDesc: 'Pregunta sobre cotizaciones, tokens y transacciones.', open: 'Abrir',
    walletOverview: 'Resumen de Wallet', privacy: 'Privacidad', hide: 'Ocultar', show: 'Mostrar', nativeBalance: 'Saldo Nativo', notConnected: 'No conectado',
    about: 'Acerca de', aboutTitle: 'Acerca de LumaFi', aboutBody: 'LumaFi es un compañero DeFi impulsado por IA para el ecosistema LitVM. Ayuda a los usuarios a comprender tokens, liquidez, intercambios y transacciones usando datos on-chain verificados y explicaciones claras.',
    aiTitle: 'Asistente IA', aiSubtitle: 'Basado en LitVM y tus datos actuales', aiEmpty: 'Pregunta sobre tokens, cotizaciones o conceptos DeFi en LitVM.', aiPlaceholder: 'Pregunta sobre una cotización, token o concepto DeFi...', aiSend: 'Enviar', aiThinking: 'Pensando...',
    swapTitle: 'Intercambio', swapSubtitle: 'Cotización en vivo e intercambio en LitVM', connectWallet: 'Conecta tu wallet para intercambiar.', switchNetwork: 'Cambia a LitVM (Chain ID 4441).', loadingTokens: 'Cargando tokens...', getQuote: 'Obtener Cotización', quoteResult: 'Resultado de Cotización', youPay: 'Pagas:', youReceive: 'Recibes:', askAI: 'Preguntar a LumaFi IA sobre esta cotización', buildSwap: 'Construir Transacción de Intercambio', readyConfirm: 'Listo para Confirmar', minReceived: 'Mínimo recibido:', approve: 'Aprobar', confirming: 'Confirmando Intercambio...', confirmSwap: 'Confirmar Intercambio', swapSuccess: '¡Intercambio exitoso!', viewExplorer: 'Ver en explorador',
    tokenTitle: 'Inteligencia de Tokens', searchTokens: 'Buscar tokens...', noTokens: 'No se encontraron tokens.', askAIToken: 'Preguntar IA', decimals: 'Decimales:', nativeLabel: 'Nativo', erc20Label: 'ERC-20', nativeNoContract: 'zkLTC nativo (sin dirección de contrato)', copy: 'Copiar', copied: 'Copiado', explorer: 'Explorador', priceUnavail: 'Precio: No disponible · Liquidez: No disponible · Volumen: No disponible',
  },
  fr: {
    copyright: '© 2026 LumaFi. Tous droits réservés.', tagline: 'Compagnon DeFi LitVM', overview: 'Aperçu', tokens: 'Tokens', liquidity: 'Liquidité', swap: 'Échange', assistant: 'Assistant IA', activity: 'Activité', connect: 'Connecter Wallet', connected: 'Connecté',
    heroTitle: 'Votre Compagnon DeFi Intelligent sur LitVM', heroSub: 'Comprenez les tokens, devis et transactions avec des données vérifiées et des explications IA.',
    statusWallet: 'Portefeuille', statusNetwork: 'Réseau', statusData: 'Données', correctNetwork: 'LitVM', wrongNetwork: 'Mauvais Réseau', live: 'En direct', offline: 'Hors ligne',
    quickActions: 'Actions Rapides', swapDesc: 'Obtenez des devis en direct et échangez des tokens.', tokenDesc: 'Explorez les tokens et leurs détails.', aiDesc: 'Posez des questions sur les devis, tokens et transactions.', open: 'Ouvrir',
    walletOverview: 'Aperçu du Portefeuille', privacy: 'Confidentialité', hide: 'Masquer', show: 'Afficher', nativeBalance: 'Solde Natif', notConnected: 'Non connecté',
    about: 'À propos', aboutTitle: 'À propos de LumaFi', aboutBody: 'LumaFi est un compagnon DeFi alimenté par IA pour l écosystème LitVM. Il aide les utilisateurs à comprendre les tokens, la liquidité, les échanges et les transactions à l aide de données on-chain vérifiées et d explications claires.',
    aiTitle: 'Assistant IA', aiSubtitle: 'Basé sur LitVM et vos données actuelles', aiEmpty: 'Posez des questions sur les tokens, devis ou concepts DeFi sur LitVM.', aiPlaceholder: 'Posez une question sur un devis, token ou concept DeFi...', aiSend: 'Envoyer', aiThinking: 'Réflexion...',
    swapTitle: 'Échange', swapSubtitle: 'Devis en direct et échange sur LitVM', connectWallet: 'Connectez votre portefeuille pour échanger.', switchNetwork: 'Passez à LitVM (Chain ID 4441).', loadingTokens: 'Chargement des tokens...', getQuote: 'Obtenir un Devis', quoteResult: 'Résultat du Devis', youPay: 'Vous payez :', youReceive: 'Vous recevez :', askAI: 'Demander à LumaFi IA à propos de ce devis', buildSwap: 'Construire la Transaction d Échange', readyConfirm: 'Prêt à Confirmer', minReceived: 'Minimum reçu :', approve: 'Approuver', confirming: 'Confirmation de l Échange...', confirmSwap: 'Confirmer l Échange', swapSuccess: 'Échange réussi !', viewExplorer: 'Voir sur l explorateur',
    tokenTitle: 'Intelligence des Tokens', searchTokens: 'Rechercher des tokens...', noTokens: 'Aucun token trouvé.', askAIToken: 'Demander IA', decimals: 'Décimales :', nativeLabel: 'Natif', erc20Label: 'ERC-20', nativeNoContract: 'zkLTC natif (pas d adresse de contrat)', copy: 'Copier', copied: 'Copié', explorer: 'Explorateur', priceUnavail: 'Prix : Indisponible · Liquidité : Indisponible · Volume : Indisponible',
  },
  zh: {
    copyright: '© 2026 LumaFi. 保留所有权利。', tagline: 'LitVM DeFi 伴侣', overview: '概览', tokens: '代币', liquidity: '流动性', swap: '兑换', assistant: 'AI 助手', activity: '活动', connect: '连接钱包', connected: '已连接',
    heroTitle: '您在 LitVM 上的智能 DeFi 伴侣', heroSub: '通过验证数据和 AI 解释理解代币、报价和交易。',
    statusWallet: '钱包', statusNetwork: '网络', statusData: '数据', correctNetwork: 'LitVM', wrongNetwork: '错误网络', live: '实时', offline: '离线',
    quickActions: '快速操作', swapDesc: '获取实时报价并兑换代币。', tokenDesc: '探索代币及其详情。', aiDesc: '询问报价、代币和交易。', open: '打开',
    walletOverview: '钱包概览', privacy: '隐私', hide: '隐藏', show: '显示', nativeBalance: '原生余额', notConnected: '未连接',
    about: '关于', aboutTitle: '关于 LumaFi', aboutBody: 'LumaFi 是 LitVM 生态系统的 AI 驱动 DeFi 伴侣。它帮助用户通过验证的链上数据和清晰的解释来理解代币、流动性、兑换和交易。',
    aiTitle: 'AI 助手', aiSubtitle: '基于 LitVM 和您当前的数据', aiEmpty: '询问关于 LitVM 上的代币、报价或 DeFi 概念。', aiPlaceholder: '询问报价、代币或 DeFi 概念...', aiSend: '发送', aiThinking: '思考中...',
    swapTitle: '兑换', swapSubtitle: 'LitVM 上的实时报价和兑换', connectWallet: '连接钱包以进行兑换。', switchNetwork: '切换到 LitVM（Chain ID 4441）。', loadingTokens: '加载代币中...', getQuote: '获取报价', quoteResult: '报价结果', youPay: '您支付：', youReceive: '您收到：', askAI: '向 LumaFi AI 询问此报价', buildSwap: '构建兑换交易', readyConfirm: '准备确认', minReceived: '最低收到：', approve: '批准', confirming: '确认兑换中...', confirmSwap: '确认兑换', swapSuccess: '兑换成功！', viewExplorer: '在浏览器中查看',
    tokenTitle: '代币智能', searchTokens: '搜索代币...', noTokens: '未找到代币。', askAIToken: '询问 AI', decimals: '小数位：', nativeLabel: '原生', erc20Label: 'ERC-20', nativeNoContract: '原生 zkLTC（无合约地址）', copy: '复制', copied: '已复制', explorer: '浏览器', priceUnavail: '价格：不可用 · 流动性：不可用 · 交易量：不可用',
  },
  ko: {
    copyright: '© 2026 LumaFi. 모든 권리 보유.', tagline: 'LitVM DeFi 동반자', overview: '개요', tokens: '토큰', liquidity: '유동성', swap: '스왑', assistant: 'AI 어시스턴트', activity: '활동', connect: '지갑 연결', connected: '연결됨',
    heroTitle: 'LitVM의 지능형 DeFi 동반자', heroSub: '검증된 데이터와 AI 설명으로 토큰, 견적 및 트랜잭션을 이해하세요.',
    statusWallet: '지갑', statusNetwork: '네트워크', statusData: '데이터', correctNetwork: 'LitVM', wrongNetwork: '잘못된 네트워크', live: '실시간', offline: '오프라인',
    quickActions: '빠른 작업', swapDesc: '실시간 견적을 받고 토큰을 스왑하세요.', tokenDesc: '토큰과 세부 정보를 탐색하세요.', aiDesc: '견적, 토큰 및 트랜잭션에 대해 질문하세요.', open: '열기',
    walletOverview: '지갑 개요', privacy: '개인정보', hide: '숨기기', show: '표시', nativeBalance: '네이티브 잔액', notConnected: '연결되지 않음',
    about: '소개', aboutTitle: 'LumaFi 소개', aboutBody: 'LumaFi는 LitVM 생태계를 위한 AI 기반 DeFi 동반자입니다. 검증된 온체인 데이터와 명확한 설명을 사용하여 사용자가 토큰, 유동성, 스왑 및 트랜잭션을 이해하도록 돕습니다.',
    aiTitle: 'AI 어시스턴트', aiSubtitle: 'LitVM 및 현재 데이터 기반', aiEmpty: 'LitVM의 토큰, 견적 또는 DeFi 개념에 대해 질문하세요.', aiPlaceholder: '견적, 토큰 또는 DeFi 개념에 대해 질문...', aiSend: '보내기', aiThinking: '생각 중...',
    swapTitle: '스왑', swapSubtitle: 'LitVM에서 실시간 견적 및 스왑', connectWallet: '스왑하려면 지갑을 연결하세요.', switchNetwork: 'LitVM으로 전환 (Chain ID 4441).', loadingTokens: '토큰 로딩 중...', getQuote: '견적 받기', quoteResult: '견적 결과', youPay: '지불:', youReceive: '받음:', askAI: '이 견적에 대해 LumaFi AI에게 물어보기', buildSwap: '스왑 트랜잭션 구축', readyConfirm: '확인 준비됨', minReceived: '최소 수령:', approve: '승인', confirming: '스왑 확인 중...', confirmSwap: '스왑 확인', swapSuccess: '스왑 성공!', viewExplorer: '탐색기에서 보기',
    tokenTitle: '토큰 인텔리전스', searchTokens: '토큰 검색...', noTokens: '토큰을 찾을 수 없습니다.', askAIToken: 'AI에게 물어보기', decimals: '소수점:', nativeLabel: '네이티브', erc20Label: 'ERC-20', nativeNoContract: '네이티브 zkLTC (컨트랙트 주소 없음)', copy: '복사', copied: '복사됨', explorer: '탐색기', priceUnavail: '가격: 사용 불가 · 유동성: 사용 불가 · 거래량: 사용 불가',
  },
  ja: {
    copyright: '© 2026 LumaFi. 全著作権所有。', tagline: 'LitVM DeFi コンパニオン', overview: '概要', tokens: 'トークン', liquidity: '流動性', swap: 'スワップ', assistant: 'AIアシスタント', activity: 'アクティビティ', connect: 'ウォレット接続', connected: '接続済み',
    heroTitle: 'LitVMのインテリジェントDeFiコンパニオン', heroSub: '検証済みデータとAI説明でトークン、見積もり、トランザクションを理解しましょう。',
    statusWallet: 'ウォレット', statusNetwork: 'ネットワーク', statusData: 'データ', correctNetwork: 'LitVM', wrongNetwork: '間違ったネットワーク', live: 'ライブ', offline: 'オフライン',
    quickActions: 'クイックアクション', swapDesc: 'ライブ見積もりを取得してトークンをスワップ。', tokenDesc: 'トークンとその詳細を探索。', aiDesc: '見積もり、トークン、トランザクションについて質問。', open: '開く',
    walletOverview: 'ウォレット概要', privacy: 'プライバシー', hide: '非表示', show: '表示', nativeBalance: 'ネイティブ残高', notConnected: '未接続',
    about: 'について', aboutTitle: 'LumaFiについて', aboutBody: 'LumaFiはLitVMエコシステム向けのAI搭載DeFiコンパニオンです。検証済みのオンチェーンデータと明確な説明を使用して、ユーザーがトークン、流動性、スワップ、トランザクションを理解するのを支援します。',
    aiTitle: 'AIアシスタント', aiSubtitle: 'LitVMと現在のデータに基づく', aiEmpty: 'LitVM上のトークン、見積もり、DeFi概念について質問してください。', aiPlaceholder: '見積もり、トークン、DeFi概念について質問...', aiSend: '送信', aiThinking: '考え中...',
    swapTitle: 'スワップ', swapSubtitle: 'LitVMでのライブ見積もりとスワップ', connectWallet: 'スワップするにはウォレットを接続してください。', switchNetwork: 'LitVMに切り替える（Chain ID 4441）。', loadingTokens: 'トークン読み込み中...', getQuote: '見積もりを取得', quoteResult: '見積もり結果', youPay: '支払い:', youReceive: '受け取り:', askAI: 'この見積もりについてLumaFi AIに尋ねる', buildSwap: 'スワップトランザクションを構築', readyConfirm: '確認準備完了', minReceived: '最小受取額:', approve: '承認', confirming: 'スワップ確認中...', confirmSwap: 'スワップを確認', swapSuccess: 'スワップ成功！', viewExplorer: 'エクスプローラーで表示',
    tokenTitle: 'トークンインテリジェンス', searchTokens: 'トークンを検索...', noTokens: 'トークンが見つかりません。', askAIToken: 'AIに尋ねる', decimals: '小数点:', nativeLabel: 'ネイティブ', erc20Label: 'ERC-20', nativeNoContract: 'ネイティブ zkLTC（コントラクトアドレスなし）', copy: 'コピー', copied: 'コピーしました', explorer: 'エクスプローラー', priceUnavail: '価格：利用不可 · 流動性：利用不可 · 出来高：利用不可',
  },
}

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: T }>({ lang: 'en', setLang: () => {}, t: translations.en })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  return <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>{children}</LanguageContext.Provider>
}

export function useLanguage() { return useContext(LanguageContext) }
export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()
  return (
    <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="bg-[#0F1629] border border-cyan-500/30 text-cyan-400 text-xs rounded px-2 py-1">
      <option value="en">EN</option>
      <option value="es">ES</option>
      <option value="fr">FR</option>
      <option value="zh">中文</option>
      <option value="ko">한국어</option>
      <option value="ja">日本語</option>
    </select>
  )
}
