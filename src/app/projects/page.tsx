import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";

export default function ProjectsPage() {
  return (
    <div className="py-8">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-blue-600">My Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.title} className="flex flex-col gap-4">
            <ProjectCard project={project} />
            <Link href={`/projects/${project.title.toLowerCase().replace(/\s+/g, '-')}`} className="w-full text-center py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors block font-medium">
              Read More Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
