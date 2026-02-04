import { useState } from "react"

export default function AddTask({ onSubmit }: { onSubmit: (title: string) => void }) {
    const [input, setInput] = useState<string>("");

    function handelSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!input.trim()) return;

        onSubmit(input);
        setInput("");
    }

    return (
        <form className="flex" onSubmit={handelSubmit}>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="New Task..."
                className="rounded-s-md grow border border-gray-400 p-2"
            />
            <button
                type="submit"
                className="w-16 rounded-e-md bg-slate-900 text-white hover:bg-slate-800"
            >
                Add
            </button>
        </form>
    )
}