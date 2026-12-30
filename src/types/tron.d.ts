export {};

declare global {
  interface Window {
    tronLink?: {
      ready?: boolean;
      request: (args: { method: string; params?: unknown }) => Promise<{ code?: number; message?: string } | unknown>;
      tronWeb?: {
        defaultAddress?: { base58?: string | false };
      };
    };
    tronWeb?: {
      defaultAddress?: { base58?: string | false };
      ready?: boolean;
    };
  }
}
