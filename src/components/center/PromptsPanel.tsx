"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { postJson, ENDPOINTS } from "@/lib/api";

interface PromptList {
  files: string[];
  active: string;
}

export function PromptsPanel() {
  const [promptList, setPromptList] = useState<PromptList | null>(null);
  const [selected, setSelected] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newName, setNewName] = useState("");
  const [showNew, setShowNew] = useState(false);

  const fetchList = useCallback(async () => {
    const res = await fetch(`${ENDPOINTS.prompts}`);
    const data = await res.json();
    setPromptList(data);
    if (!selected && data.active) {
      setSelected(data.active);
    }
  }, [selected]);

  const fetchContent = useCallback(async (name: string) => {
    const res = await fetch(`${ENDPOINTS.prompts}/${name}`);
    const data = await res.json();
    setContent(data.content || "");
    setEditing(false);
  }, []);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  useEffect(() => {
    if (selected) fetchContent(selected);
  }, [selected, fetchContent]);

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    await postJson(`${ENDPOINTS.prompts}/${selected}`, { content });
    setSaving(false);
    setEditing(false);
  };

  const handleSetActive = async (name: string) => {
    await postJson(`${ENDPOINTS.prompts}/active`, { name });
    await fetchList();
  };

  const handleCreateNew = async () => {
    if (!newName) return;
    const finalName = newName.endsWith(".txt") ? newName : `${newName}.txt`;
    await postJson(`${ENDPOINTS.prompts}/new`, { name: finalName, content: "" });
    setShowNew(false);
    setNewName("");
    await fetchList();
    setSelected(finalName);
  };

  if (!promptList) {
    return <div className="p-4 text-text-dim text-xs">Loading prompts...</div>;
  }

  return (
    <div className="flex flex-col h-full">
      {/* File selector bar */}
      <div className="flex items-center gap-1 p-2 border-b border-border overflow-x-auto">
        {promptList.files.map((file) => (
          <button
            key={file}
            onClick={() => setSelected(file)}
            className={cn(
              "px-2 py-1 text-xs rounded whitespace-nowrap transition-colors",
              selected === file
                ? "bg-bg-hover text-text-primary"
                : "text-text-dim hover:text-text-muted",
              file === promptList.active && "border border-green/50"
            )}
          >
            {file === promptList.active && (
              <span className="inline-block w-1.5 h-1.5 bg-green rounded-full mr-1" />
            )}
            {file.replace(".txt", "")}
          </button>
        ))}
        <button
          onClick={() => setShowNew(!showNew)}
          className="px-2 py-1 text-xs text-text-dim hover:text-text-muted"
        >
          + New
        </button>
      </div>

      {/* New file input */}
      {showNew && (
        <div className="flex items-center gap-2 px-2 py-1.5 border-b border-border">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="filename.txt"
            className="bg-bg-hover text-text-primary text-xs px-2 py-1 rounded border border-border flex-1"
            onKeyDown={(e) => e.key === "Enter" && handleCreateNew()}
          />
          <button
            onClick={handleCreateNew}
            className="px-2 py-1 text-xs bg-green/20 text-green rounded hover:bg-green/30"
          >
            Create
          </button>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center gap-2 px-2 py-1.5 border-b border-border">
        <button
          onClick={() => setEditing(!editing)}
          className={cn(
            "px-2 py-1 text-xs rounded",
            editing
              ? "bg-amber/20 text-amber"
              : "bg-bg-hover text-text-muted hover:text-text-primary"
          )}
        >
          {editing ? "Cancel" : "Edit"}
        </button>
        {editing && (
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-2 py-1 text-xs bg-green/20 text-green rounded hover:bg-green/30 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        )}
        {selected !== promptList.active && (
          <button
            onClick={() => handleSetActive(selected)}
            className="px-2 py-1 text-xs bg-purple/20 text-purple rounded hover:bg-purple/30"
          >
            Set Active
          </button>
        )}
        <button
          onClick={() => fetchContent(selected)}
          className="px-2 py-1 text-xs bg-bg-hover text-text-muted rounded hover:text-text-primary"
        >
          Reload
        </button>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-auto min-h-0">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          readOnly={!editing}
          className={cn(
            "w-full h-full p-3 bg-bg-primary text-text-primary text-xs font-mono resize-none outline-none",
            !editing && "cursor-default"
          )}
          spellCheck={false}
        />
      </div>
    </div>
  );
}
