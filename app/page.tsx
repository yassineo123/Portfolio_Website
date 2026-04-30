import { createServer } from "@/lib/supabase/server";
import Link from "next/link";
import Image from "next/image";
import { HeroHeader } from "@/app/components/HeroHeader";

export default async function HomePage() {
  const supabase = await createServer();

  // Fetch only projects that are NOT hidden
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_hidden", false)
    .order("created_at", { ascending: false });

  if (error) console.error(error);

  return (
    <div className="min-h-screen bg-background text-foreground">


      <HeroHeader />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!projects || projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No projects to display yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/project/${project.slug}`}
                className="group block"
              >
                <article className="border border-border rounded-lg overflow-hidden bg-surface shadow-sm hover:shadow-md transition-shadow">
                  {project.cover_url && (
                    <div className="relative w-full h-48">
                      <Image
                        src={project.cover_url}
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h2>
                    {project.summary && (
                      <p className="mt-2 text-muted-foreground line-clamp-3">
                        {project.summary}
                      </p>
                    )}
                    {project.tags && project.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.tags.map((tag: string) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}