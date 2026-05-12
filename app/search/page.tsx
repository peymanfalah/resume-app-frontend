"use client";

import { useState } from "react";

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<any[]>([]);
    const [answer, setAnswer] = useState<any[]>([]);
    const [sources, setSources] = useState<string>();

    const handleSearch = async () => {
        if (!query) return;

        const res = await fetch(`http://localhost:8000/answer_question?query=${query}`);
        const data = await res.json();
        console.log(data);
        // ✅ normalize response into array
        setAnswer(data.answer)
        // setSources(data.sources)
        // console.log("Normalized results:", normalized);
        // setResults(data);
    };

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Search Resumes</h1>

            {/* Search bar */}
            <div className="flex gap-2">
                <input
                    className="border p-2 w-80 rounded"
                    placeholder="Search skills, name, content..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <button
                    onClick={handleSearch}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Search
                </button>
            </div>

            {/* Results */}
            <div className="space-y-3">
                {/* {results.map((r, i) => (
                    <div
                        key={i}
                        className="p-4 border rounded bg-white shadow-sm"
                    >
                        <p className="font-semibold">{r.name}</p>
                        <p className="text-sm text-gray-500">{r.snippet}</p>
                    </div>
                ))} */}
                {/* results: {JSON.stringify(results)} */}
                <p>Answer: {JSON.stringify(answer)}</p>
                {/* Sources: {JSON.stringify(sources)} */}
            </div>
        </div>
    );
}