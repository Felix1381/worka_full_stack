"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { formatCFA, formatDate, getInitials } from "@/lib/utils";
import { IProject } from "@/types";
import {
  Loader2,
  Calendar,
  MapPin,
  Briefcase,
  Mail,
  Phone,
  ArrowLeft,
  Send,
} from "lucide-react";
import Link from "next/link";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [project, setProject] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProject();
  }, [params.id]);

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setProject(data);
      }
    } catch (error) {
      console.error("Erreur:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Projet non trouvé</h2>
            <Button asChild>
              <Link href="/projects">Retour aux projets</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const isFreelancer = session?.user?.role === "freelancer";
  const isOwner = session?.user?.id === project.client?._id;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contenu principal */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <Badge
                      variant={
                        project.status === "open" ? "default" : "secondary"
                      }
                    >
                      {project.status === "open"
                        ? "Ouvert"
                        : project.status === "in_progress"
                        ? "En cours"
                        : "Terminé"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      Publié le {formatDate(project.createdAt)}
                    </span>
                  </div>
                  <CardTitle className="text-3xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Description du projet</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      {project.description}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-3">Compétences requises</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill: string) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Briefcase className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Budget</p>
                        <p className="font-semibold">
                          {formatCFA(project.budget.min)} -{" "}
                          {formatCFA(project.budget.max)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Date limite
                        </p>
                        <p className="font-semibold">
                          {formatDate(project.deadline)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Catégorie
                    </p>
                    <Badge variant="outline">{project.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Actions */}
              {isFreelancer && !isOwner && project.status === "open" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Intéressé par ce projet ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Soumettez votre proposition et expliquez comment vous
                      pouvez aider à réaliser ce projet.
                    </p>
                    <Button className="w-full" size="lg">
                      <Send className="mr-2 h-4 w-4" />
                      Soumettre une proposition
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Informations du client */}
              {project.client && (
                <Card>
                  <CardHeader>
                    <CardTitle>À propos du client</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage
                          src={project.client.avatar}
                          alt={project.client.name}
                        />
                        <AvatarFallback>
                          {getInitials(project.client.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{project.client.name}</p>
                        {project.client.company && (
                          <p className="text-sm text-muted-foreground">
                            {project.client.company}
                          </p>
                        )}
                      </div>
                    </div>

                    {project.client.location && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {project.client.location}
                      </div>
                    )}

                    {session && (
                      <>
                        {project.client.email && (
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <a
                              href={`mailto:${project.client.email}`}
                              className="text-primary hover:underline"
                            >
                              {project.client.email}
                            </a>
                          </div>
                        )}
                        {project.client.phone && (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <a
                              href={`tel:${project.client.phone}`}
                              className="text-primary hover:underline"
                            >
                              {project.client.phone}
                            </a>
                          </div>
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Statistiques</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Propositions
                    </span>
                    <span className="font-semibold">
                      {project.proposalsCount || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Statut</span>
                    <Badge variant="outline">{project.status}</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
