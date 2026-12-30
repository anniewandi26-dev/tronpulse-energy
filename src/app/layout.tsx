import type { Metadata } from "next";
import { AppProvider } from "@/context/AppContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WalletModal } from "@/components/wallet/WalletModal";
import "./globals.css";

export const metadata: Metadata = {
  title: "TronPulse Energy · TRON 能量租赁",
  description:
    "机构级 TRON 能量租赁基础设施。无需质押 TRX，链上可核验的 Energy 委托，帮助降低 TRC20 转账成本。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-canvas font-sans text-navy antialiased">
        <AppProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WalletModal />
        </AppProvider>
      </body>
    </html>
  );
}
