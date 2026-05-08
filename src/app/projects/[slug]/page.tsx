import { projects } from "@/lib/projects";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

type ProjectDetailsProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailsPage({ params }: ProjectDetailsProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const project = projects.find((p) => p.title.toLowerCase().replace(/\s+/g, '-') === slug);

  if (!project) {
    return <div className="text-center py-20 text-2xl font-bold">Project not found</div>;
  }

  return (
    <div className="py-8">
      <Link href="/projects" className="text-blue-500 hover:underline mb-8 inline-block">
        ← Back to all projects
      </Link>
      <h1 className="text-5xl font-extrabold mb-4">{project.title}</h1>
      <p className="text-2xl text-gray-600 mb-8">{project.description}</p>
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Technologies Used:</h2>
      <div className="flex flex-wrap gap-2 mb-10">
        {project.skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-lg py-1 px-4">{skill}</Badge>
        ))}
      </div>
      <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors inline-block font-medium">
        View Full Source Code on GitHub
      </a>
    </div>
  );
}
