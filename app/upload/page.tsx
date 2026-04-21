"use client";

import { useState } from "react";
import UploadForm from "@/components/Upload/UploadForm";
import ResumeGrid from "@/components/Resume/ResumeGrid";
import { Resume } from "@/lib/types";

export default function UploadPage() {
    const [resumes, setResumes] = useState<Resume[]>([]);

    return (<>
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Resume Upload</h1>

            <UploadForm setResumes={setResumes} />


        </div>
        <div className="p-6 space-y-6">


            <ResumeGrid resumes={resumes} />
        </div></>
    );
}