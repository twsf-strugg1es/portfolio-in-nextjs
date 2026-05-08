import { Badge } from "@/components/ui/badge";

type SkillBadgeProps = {
  skill: string;
};

export default function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <Badge variant="secondary" className="px-3 py-1 text-sm rounded-full shadow-sm">
      {skill}
    </Badge>
  );
}
