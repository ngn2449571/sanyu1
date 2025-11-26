// app/admin/login/page.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type Props = {
  searchParams?: {
    error?: string;
  };
};

// ★ サーバーアクション：フォーム送信時に呼ばれる
export async function login(formData: FormData) {
  "use server";

  const code = formData.get("code");
  const cookieStore = await cookies();

  if (code === process.env.ADMIN_ACCESS_CODE) {
    // 正しいコード → Cookie をセットして /admin へ
    cookieStore.set("admin_access", "ok", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7日
    });
    redirect("/admin");
  }

  // 間違い → エラー付きでログイン画面に戻す
  redirect("/admin/login?error=1");
}

export default function AdminLoginPage({ searchParams }: Props) {
  const hasError = searchParams?.error === "1";

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-sm rounded-lg border bg-card p-6 shadow-sm">
        <h1 className="mb-4 text-xl font-semibold">管理画面ログイン</h1>
        <p className="mb-4 text-sm text-muted-foreground">
          管理用のコードを入力してください。
        </p>

        {hasError && (
          <p className="mb-3 text-sm text-red-500">コードが間違っています。</p>
        )}

        <form action={login} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              アクセスコード
            </label>
            <input
              type="password"
              name="code"
              className="w-full rounded-md border px-3 py-2 text-sm bg-background"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            ログイン
          </button>
        </form>
      </div>
    </div>
  );
}
