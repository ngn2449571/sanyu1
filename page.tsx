import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Building2, Phone, Truck, Package, Shield } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:h-20 sm:px-6 lg:px-12">
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white sm:h-10 sm:w-10">
              <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <span className="font-sans text-base font-bold text-gray-900 sm:text-xl">株式会社山友</span>
          </Link>

          {/* スマホでも表示されるナビ */}
          <nav className="flex items-center gap-4 text-sm sm:gap-6 md:text-base lg:gap-10">
            <Link
              href="#services"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              事業内容
            </Link>
            <Link
              href="#company"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              会社概要
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              お問い合わせ
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden sm:h-[80vh] sm:min-h-[600px] lg:h-[85vh]">
        <img
          src="/images/gemini-generated-image-n9t2aen9t2aen9t2.jpeg"
          alt="未来を見据える"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] sm:object-[60%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-screen-2xl items-center px-4 sm:px-6 lg:px-12">
          <div className="max-w-4xl">
            {/* 見出し：スマホだけ小さめ＆2行固定 */}
            <h1 className="mb-4 font-sans font-black text-white text-balance sm:mb-8">
              <span className="block text-xl leading-snug sm:text-5xl sm:leading-tight lg:text-7xl">
                その街の「当たり前」を、
              </span>
              <span className="block text-xl leading-snug sm:text-5xl sm:leading-tight lg:text-7xl">
                確かな輸送で支える。
              </span>
            </h1>

            <p className="mb-8 text-sm font-normal leading-relaxed text-white/95 text-pretty sm:mb-10 sm:text-lg sm:leading-relaxed lg:text-2xl">
              株式会社山友は、地域に根差した一般貨物自動車運送事業者を目指し、
              <br className="hidden sm:block" />
              日々の暮らしやビジネスの「当たり前」をお届けします。
            </p>
            <Button
              asChild
              size="lg"
              className="h-12 bg-blue-600 px-6 text-sm hover:bg-blue-700 sm:h-14 sm:px-10 sm:text-base"
            >
              <Link href="#contact">
                お問い合わせ
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Service */}
      <section
        id="services"
        className="scroll-mt-24 bg-white py-16 sm:py-24 lg:py-40"
      >
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-12">
          <div className="mb-16 sm:mb-24 lg:mb-32">
            <h2 className="mb-4 font-sans text-4xl font-bold tracking-tight text-blue-600 sm:mb-6 sm:text-6xl lg:text-8xl">
              Service
            </h2>
            <p className="mt-4 text-lg text-gray-600 sm:mt-8 sm:text-2xl lg:text-3xl">
              お客様の物流を支える確かなサービス
            </p>
          </div>
          <div className="grid gap-8 sm:gap-12 md:grid-cols-3">
            <div className="flex flex-col items-start">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 sm:mb-6 sm:h-16 sm:w-16">
                <Truck className="h-6 w-6 text-white sm:h-8 sm:w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">一般貨物自動車運送事業</h3>
            </div>
            <div className="flex flex-col items-start">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 sm:mb-6 sm:h-16 sm:w-16">
                <Package className="h-6 w-6 text-white sm:h-8 sm:w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">一般貨物自動車利用運送事業</h3>
            </div>
            <div className="flex flex-col items-start">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 sm:mb-6 sm:h-16 sm:w-16">
                <Shield className="h-6 w-6 text-white sm:h-8 sm:w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">付帯事業</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Company */}
      <section
        id="company"
        className="scroll-mt-24 border-t bg-gray-50 py-16 sm:py-24 lg:py-40"
      >
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-12">
          <div className="mb-16 sm:mb-24 lg:mb-32">
            <h2 className="mb-4 font-sans text-4xl font-bold tracking-tight text-blue-600 sm:mb-6 sm:text-6xl lg:text-8xl">
              Company
            </h2>
            <p className="mt-4 text-lg text-gray-600 sm:mt-8 sm:text-2xl lg:text-3xl">
              株式会社山友について
            </p>
          </div>
          <div className="mx-auto max-w-5xl">
            <dl className="space-y-10 sm:space-y-16">
              <div className="grid gap-3 sm:grid-cols-5 sm:gap-6">
                <dt className="text-sm font-semibold text-gray-500 sm:text-base">会社名</dt>
                <dd className="text-xl font-medium text-gray-900 sm:col-span-4 sm:text-2xl">株式会社山友</dd>
              </div>
              <div className="grid gap-3 border-t pt-10 sm:grid-cols-5 sm:gap-6 sm:pt-16">
                <dt className="text-sm font-semibold text-gray-500 sm:text-base">代表取締役</dt>
                <dd className="text-xl font-medium text-gray-900 sm:col-span-4 sm:text-2xl">金子 紀吉</dd>
              </div>
              <div className="grid gap-3 border-t pt-10 sm:grid-cols-5 sm:gap-6 sm:pt-16">
                <dt className="text-sm font-semibold text-gray-500 sm:text-base">本店所在地</dt>
                <dd className="text-xl font-medium text-gray-900 sm:col-span-4 sm:text-2xl">
                  長野県中野市大字三ツ和 1079番地1
                </dd>
              </div>
              <div className="grid gap-3 border-t pt-10 sm:grid-cols-5 sm:gap-6 sm:pt-16">
                <dt className="text-sm font-semibold text-gray-500 sm:text-base">連絡先</dt>
                <dd className="text-xl font-medium sm:col-span-4 sm:text-2xl">
                  <a href="tel:090-3148-2313" className="text-blue-600 hover:underline">
                    090-3148-2313
                  </a>
                </dd>
              </div>
              <div className="grid gap-3 border-t pt-10 sm:grid-cols-5 sm:gap-6 sm:pt-16">
                <dt className="text-sm font-semibold text-gray-500 sm:text-base">事業内容</dt>
                <dd className="sm:col-span-4">
                  <ol className="space-y-3 sm:space-y-4">
                    <li className="flex gap-3 text-lg sm:gap-4 sm:text-xl">
                      <span className="font-semibold text-blue-600">1.</span>
                      <span className="text-gray-900">一般貨物自動車運送事業</span>
                    </li>
                    <li className="flex gap-3 text-lg sm:gap-4 sm:text-xl">
                      <span className="font-semibold text-blue-600">2.</span>
                      <span className="text-gray-900">一般貨物自動車利用運送事業</span>
                    </li>
                    <li className="flex gap-3 text-lg sm:gap-4 sm:text-xl">
                      <span className="font-semibold text-blue-600">3.</span>
                      <span className="text-gray-900">前各号に付帯する一切の事業</span>
                    </li>
                  </ol>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-24 border-t bg-white py-16 sm:py-24 lg:py-40"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 sm:mb-24">
            <h2 className="mb-4 font-sans text-4xl font-bold tracking-tight text-blue-600 sm:mb-6 sm:text-6xl lg:text-8xl">
              Contact
            </h2>
            <p className="mt-4 text-lg text-gray-600 sm:mt-8 sm:text-2xl lg:text-3xl">
              運送に関するご相談は、お気軽にお問い合わせください。
            </p>
          </div>
          <div className="mb-12 sm:mb-20">
            <ContactForm />
          </div>
          <div>
            <div className="rounded-3xl border-2 bg-gray-50 p-8 text-center sm:p-12 lg:p-16">
              <p className="mb-4 text-sm font-medium text-gray-500 sm:mb-6 sm:text-base">
                お電話でのお問い合わせ
              </p>
              <a
                href="tel:090-3148-2313"
                className="inline-flex items-center gap-2 font-sans text-2xl font-bold text-blue-600 hover:underline sm:gap-4 sm:text-4xl lg:text-5xl"
              >
                <Phone className="h-6 w-6 sm:h-10 sm:w-10" />
                090-3148-2313
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:gap-8">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white sm:h-10 sm:w-10">
                <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <span className="font-sans text-base font-bold text-gray-900 sm:text-xl">
                株式会社山友
              </span>
            </div>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
              <Link href="/privacy" className="text-sm text-gray-600 hover:text-gray-900">
                プライバシーポリシー
              </Link>
              <p className="text-sm text-gray-500">© 2025 株式会社山友. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
