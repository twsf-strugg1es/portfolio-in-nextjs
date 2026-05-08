import { personalInfo } from "@/lib/projects";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-4xl font-extrabold mb-8 text-blue-600">Get In Touch</h1>
      <Card className="w-full max-w-md shadow-lg border-t-4 border-t-blue-600">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6 text-lg">
          <div>
            <span className="font-bold block text-sm text-gray-500 uppercase tracking-wider">Email</span>
            <a href={`mailto:${personalInfo.email}`} className="text-blue-600 hover:underline font-medium">
              {personalInfo.email}
            </a>
          </div>
          <div>
            <span className="font-bold block text-sm text-gray-500 uppercase tracking-wider">GitHub Profile</span>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium overflow-wrap-anywhere break-all">
              {personalInfo.github}
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
