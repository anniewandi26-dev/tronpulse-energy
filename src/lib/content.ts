import type { Locale } from "./i18n";
import { RENTAL_SUN_PER_ENERGY } from "./energy";

export const FAQ_ITEMS: Record<Locale, { q: string; a: string }[]> = {
  zh: [
    {
      q: "为什么租赁能量能节省约 80% 的 USDT 转账成本？",
      a: "一笔标准 TRC20 USDT 转账大约消耗 65,000 Energy。若地址中 Energy 不足，网络会按约 210 SUN/Energy 燃烧 TRX，单笔大约 13.65 TRX，另加少量带宽。向资源池租用同等 Energy 时，您支付的是租赁费而不是全额燃烧费，因此常见节省幅度在 70%–80%。",
    },
    {
      q: "需要把 TRX 或 USDT 转到平台地址吗？",
      a: "正规能量租赁只需要您支付租赁费用，并将 Energy 委托到您指定的地址。平台不应要求您提供助记词或私钥，也不应要求将全部资产转入不明合约。演示环境不会发起真实扣款。",
    },
    {
      q: "到账后如何核验？",
      a: "打开 TRONSCAN，查询接收地址的 Resources / Account 页面，或检索对应的 Delegate Resource 交易。Energy 余额与委托到期时间应与订单一致。",
    },
    {
      q: "Energy 会过期吗？",
      a: "会。租赁 Energy 在约定时长结束后回收。请在有效期内完成转账。若地址仍需继续转账，可续租或再次下单。",
    },
    {
      q: "首次给新地址转 USDT 为什么更贵？",
      a: "若收款地址尚未持有该 TRC20 代币，合约需要额外写入存储，Energy 消耗通常升至约 131,000。计算器可切换这两种情形。",
    },
    {
      q: "API 适合哪些系统？",
      a: "适合需要批量询价与自动补能的热钱包、支付通道和清算系统。接口包括询价、创建订单、查询到账状态与回调通知。",
    },
  ],
  en: [
    {
      q: "Why can rented energy save about 80% on USDT transfers?",
      a: "A standard TRC20 USDT transfer consumes about 65,000 Energy. If the address lacks Energy, the network burns TRX at roughly 210 SUN per Energy, about 13.65 TRX plus a small bandwidth fee. Renting the same Energy from a pool replaces that full burn with a rental fee, commonly saving 70%–80%.",
    },
    {
      q: "Do I need to send TRX or USDT to a platform address?",
      a: "A legitimate rental charges a fee and delegates Energy to the address you specify. The platform should never ask for a seed phrase or private key, and should not require you to deposit all assets into an unknown contract. This demo does not collect funds.",
    },
    {
      q: "How do I verify delivery?",
      a: "Open TRONSCAN, inspect the receiving address resources, or look up the Delegate Resource transaction. Energy balance and expiry should match the order.",
    },
    {
      q: "Does rented Energy expire?",
      a: "Yes. Delegated Energy is reclaimed when the rental window ends. Complete transfers during the valid period, or renew if you need more capacity.",
    },
    {
      q: "Why is the first transfer to a new address more expensive?",
      a: "If the recipient does not yet hold that TRC20 token, the contract writes extra storage and Energy use typically rises to about 131,000. The calculator can switch between both cases.",
    },
    {
      q: "Which systems is the API for?",
      a: "Hot wallets, payment rails, and clearing systems that need automated quoting and top-ups. Endpoints cover quotes, order creation, delivery status, and callbacks.",
    },
  ],
  ja: [],
  ko: [],
  es: [],
};

FAQ_ITEMS.ja = FAQ_ITEMS.en;
FAQ_ITEMS.ko = FAQ_ITEMS.en;
FAQ_ITEMS.es = FAQ_ITEMS.en;

export const PRICE_ROWS = [
  { duration: "1h" as const, sun: RENTAL_SUN_PER_ENERGY["1h"], exampleEnergy: 65000, noteZh: "适合即时单笔或短时批量转账", noteEn: "Best for immediate or short batch transfers" },
  { duration: "1d" as const, sun: RENTAL_SUN_PER_ENERGY["1d"], exampleEnergy: 65000, noteZh: "适合日内多次出金与归集", noteEn: "Suited to intraday withdrawals and sweeps" },
  { duration: "3d" as const, sun: RENTAL_SUN_PER_ENERGY["3d"], exampleEnergy: 65000, noteZh: "适合运营地址的短周期备付", noteEn: "For short operating windows on treasury addresses" },
];

export const PARTNERS = [
  { name: "Payment rails", zh: "支付通道" },
  { name: "Custody desks", zh: "托管柜台" },
  { name: "OTC desks", zh: "OTC 柜台" },
  { name: "Wallet apps", zh: "钱包应用" },
  { name: "Market makers", zh: "做市团队" },
  { name: "Treasury ops", zh: "资金运营" },
];
