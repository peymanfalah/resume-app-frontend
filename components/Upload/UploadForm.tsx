"use client";

import { useState } from "react";
import { Resume } from "@/lib/types";
type Props = {
    setResumes: React.Dispatch<React.SetStateAction<Resume[]>>;
};

export default function UploadForm({ setResumes }: Props) {
    const [file, setFile] = useState<File | null>(null);

    const handleUpload = async () => {

        if (!file) {
            alert("Please select a file");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("resume_id", crypto.randomUUID());

            const response = await fetch("http://localhost:8000/upload/", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error(errorText);
                throw new Error(errorText);
            }

            const data = await response.json();
            const newResume: Resume = {
                id: data.resume_id,
                name: file.name,
                size: file.size,
                url: URL.createObjectURL(file),
                uploadedAt: new Date().toISOString(),
            };

            setResumes((prev) => [
                ...prev,
                newResume
            ]);

        } catch (error) {
            console.error(error);
            alert("Upload failed");
        }

    };

    return (
        <div>
            <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <button onClick={handleUpload}>Upload</button>
        </div>
    );
}