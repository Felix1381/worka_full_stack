import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { AuthProvider } from "@/components/providers/session-provider";
import { ReduxProvider } from "@/components/providers/redux-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Worka - Plateforme de Freelancing Togolaise",
  description: "Connectez-vous avec les meilleurs freelancers du Togo. Trouvez des talents ou proposez vos services sur Worka.",
  keywords: ["freelance", "togo", "emploi", "services", "freelancer"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ReduxProvider>
          <AuthProvider>
            {children}
            <Toaster position="top-right" richColors />
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
