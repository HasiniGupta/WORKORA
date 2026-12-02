
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const notesFile = path.join(__dirname, "notes.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Read notes from JSON file
function getNotes() {
    return JSON.parse(fs.readFileSync(notesFile, "utf8"));
}

// GET API - Display all notes
app.get("/notes", (req, res) => {
    const notes = getNotes();
    res.json(notes);
});

// POST API - Add a new note
app.post("/notes", (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required"
        });
    }

    const notes = getNotes();

    const newNote = {
        id: Date.now().toString(),
        title,
        content
    };

    notes.push(newNote);

    fs.writeFileSync(
        notesFile,
        JSON.stringify(notes, null, 2)
    );

    res.status(201).json(newNote);
});

// DELETE API - Delete a note
app.delete("/notes/:id", (req, res) => {
    const notes = getNotes();

    const updatedNotes = notes.filter(
        note => note.id !== req.params.id
    );

    if (updatedNotes.length === notes.length) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    fs.writeFileSync(
        notesFile,
        JSON.stringify(updatedNotes, null, 2)
    );

    res.json({ message: "Note deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Workora running at http://localhost:${PORT}`);
});
