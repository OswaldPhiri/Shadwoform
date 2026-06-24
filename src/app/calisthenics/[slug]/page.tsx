"use client";

import { ManualViewer } from "@/components/workout/ManualViewer";
import progressionData from "@/data/calisthenics/progression.json";
import { notFound, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { use } from "react";

export default function CalisthenicsManualPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const moduleData = progressionData.modules.find((m) => m.slug === resolvedParams.slug);

  if (!moduleData) {
    notFound();
  }

  const handleComplete = () => {
    toast.success("Progression completed! +75 XP");
    setTimeout(() => {
      router.push("/calisthenics");
    }, 1500);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link
        href="/calisthenics"
        className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Calisthenics
      </Link>
      <ManualViewer module={moduleData} onComplete={handleComplete} />
    </div>
  );
}
