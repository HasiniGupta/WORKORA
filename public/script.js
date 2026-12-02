const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesList = document.getElementById("notesList");

// GET: Load and display all notes
async function loadNotes() {
    try {
        const response = await fetch("/notes");
        const notes = await response.json();

        notesList.innerHTML = "";

        if (notes.length === 0) {
            notesList.textContent = "No notes yet. Create your first note!";
            return;
        }

        notes.forEach(note => {
            const card = document.createElement("div");
            card.className = "note-card";

            const heading = document.createElement("h3");
            heading.textContent = note.title;

            const paragraph = document.createElement("p");
            paragraph.textContent = note.content;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";

            // DELETE: Remove a note
            deleteBtn.addEventListener("click", async () => {
                await fetch(`/notes/${note.id}`, {
                    method: "DELETE"
                });

                loadNotes();
            });

            card.appendChild(heading);
            card.appendChild(paragraph);
            card.appendChild(deleteBtn);

            notesList.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading notes:", error);
    }
}

// POST: Add a new note
addNoteBtn.addEventListener("click", async () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) {
        alert("Please enter both title and content.");
        return;
    }

    try {
        const response = await fetch("/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, content })
        });

        if (!response.ok) {
            alert("Could not add note.");
            return;
        }

        titleInput.value = "";
        contentInput.value = "";

        loadNotes();

    } catch (error) {
        console.error("Error adding note:", error);
    }
});

// Display notes when the page opens
loadNotes();