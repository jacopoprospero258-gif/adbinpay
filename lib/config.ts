export const siteConfig = {
  name: "AdbinPay",
  domain: "https://adbinpay.com",
  supportEmail: "support@adbinpay.com",
  telegramUrl: "https://t.me/Adbinpay",
  whatsappUrl: "https://wa.me/19453986602",
  enableCardGateway: false,
  defaultTopupFeePercent: 7.5,
} as const

export type SiteConfig = typeof siteConfig
