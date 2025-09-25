let notes = [];

function idGenerator() {
  return 'notes-' + Math.random().toString(36).substr(2, 9);
}

const submit = document.getElementById('savebtn');

// Dunia Per Fuction 
function ambil(){
  const amar = document.getElementById('title').value;
  const body = document.getElementById('body').value;
  const noteID = idGenerator();
  const createdAt = new Date().toISOString();
  const archived = false;
  
  const newNote = {
    id: noteID,
    title: amar,
    body: body,
    createdAt: createdAt,
    archived: archived,
  };
  notes.push(newNote);
 
};


// Dunia Eventnya 
submit.addEventListener('click', function(event){
  event.preventDefault();
  ambil();
});