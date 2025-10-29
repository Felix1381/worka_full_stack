import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import connectDB from "@/lib/db";
import Project from "@/models/Project";
import User from "@/models/User";

// Schéma de validation pour la création de projet
const createProjectSchema = z.object({
  title: z.string().min(5, "Le titre doit contenir au moins 5 caractères").max(200),
  description: z.string().min(50, "La description doit contenir au moins 50 caractères").max(5000),
  category: z.string().min(1, "La catégorie est requise"),
  skills: z.array(z.string()).min(1, "Au moins une compétence est requise"),
  budget: z.object({
    min: z.number().min(0, "Le budget minimum doit être positif"),
    max: z.number().min(0, "Le budget maximum doit être positif"),
  }),
  deadline: z.string().refine((date) => new Date(date) > new Date(), {
    message: "La date limite doit être dans le futur",
  }),
});

// GET - Liste des projets avec filtres
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const skill = searchParams.get("skill");
    const status = searchParams.get("status") || "open";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const skip = (page - 1) * limit;

    // Construction des filtres
    const filters: any = { status };

    if (category && category !== "all") {
      filters.category = category;
    }

    if (skill) {
      filters.skills = { $in: [skill] };
    }

    // Récupérer les projets avec pagination
    const projects = await Project.find(filters)
      .populate("client", "name company location avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Project.countDocuments(filters);

    return NextResponse.json({
      projects,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des projets:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue" },
      { status: 500 }
    );
  }
}

// POST - Créer un nouveau projet
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Non authentifié" },
        { status: 401 }
      );
    }

    // Vérifier que l'utilisateur est un client
    if (session.user.role !== "client") {
      return NextResponse.json(
        { error: "Seuls les clients peuvent créer des projets" },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validation des données
    const validatedData = createProjectSchema.parse(body);

    await connectDB();

    // Créer le projet
    const project = await Project.create({
      ...validatedData,
      client: session.user.id,
    });

    // Populer les données du client
    await project.populate("client", "name company location avatar");

    return NextResponse.json(
      { message: "Projet créé avec succès", project },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur lors de la création du projet:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Une erreur est survenue lors de la création du projet" },
      { status: 500 }
    );
  }
}
