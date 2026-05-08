import { Project } from "@/lib/projects";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import SkillBadge from "@/components/SkillBadge";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="w-full text-center py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors font-medium">
          View on GitHub
        </a>
      </CardFooter>
    </Card>
  );
}
