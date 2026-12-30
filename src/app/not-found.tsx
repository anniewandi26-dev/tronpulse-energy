import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-semibold text-crimson">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-navy">页面不存在 / Page not found</h1>
      <p className="mt-3 text-slate-600">请返回首页，或通过导航进入计算器、价格与文档页面。</p>
      <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-xl bg-accent px-5 text-sm font-semibold text-white">
        返回首页
      </Link>
    </section>
  );
}
