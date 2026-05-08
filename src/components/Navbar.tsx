import Link from "next/link";
import { personalInfo } from "@/lib/projects";

export default function Navbar() {
  return (
    <nav className="flex items-center p-4 border-b border-gray-200 bg-white">
      <Link href="/" className="text-xl font-bold tracking-tight text-blue-600">
        {personalInfo.name}
      </Link>
    </nav>
  );
}
