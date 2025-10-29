import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatCFA, getRelativeTime, getInitials, truncate } from "@/lib/utils";
import { IProject } from "@/types";
import { Calendar, MapPin, Briefcase } from "lucide-react";

interface ProjectCardProps {
  project: IProject & {
    client?: any;
    proposalsCount?: number;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <Badge variant={project.status === "open" ? "default" : "secondary"}>
            {project.status === "open" ? "Ouvert" : "En cours"}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {getRelativeTime(project.createdAt)}
          </span>
        </div>
        <CardTitle className="text-xl line-clamp-2">
          <Link
            href={`/projects/${project._id}`}
            className="hover:text-primary transition-colors"
          >
            {project.title}
          </Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {truncate(project.description, 150)}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {project.skills.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{project.skills.length - 4}
            </Badge>
          )}
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="h-4 w-4" />
            <span className="font-medium text-foreground">
              {formatCFA(project.budget.min)} - {formatCFA(project.budget.max)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              Échéance: {new Date(project.deadline).toLocaleDateString("fr-FR")}
            </span>
          </div>
        </div>

        {project.client && (
          <div className="flex items-center gap-3 pt-2 border-t">
            <Avatar className="h-8 w-8">
              <AvatarImage src={project.client.avatar} alt={project.client.name} />
              <AvatarFallback className="text-xs">
                {getInitials(project.client.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{project.client.name}</p>
              {project.client.location && (
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {project.client.location}
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t pt-4">
        <span className="text-sm text-muted-foreground">
          {project.proposalsCount || 0} proposition(s)
        </span>
        <Button asChild size="sm">
          <Link href={`/projects/${project._id}`}>Voir les détails</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
