"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/shared/navbar";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PROJECT_CATEGORIES, POPULAR_SKILLS, IProject } from "@/types";
import { Loader2, Search, SlidersHorizontal } from "lucide-react";

export default function ProjectsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState<IProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    pages: 0,
  });

  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    skill: searchParams.get("skill") || "",
    search: searchParams.get("search") || "",
  });

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, [filters, pagination.page]);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        ...(filters.category !== "all" && { category: filters.category }),
        ...(filters.skill && { skill: filters.skill }),
      });

      const response = await fetch(`/api/projects?${params}`);
      const data = await response.json();

      setProjects(data.projects);
      setPagination(data.pagination);
    } catch (error) {
      console.error("Erreur lors du chargement des projets:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const clearFilters = () => {
    setFilters({ category: "all", skill: "", search: "" });
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <div className="bg-muted/30 border-b">
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Parcourir les projets
            </h1>
            <p className="text-muted-foreground">
              Trouvez des opportunités qui correspondent à vos compétences
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filtres Sidebar */}
            <aside
              className={`lg:block ${showFilters ? "block" : "hidden"} space-y-6`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Filtres</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-xs"
                  >
                    Réinitialiser
                  </Button>
                </div>

                <div className="space-y-4">
                  {/* Catégorie */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Catégorie
                    </label>
                    <Select
                      value={filters.category}
                      onValueChange={(value) =>
                        handleFilterChange("category", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Toutes les catégories</SelectItem>
                        {PROJECT_CATEGORIES.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Compétences */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Compétence
                    </label>
                    <Select
                      value={filters.skill || undefined}
                      onValueChange={(value) => handleFilterChange("skill", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner..." />
                      </SelectTrigger>
                      <SelectContent>
                        {POPULAR_SKILLS.map((skill) => (
                          <SelectItem key={skill} value={skill}>
                            {skill}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Tags populaires */}
              <div>
                <h3 className="font-semibold mb-3 text-sm">
                  Compétences populaires
                </h3>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SKILLS.slice(0, 10).map((skill) => (
                    <Badge
                      key={skill}
                      variant={filters.skill === skill ? "default" : "outline"}
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() =>
                        handleFilterChange(
                          "skill",
                          filters.skill === skill ? "" : skill
                        )
                      }
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </aside>

            {/* Liste des projets */}
            <div className="lg:col-span-3 space-y-6">
              {/* Barre de recherche et filtres mobiles */}
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un projet..."
                    value={filters.search}
                    onChange={(e) =>
                      handleFilterChange("search", e.target.value)
                    }
                    className="pl-10"
                  />
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </div>

              {/* Résultats */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {isLoading ? (
                    "Chargement..."
                  ) : (
                    <>
                      {pagination.total} projet{pagination.total > 1 ? "s" : ""}{" "}
                      trouvé{pagination.total > 1 ? "s" : ""}
                    </>
                  )}
                </p>
              </div>

              {/* Grille de projets */}
              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : projects.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground mb-4">
                    Aucun projet trouvé avec ces critères
                  </p>
                  <Button onClick={clearFilters} variant="outline">
                    Réinitialiser les filtres
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project) => (
                      <ProjectCard key={project._id.toString()} project={project} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {pagination.pages > 1 && (
                    <div className="flex justify-center gap-2 pt-8">
                      <Button
                        variant="outline"
                        disabled={pagination.page === 1}
                        onClick={() =>
                          setPagination((prev) => ({
                            ...prev,
                            page: prev.page - 1,
                          }))
                        }
                      >
                        Précédent
                      </Button>
                      <div className="flex items-center gap-2">
                        {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                          .filter(
                            (p) =>
                              p === 1 ||
                              p === pagination.pages ||
                              Math.abs(p - pagination.page) <= 1
                          )
                          .map((p, i, arr) => (
                            <>
                              {i > 0 && arr[i - 1] !== p - 1 && (
                                <span key={`ellipsis-${p}`}>...</span>
                              )}
                              <Button
                                key={p}
                                variant={
                                  pagination.page === p ? "default" : "outline"
                                }
                                size="sm"
                                onClick={() =>
                                  setPagination((prev) => ({ ...prev, page: p }))
                                }
                              >
                                {p}
                              </Button>
                            </>
                          ))}
                      </div>
                      <Button
                        variant="outline"
                        disabled={pagination.page === pagination.pages}
                        onClick={() =>
                          setPagination((prev) => ({
                            ...prev,
                            page: prev.page + 1,
                          }))
                        }
                      >
                        Suivant
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer simple */}
      <footer className="border-t py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2024 Worka - Tous droits réservés
        </div>
      </footer>
    </div>
  );
}
