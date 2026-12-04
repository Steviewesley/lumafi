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
  swapTitle: string
  swapSubtitle: string
  connectWallet: string
  switchNetwork: string
  loadingTokens: string
  getQuote: string
  quoteResult: string
  youPay: string
  youReceive: string
  askAI: string
  buildSwap: string
  readyConfirm: string
  minReceived: string
  approve: string
  confirming: string
  confirmSwap: string
  swapSuccess: string
  viewExplorer: string
  tokenTitle: string
  searchTokens: string
  loadingTokens: string
  noTokens: string
  askAIToken: string
  decimals: string
  nativeLabel: string
  erc20Label: string
  nativeNoContract: string
  copy: string
  copied: string
  explorer: string
  priceUnavail: string
}> = {
  en: { copyright: '© 2026 LumaFi', tagline: 'DeFi on LitVM', overview: 'Overview', tokens: 'Tokens', liquidity: 'Liquidity', swap: 'Swap', assistant: 'AI Assistant', activity: 'Activity', connect: 'Connect Wallet', connected: 'Connected', heroTitle: 'DeFi, made clearer.', heroSubtitle: 'Your Intelligent DeFi Companion on LitVM', heroDesc: 'Live token data, swap quotes, and AI explanations grounded in actual blockchain information.', startSwap: 'Start Swap', exploreTokens: 'Explore Tokens', wallet: 'Wallet', notConnected: 'Not connected', balance: 'Balance', network: 'Network', wrongNetwork: 'Wrong network', quickSwap: 'Swap', quickSwapDesc: 'Get a live quote and review the transaction before signing.', tokenIntel: 'Token Intelligence', tokenIntelDesc: 'Browse live tokens and ask the AI about any of them.', aiAssist: 'AI Assistant', aiAssistDesc: 'Explain quotes, tokens, and transactions using real data.', aiTitle: 'AI Assistant', aiSubtitle: 'Grounded in LitVM and your current data', aiEmpty: 'Ask about tokens, quotes, or DeFi concepts on LitVM.', aiPlaceholder: 'Ask about a quote, token, or DeFi concept...', aiSend: 'Send', aiThinking: 'Thinking...', swapTitle: 'Swap', swapSubtitle: 'Live quote and swap on LitVM', connectWallet: 'Connect your wallet to swap.', switchNetwork: 'Switch to LitVM (Chain ID 4441).', loadingTokens: 'Loading tokens...', getQuote: 'Get Quote', quoteResult: 'Quote Result', youPay: 'You pay:', youReceive: 'You receive:', askAI: 'Ask LumaFi AI about this quote', buildSwap: 'Build Swap Transaction', readyConfirm: 'Ready to Confirm', minReceived: 'Minimum received:', approve: 'Approve', confirming: 'Confirming Swap...', confirmSwap: 'Confirm Swap', swapSuccess: 'Swap successful!', viewExplorer: 'View on explorer', tokenTitle: 'Token Intelligence', searchTokens: 'Search tokens...', loadingTokens: 'Loading tokens...', noTokens: 'No tokens found.', askAIToken: 'Ask AI', decimals: 'Decimals:', nativeLabel: 'Native', erc20Label: 'ERC-20', nativeNoContract: 'Native zkLTC (no contract address)', copy: 'Copy', copied: 'Copied', explorer: 'Explorer', priceUnavail: 'Price: Unavailable · Liquidity: Unavailable · Volume: Unavailable' },
  es: { copyright: '© 2026 LumaFi', tagline: 'DeFi en LitVM', overview: 'Resumen', tokens: 'Tokens', liquidity: 'Liquidez', swap: 'Intercambio', assistant: 'Asistente IA', activity: 'Actividad', connect: 'Conectar Wallet', connected: 'Conectado', heroTitle: 'DeFi, más claro.', heroSubtitle: 'Tu Compañero Inteligente de DeFi en LitVM', heroDesc: 'Datos de tokens en vivo, cotizaciones de intercambio y explicaciones de IA basadas en información real de blockchain.', startSwap: 'Iniciar Intercambio', exploreTokens: 'Explorar Tokens', wallet: 'Wallet', notConnected: 'No conectado', balance: 'Saldo', network: 'Red', wrongNetwork: 'Red incorrecta', quickSwap: 'Intercambio', quickSwapDesc: 'Obtén una cotización en vivo y revisa la transacción antes de firmar.', tokenIntel: 'Inteligencia de Tokens', tokenIntelDesc: 'Explora tokens en vivo y pregunta a la IA sobre cualquiera de ellos.', aiAssist: 'Asistente IA', aiAssistDesc: 'Explica cotizaciones, tokens y transacciones usando datos reales.', aiTitle: 'Asistente IA', aiSubtitle: 'Basado en LitVM y tus datos actuales', aiEmpty: 'Pregunta sobre tokens, cotizaciones o conceptos DeFi en LitVM.', aiPlaceholder: 'Pregunta sobre una cotización, token o concepto DeFi...', aiSend: 'Enviar', aiThinking: 'Pensando...', swapTitle: 'Intercambio', swapSubtitle: 'Cotización en vivo e intercambio en LitVM', connectWallet: 'Conecta tu wallet para intercambiar.', switchNetwork: 'Cambia a LitVM (Chain ID 4441).', loadingTokens: 'Cargando tokens...', getQuote: 'Obtener Cotización', quoteResult: 'Resultado de Cotización', youPay: 'Pagas:', youReceive: 'Recibes:', askAI: 'Preguntar a LumaFi IA sobre esta cotización', buildSwap: 'Construir Transacción de Intercambio', readyConfirm: 'Listo para Confirmar', minReceived: 'Mínimo recibido:', approve: 'Aprobar', confirming: 'Confirmando Intercambio...', confirmSwap: 'Confirmar Intercambio', swapSuccess: '¡Intercambio exitoso!', viewExplorer: 'Ver en explorador', tokenTitle: 'Inteligencia de Tokens', searchTokens: 'Buscar tokens...', loadingTokens: 'Cargando tokens...', noTokens: 'No se encontraron tokens.', askAIToken: 'Preguntar IA', decimals: 'Decimales:', nativeLabel: 'Nativo', erc20Label: 'ERC-20', nativeNoContract: 'zkLTC nativo (sin dirección de contrato)', copy: 'Copiar', copied: 'Copiado', explorer: 'Explorador', priceUnavail: 'Precio: No disponible · Liquidez: No disponible · Volumen: No disponible' },
  fr: { copyright: '© 2026 LumaFi', tagline: 'DeFi sur LitVM', overview: 'Aperçu', tokens: 'Jetons', liquidity: 'Liquidité', swap: 'Échange', assistant: 'Assistant IA', activity: 'Activité', connect: 'Connecter Wallet', connected: 'Connecté', heroTitle: 'DeFi, plus clair.', heroSubtitle: 'Votre Compagnon DeFi Intelligent sur LitVM', heroDesc: 'Données de tokens en direct, devis d\'échange et explications IA basées sur des informations blockchain réelles.', startSwap: 'Commencer l\'Échange', exploreTokens: 'Explorer les Tokens', wallet: 'Portefeuille', notConnected: 'Non connecté', balance: 'Solde', network: 'Réseau', wrongNetwork: 'Mauvais réseau', quickSwap: 'Échange', quickSwapDesc: 'Obtenez un devis en direct et examinez la transaction avant de signer.', tokenIntel: 'Intelligence des Tokens', tokenIntelDesc: 'Parcourez les tokens en direct et interrogez l\'IA à leur sujet.', aiAssist: 'Assistant IA', aiAssistDesc: 'Expliquez les devis, tokens et transactions avec des données réelles.', aiTitle: 'Assistant IA', aiSubtitle: 'Basé sur LitVM et vos données actuelles', aiEmpty: 'Posez des questions sur les tokens, devis ou concepts DeFi sur LitVM.', aiPlaceholder: 'Posez une question sur un devis, token ou concept DeFi...', aiSend: 'Envoyer', aiThinking: 'Réflexion...', swapTitle: 'Échange', swapSubtitle: 'Devis en direct et échange sur LitVM', connectWallet: 'Connectez votre portefeuille pour échanger.', switchNetwork: 'Passez à LitVM (Chain ID 4441).', loadingTokens: 'Chargement des tokens...', getQuote: 'Obtenir un Devis', quoteResult: 'Résultat du Devis', youPay: 'Vous payez :', youReceive: 'Vous recevez :', askAI: 'Demander à LumaFi IA à propos de ce devis', buildSwap: 'Construire la Transaction d\'Échange', readyConfirm: 'Prêt à Confirmer', minReceived: 'Minimum reçu :', approve: 'Approuver', confirming: 'Confirmation de l\'Échange...', confirmSwap: 'Confirmer l\'Échange', swapSuccess: 'Échange réussi !', viewExplorer: 'Voir sur l\'explorateur', tokenTitle: 'Intelligence des Tokens', searchTokens: 'Rechercher des tokens...', loadingTokens: 'Chargement des tokens...', noTokens: 'Aucun token trouvé.', askAIToken: 'Demander IA', decimals: 'Décimales :', nativeLabel: 'Natif', erc20Label: 'ERC-20', nativeNoContract: 'zkLTC natif (pas d\'adresse de contrat)', copy: 'Copier', copied: 'Copié', explorer: 'Explorateur', priceUnavail: 'Prix : Indisponible · Liquidité : Indisponible · Volume : Indisponible' },
  zh: { copyright: '© 2026 LumaFi', tagline: 'LitVM 上的 DeFi', overview: '概览', tokens: '代币', liquidity: '流动性', swap: '兑换', assistant: 'AI 助手', activity: '活动', connect: '连接钱包', connected: '已连接', heroTitle: 'DeFi，更清晰。', heroSubtitle: '您在 LitVM 上的智能 DeFi 伙伴', heroDesc: '实时代币数据、兑换报价和基于真实区块链信息的 AI 解释。', startSwap: '开始兑换', exploreTokens: '探索代币', wallet: '钱包', notConnected: '未连接', balance: '余额', network: '网络', wrongNetwork: '错误网络', quickSwap: '兑换', quickSwapDesc: '获取实时报价并在签名前审查交易。', tokenIntel: '代币智能', tokenIntelDesc: '浏览实时代币并向 AI 询问任何代币。', aiAssist: 'AI 助手', aiAssistDesc: '使用真实数据解释报价、代币和交易。', aiTitle: 'AI 助手', aiSubtitle: '基于 LitVM 和您当前的数据', aiEmpty: '询问关于 LitVM 上的代币、报价或 DeFi 概念。', aiPlaceholder: '询问报价、代币或 DeFi 概念...', aiSend: '发送', aiThinking: '思考中...', swapTitle: '兑换', swapSubtitle: 'LitVM 上的实时报价和兑换', connectWallet: '连接钱包以进行兑换。', switchNetwork: '切换到 LitVM（Chain ID 4441）。', loadingTokens: '加载代币中...', getQuote: '获取报价', quoteResult: '报价结果', youPay: '您支付：', youReceive: '您收到：', askAI: '向 LumaFi AI 询问此报价', buildSwap: '构建兑换交易', readyConfirm: '准备确认', minReceived: '最低收到：', approve: '批准', confirming: '确认兑换中...', confirmSwap: '确认兑换', swapSuccess: '兑换成功！', viewExplorer: '在浏览器中查看', tokenTitle: '代币智能', searchTokens: '搜索代币...', loadingTokens: '加载代币中...', noTokens: '未找到代币。', askAIToken: '询问 AI', decimals: '小数位：', nativeLabel: '原生', erc20Label: 'ERC-20', nativeNoContract: '原生 zkLTC（无合约地址）', copy: '复制', copied: '已复制', explorer: '浏览器', priceUnavail: '价格：不可用 · 流动性：不可用 · 交易量：不可用' },
  ko: { copyright: '© 2026 LumaFi', tagline: 'LitVM의 DeFi', overview: '개요', tokens: '토큰', liquidity: '유동성', swap: '스왑', assistant: 'AI 어시스턴트', activity: '활동', connect: '지갑 연결', connected: '연결됨', heroTitle: 'DeFi, 더 명확하게.', heroSubtitle: 'LitVM의 지능형 DeFi 동반자', heroDesc: '실시간 토큰 데이터, 스왑 견적 및 실제 블록체인 정보에 기반한 AI 설명.', startSwap: '스왑 시작', exploreTokens: '토큰 탐색', wallet: '지갑', notConnected: '연결되지 않음', balance: '잔액', network: '네트워크', wrongNetwork: '잘못된 네트워크', quickSwap: '스왑', quickSwapDesc: '실시간 견적을 받고 서명 전에 트랜잭션을 검토하세요.', tokenIntel: '토큰 인텔리전스', tokenIntelDesc: '실시간 토큰을 탐색하고 AI에게 물어보세요.', aiAssist: 'AI 어시스턴트', aiAssistDesc: '실제 데이터를 사용하여 견적, 토큰 및 트랜잭션을 설명합니다.', aiTitle: 'AI 어시스턴트', aiSubtitle: 'LitVM 및 현재 데이터 기반', aiEmpty: 'LitVM의 토큰, 견적 또는 DeFi 개념에 대해 질문하세요.', aiPlaceholder: '견적, 토큰 또는 DeFi 개념에 대해 질문...', aiSend: '보내기', aiThinking: '생각 중...', swapTitle: '스왑', swapSubtitle: 'LitVM에서 실시간 견적 및 스왑', connectWallet: '스왑하려면 지갑을 연결하세요.', switchNetwork: 'LitVM으로 전환 (Chain ID 4441).', loadingTokens: '토큰 로딩 중...', getQuote: '견적 받기', quoteResult: '견적 결과', youPay: '지불:', youReceive: '받음:', askAI: '이 견적에 대해 LumaFi AI에게 물어보기', buildSwap: '스왑 트랜잭션 구축', readyConfirm: '확인 준비됨', minReceived: '최소 수령:', approve: '승인', confirming: '스왑 확인 중...', confirmSwap: '스왑 확인', swapSuccess: '스왑 성공!', viewExplorer: '탐색기에서 보기', tokenTitle: '토큰 인텔리전스', searchTokens: '토큰 검색...', loadingTokens: '토큰 로딩 중...', noTokens: '토큰을 찾을 수 없습니다.', askAIToken: 'AI에게 물어보기', decimals: '소수점:', nativeLabel: '네이티브', erc20Label: 'ERC-20', nativeNoContract: '네이티브 zkLTC (컨트랙트 주소 없음)', copy: '복사', copied: '복사됨', explorer: '탐색기', priceUnavail: '가격: 사용 불가 · 유동성: 사용 불가 · 거래량: 사용 불가' },
  ja: { copyright: '© 2026 LumaFi', tagline: 'LitVM上のDeFi', overview: '概要', tokens: 'トークン', liquidity: '流動性', swap: 'スワップ', assistant: 'AIアシスタント', activity: 'アクティビティ', connect: 'ウォレット接続', connected: '接続済み', heroTitle: 'DeFiをより明確に。', heroSubtitle: 'LitVM上のインテリジェントなDeFiコンパニオン', heroDesc: 'ライブトークンデータ、スワップ見積もり、実際のブロックチェーン情報に基づくAI説明。', startSwap: 'スワップを開始', exploreTokens: 'トークンを探索', wallet: 'ウォレット', notConnected: '未接続', balance: '残高', network: 'ネットワーク', wrongNetwork: '間違ったネットワーク', quickSwap: 'スワップ', quickSwapDesc: 'ライブ見積もりを取得し、署名前にトランザクションを確認します。', tokenIntel: 'トークンインテリジェンス', tokenIntelDesc: 'ライブトークンを閲覧し、AIに質問します。', aiAssist: 'AIアシスタント', aiAssistDesc: '実際のデータを使用して見積もり、トークン、トランザクションを説明します。', aiTitle: 'AIアシスタント', aiSubtitle: 'LitVMと現在のデータに基づく', aiEmpty: 'LitVM上のトークン、見積もり、DeFi概念について質問してください。', aiPlaceholder: '見積もり、トークン、DeFi概念について質問...', aiSend: '送信', aiThinking: '考え中...', swapTitle: 'スワップ', swapSubtitle: 'LitVMでのライブ見積もりとスワップ', connectWallet: 'スワップするにはウォレットを接続してください。', switchNetwork: 'LitVMに切り替える（Chain ID 4441）。', loadingTokens: 'トークン読み込み中...', getQuote: '見積もりを取得', quoteResult: '見積もり結果', youPay: '支払い:', youReceive: '受け取り:', askAI: 'この見積もりについてLumaFi AIに尋ねる', buildSwap: 'スワップトランザクションを構築', readyConfirm: '確認準備完了', minReceived: '最小受取額:', approve: '承認', confirming: 'スワップ確認中...', confirmSwap: 'スワップを確認', swapSuccess: 'スワップ成功！', viewExplorer: 'エクスプローラーで表示', tokenTitle: 'トークンインテリジェンス', searchTokens: 'トークンを検索...', loadingTokens: 'トークン読み込み中...', noTokens: 'トークンが見つかりません。', askAIToken: 'AIに尋ねる', decimals: '小数点:', nativeLabel: 'ネイティブ', erc20Label: 'ERC-20', nativeNoContract: 'ネイティブ zkLTC（コントラクトアドレスなし）', copy: 'コピー', copied: 'コピーしました', explorer: 'エクスプローラー', priceUnavail: '価格：利用不可 · 流動性：利用不可 · 出来高：利用不可' },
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
