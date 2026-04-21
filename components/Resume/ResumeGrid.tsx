import { Resume } from "@/lib/types";
import ResumeCard from "@/components/Resume/ResumeCard";
import ResumeTable from "@/components/Resume/ResumeTable";

export default function ResumeGrid({ resumes }: { resumes: Resume[] }) {
    if (resumes.length === 0) {
        return <p className="text-gray-500">No resumes uploaded yet.</p>;
    }

    return (
        // <div className="grid grid-cols-3 gap-4">
        //     {resumes.map((resume) => (
        //         <ResumeCard key={resume.id} resume={resume} />
        //     ))}
        // </div>
        <div className="grid grid-cols-1 gap-4">

            <ResumeTable resumes={resumes} />

        </div>
    );
}