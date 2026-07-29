import { useState } from "react";
import { Save, Trash2 } from "lucide-react";

function QuickNotes({ earnBadge }) {
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  const [savedNotes, setSavedNotes] = useState([]);
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    if (!notes.trim()) return;
    setSavedNotes([
      {
        id: Date.now(),
        text: notes.trim(),
        time: new Date().toLocaleTimeString([], { 
          hour: "2-digit", 
          minute: "2-digit" 
        })
      },
      ...savedNotes
    ]);
    setNotes("");
    setSaved(true);
    earnBadge("note_taker", 25); //earn badges
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = (id) => {
    setSavedNotes(savedNotes.filter((n) => n.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === "s") {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">
      
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white font-medium">Quick Notes</h2>
        {savedNotes.length > 0 && (
          <button
            onClick={() => setShowSaved(!showSaved)}
            className="text-[#AFA9EC] text-xs"
          >
            {showSaved ? "Hide" : `Show saved (${savedNotes.length})`}
          </button>
        )}
      </div>

      {/* Text area */}
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Write your notes here... (Ctrl+S to save)"
        rows={4}
        className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-3 text-sm placeholder:text-gray-600 outline-none focus:border-[#7F77DD]/50 resize-none"
      />

      {/* Save button */}
      <div className="flex items-center justify-between mt-3">
        <p className="text-gray-600 text-xs">
          {notes.length} characters
        </p>
        <button
          onClick={handleSave}
          disabled={!notes.trim()}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
            saved
              ? "bg-green-500/20 text-green-400"
              : "bg-[#7F77DD] text-white disabled:opacity-40"
          }`}
        >
          <Save size={14} />
          {saved ? "Saved! ✓" : "Save Note"}
        </button>
      </div>

      {/* Saved notes list */}
      {showSaved && savedNotes.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-gray-500 text-xs tracking-wide mb-3">
            SAVED NOTES
          </p>
          <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
            {savedNotes.map((note) => (
              <div
                key={note.id}
                className="flex items-start gap-3 p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg"
              >
                <div className="flex-1">
                  <p className="text-gray-300 text-sm">{note.text}</p>
                  <p className="text-gray-600 text-xs mt-1">{note.time}</p>
                </div>
                <button onClick={() => handleDelete(note.id)}>
                  <Trash2 size={14} color="#6B7280" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default QuickNotes;