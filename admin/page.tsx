// app/admin/page.tsx
import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building2 } from "lucide-react";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Supabase の型つけたいならこんな感じ（ゆるく any でもOK）
type Contact = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  message: string;
  created_at: string;
};

export default async function AdminPage() {
  // ★ まず Cookie で admin ログイン済みかチェック
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get("admin_access")?.value === "ok";

  if (!isAdmin) {
    // ログインしてない人は /admin/login に飛ばす
    redirect("/admin/login");
  }

  const supabase = await createClient();

  // お問い合わせデータを取得
const { data, error } = await supabase
  .from("contacts")
  .select("*")
  .order("created_at", { ascending: false });

const contacts = (data ?? []) as Contact[];

  if (error) {
    console.error("[v0] Error fetching contacts:", error);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-primary" />
            <span className="font-sans text-xl font-semibold tracking-tight">
              株式会社山友
            </span>
          </Link>
          <span className="text-sm font-medium text-muted-foreground">
            管理者ページ
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 font-sans text-3xl font-bold tracking-tight">
            お問い合わせ管理
          </h1>
          <p className="text-muted-foreground">
            お問い合わせ件数: {contacts?.length || 0}件
          </p>
        </div>

        {error && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="p-6">
              <p className="text-red-800">
                データの取得に失敗しました。データベースの接続を確認してください。
              </p>
            </CardContent>
          </Card>
        )}

        {!contacts || contacts.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">
                まだお問い合わせはありません。
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact) => (
              <Card key={contact.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{contact.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {new Date(contact.created_at).toLocaleString("ja-JP", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 text-sm font-medium text-muted-foreground">
                        メールアドレス
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-primary hover:underline"
                      >
                        {contact.email}
                      </a>
                    </div>
                    {contact.phone && (
                      <div>
                        <p className="mb-1 text-sm font-medium text-muted-foreground">
                          電話番号
                        </p>
                        <a
                          href={`tel:${contact.phone}`}
                          className="text-primary hover:underline"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    )}
                  </div>
                  {contact.company && (
                    <div>
                      <p className="mb-1 text-sm font-medium text-muted-foreground">
                        会社名
                      </p>
                      <p>{contact.company}</p>
                    </div>
                  )}
                  <div>
                    <p className="mb-1 text-sm font-medium text-muted-foreground">
                      お問い合わせ内容
                    </p>
                    <div className="rounded-md bg-accent/50 p-4">
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {contact.message}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
