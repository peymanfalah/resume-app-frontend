"use client";

import { useState } from "react";

export default function UploadForm() {
    const [file, setFile] = useState<File | null>(null);

    const handleUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        await fetch("http://localhost:8000/upload", {
            method: "POST",
            body: formData,
        });

        alert("Uploaded!");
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