import { Resume } from "@/lib/types";

export default function ResumeCard({ resume }: { resume: Resume }) {
    return (
        <div className="border rounded-xl p-4 shadow space-y-2">
            <h2 className="font-semibold">{resume.name}</h2>

            <p>Size: {Math.round(resume.size / 1024)} KB</p>

            <p className="text-sm text-gray-500">
                {new Date(resume.uploadedAt).toLocaleString()}
            </p>

            <a
                href={resume.url}
                target="_blank"
                className="text-blue-500 underline"
            >
                View Resume
            </a>
        </div>
    );
}