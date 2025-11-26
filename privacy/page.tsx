import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Building2 } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex h-20 max-w-screen-2xl items-center justify-between px-6 lg:px-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Building2 className="h-5 w-5" />
            </div>
            <span className="font-sans text-xl font-bold text-gray-900">株式会社山友</span>
          </Link>
        </div>
      </header>

      <main className="py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-12">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              ホームに戻る
            </Link>
          </Button>

          <h1 className="mb-16 font-sans text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            プライバシーポリシー
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl leading-relaxed text-gray-600">
              株式会社山友（以下「当社」といいます。）は、お客様の個人情報保護の重要性について認識し、個人情報の保護に関する法律（以下「個人情報保護法」といいます。）を遵守すると共に、以下のプライバシーポリシー（以下「本ポリシー」といいます。）に従い、適切な取扱い及び保護に努めます。
            </p>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">1. 個人情報の定義</h2>
              <p className="leading-relaxed text-gray-700">
                本ポリシーにおいて、個人情報とは、個人情報保護法第2条第1項により定義された個人情報、すなわち、生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日その他の記述等により特定の個人を識別することができるもの（他の情報と容易に照合することができ、それにより特定の個人を識別することができることとなるものを含みます。）、もしくは個人識別符号が含まれる情報を意味するものとします。
              </p>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">2. 個人情報の収集方法</h2>
              <p className="leading-relaxed text-gray-700">
                当社は、お客様が当社のウェブサイトをご利用される際、お問い合わせフォーム等を通じて、以下の個人情報を収集する場合があります。
              </p>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li>• 氏名</li>
                <li>• 会社名</li>
                <li>• メールアドレス</li>
                <li>• 電話番号</li>
                <li>• お問い合わせ内容</li>
              </ul>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">3. 個人情報の利用目的</h2>
              <p className="leading-relaxed text-gray-700">当社は、収集した個人情報を以下の目的で利用いたします。</p>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li>• お客様からのお問い合わせへの対応</li>
                <li>• サービスに関する情報提供</li>
                <li>• お見積もりの作成及び提供</li>
                <li>• 契約の締結及び履行</li>
                <li>• アフターサービスの提供</li>
                <li>• 当社サービスの改善及び新サービスの開発</li>
              </ul>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">4. 個人情報の第三者提供</h2>
              <p className="leading-relaxed text-gray-700">
                当社は、以下のいずれかに該当する場合を除き、お客様の同意を得ることなく、第三者に個人情報を提供することはありません。
              </p>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li>• 法令に基づく場合</li>
                <li>
                  • 人の生命、身体又は財産の保護のために必要がある場合であって、本人の同意を得ることが困難であるとき
                </li>
                <li>
                  •
                  公衆衛生の向上又は児童の健全な育成の推進のために特に必要がある場合であって、本人の同意を得ることが困難であるとき
                </li>
                <li>
                  •
                  国の機関もしくは地方公共団体又はその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合であって、本人の同意を得ることにより当該事務の遂行に支障を及ぼすおそれがあるとき
                </li>
              </ul>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">5. 個人情報の安全管理</h2>
              <p className="leading-relaxed text-gray-700">
                当社は、個人情報の紛失、破壊、改ざん及び漏洩などのリスクに対して、個人情報の安全管理が図られるよう、当社の従業員に対し、必要かつ適切な監督を行います。また、当社は、個人情報の取扱いの全部又は一部を委託する場合は、委託先において個人情報の安全管理が図られるよう、必要かつ適切な監督を行います。
              </p>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">6. 個人情報の開示・訂正・削除</h2>
              <p className="leading-relaxed text-gray-700">
                お客様は、当社が保有する個人情報について、開示、訂正、追加、削除、利用停止、消去及び第三者提供の停止（以下「開示等」といいます。）を求めることができます。開示等をご希望される場合は、下記の窓口までご連絡ください。
              </p>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">7. プライバシーポリシーの変更</h2>
              <p className="leading-relaxed text-gray-700">
                当社は、法令の変更等に伴い、本ポリシーを変更することがあります。変更後のプライバシーポリシーは、当社ウェブサイトに掲載した時点から効力を生じるものとします。
              </p>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-sans text-3xl font-bold text-gray-900">8. お問い合わせ窓口</h2>
              <p className="leading-relaxed text-gray-700">
                個人情報の取扱いに関するお問い合わせは、以下の窓口までご連絡ください。
              </p>
              <div className="mt-8 rounded-2xl border-2 bg-gray-50 p-8">
                <p className="mb-4 font-bold text-gray-900">株式会社山友</p>
                <p className="mb-2 text-gray-700">〒389-2102 長野県中野市大字三ツ和 1079番地1</p>
                <p className="text-gray-700">
                  電話：
                  <a href="tel:090-3148-2313" className="text-blue-600 hover:underline">
                    090-3148-2313
                  </a>
                </p>
              </div>
            </section>

            <p className="mt-16 text-right text-gray-500">制定日：2025年11月26日</p>
          </div>
        </div>
      </main>

      <footer className="border-t bg-gray-50 py-16">
        <div className="mx-auto max-w-screen-2xl px-6 lg:px-12">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="font-sans text-xl font-bold text-gray-900">株式会社山友</span>
            </div>
            <div className="flex items-center gap-8">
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
