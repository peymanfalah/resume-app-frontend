"use client";

import { Resume } from "@/lib/types";

type Props = {
    resumes: Resume[];
};

export default function ResumeTable({ resumes }: Props) {
    if (resumes.length === 0) {
        return <p className="text-gray-500">No resumes available.</p>;
    }

    return (
        <div className="overflow-x-auto border rounded-xl">
            <table className="min-w-full text-sm text-left">

                {/* Header */}
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Size</th>
                        <th className="p-3">Uploaded</th>
                        <th className="p-3">Action</th>
                    </tr>
                </thead>

                {/* Body */}
                <tbody>
                    {resumes.map((resume) => (
                        <tr key={resume.id} className="border-t hover:bg-gray-50">

                            {/* Name */}
                            <td className="p-3 font-medium">
                                {resume.name}
                            </td>

                            {/* Size */}
                            <td className="p-3">
                                {Math.round(resume.size / 1024)} KB
                            </td>

                            {/* Date */}
                            <td className="p-3">
                                {new Date(resume.uploadedAt).toLocaleString()}
                            </td>

                            {/* Actions */}
                            <td className="p-3 space-x-3">
                                <a
                                    href={resume.url}
                                    target="_blank"
                                    className="text-blue-500 underline"
                                >
                                    View
                                </a>

                                <button
                                    onClick={() => alert("Delete coming soon")}
                                    className="text-red-500"
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}