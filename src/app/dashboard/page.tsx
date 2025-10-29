"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Navbar } from "@/components/shared/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Briefcase, FileText, Users, Plus } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) return null;

  const isClient = session.user.role === "client";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Bienvenue, {session.user.name} 👋</h1>
            <p className="text-muted-foreground">
              {isClient ? "Gérez vos projets et trouvez les meilleurs freelancers" : "Parcourez les opportunités"}
            </p>
          </div>

          <div className="mb-8">
            {isClient ? (
              <Button size="lg" asChild>
                <Link href="/dashboard/projects/new">
                  <Plus className="mr-2 h-5 w-5" />
                  Publier un nouveau projet
                </Link>
              </Button>
            ) : (
              <Button size="lg" asChild>
                <Link href="/projects">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Parcourir les projets
                </Link>
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {isClient ? "Projets actifs" : "Propositions envoyées"}
                </CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">En cours</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {isClient ? "Propositions reçues" : "Projets gagnés"}
                </CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">Total</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Collaborations</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">Actives</p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Commencez votre parcours sur Worka</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                {isClient
                  ? "Publiez votre premier projet pour commencer à recevoir des propositions de freelancers qualifiés."
                  : "Complétez votre profil et commencez à soumettre des propositions aux projets qui vous intéressent."}
              </p>
              <div className="flex gap-4">
                <Button asChild>
                  <Link href={isClient ? "/dashboard/projects/new" : "/dashboard/profile"}>
                    {isClient ? "Publier un projet" : "Compléter mon profil"}
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/projects">Explorer</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
