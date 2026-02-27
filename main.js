const STORAGE_KEY = 'BOOKSHELF_APP_BOOKS';

let books = [];
let currentQuery = '';
let editingBookId = null;

function isStorageAvailable() {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

function loadBooks() {
  if (!isStorageAvailable()) return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBooks(nextBooks) {
  if (!isStorageAvailable()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBooks));
}

function generateBookId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function getBookById(bookId) {
  return books.find((b) => String(b.id) === String(bookId)) ?? null;
}

function updateBookInState(nextBook) {
  books = books.map((b) => (String(b.id) === String(nextBook.id) ? nextBook : b));
  saveBooks(books);
  renderBooks();
}

function addBookToState(newBook) {
  books = [...books, newBook];
  saveBooks(books);
  renderBooks();
}

function deleteBookFromState(bookId) {
  books = books.filter((b) => String(b.id) !== String(bookId));
  if (String(editingBookId) === String(bookId)) {
    stopEditMode();
  }
  saveBooks(books);
  renderBooks();
}

function setBookIsComplete(bookId, isComplete) {
  const book = getBookById(bookId);
  if (!book) return;
  updateBookInState({ ...book, isComplete });
}

function getFilteredBooks() {
  const query = currentQuery.trim().toLowerCase();
  if (!query) return books;
  return books.filter((b) => String(b.title ?? '').toLowerCase().includes(query));
}

function createBookItemElement(book) {
  const container = document.createElement('div');
  container.setAttribute('data-bookid', String(book.id));
  container.setAttribute('data-testid', 'bookItem');

  const title = document.createElement('h3');
  title.setAttribute('data-testid', 'bookItemTitle');
  title.textContent = book.title;

  const author = document.createElement('p');
  author.setAttribute('data-testid', 'bookItemAuthor');
  author.textContent = `Penulis: ${book.author}`;

  const year = document.createElement('p');
  year.setAttribute('data-testid', 'bookItemYear');
  year.textContent = `Tahun: ${book.year}`;

  const actions = document.createElement('div');

  const toggleButton = document.createElement('button');
  toggleButton.setAttribute('data-testid', 'bookItemIsCompleteButton');
  toggleButton.textContent = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  toggleButton.addEventListener('click', () => {
    setBookIsComplete(book.id, !book.isComplete);
  });

  const deleteButton = document.createElement('button');
  deleteButton.setAttribute('data-testid', 'bookItemDeleteButton');
  deleteButton.textContent = 'Hapus Buku';
  deleteButton.addEventListener('click', () => {
    deleteBookFromState(book.id);
  });

  const editButton = document.createElement('button');
  editButton.setAttribute('data-testid', 'bookItemEditButton');
  editButton.textContent = 'Edit Buku';
  editButton.addEventListener('click', () => {
    startEditMode(book.id);
  });

  actions.append(toggleButton, deleteButton, editButton);
  container.append(title, author, year, actions);

  return container;
}

function renderBooks() {
  const incompleteList = document.getElementById('incompleteBookList');
  const completeList = document.getElementById('completeBookList');

  incompleteList.innerHTML = '';
  completeList.innerHTML = '';

  const visibleBooks = getFilteredBooks();
  for (const book of visibleBooks) {
    const el = createBookItemElement(book);
    if (book.isComplete) {
      completeList.appendChild(el);
    } else {
      incompleteList.appendChild(el);
    }
  }
}

function setSubmitButtonPrefixText(button, text) {
  const span = button.querySelector('span');
  const textNode = Array.from(button.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
  if (textNode) {
    textNode.textContent = text;
    return;
  }
  if (span) {
    button.insertBefore(document.createTextNode(text), span);
    return;
  }
  button.insertBefore(document.createTextNode(text), button.firstChild);
}

function syncBookFormSubmitLabel() {
  const isCompleteCheckbox = document.getElementById('bookFormIsComplete');
  const submitButton = document.getElementById('bookFormSubmit');
  const submitSpan = submitButton.querySelector('span');

  const prefix = editingBookId === null ? 'Masukkan Buku ke rak ' : 'Perbarui Buku di rak ';
  const rackLabel = isCompleteCheckbox.checked ? 'Selesai dibaca' : 'Belum selesai dibaca';

  setSubmitButtonPrefixText(submitButton, prefix);
  submitSpan.textContent = rackLabel;
}

function resetBookForm() {
  const titleInput = document.getElementById('bookFormTitle');
  const authorInput = document.getElementById('bookFormAuthor');
  const yearInput = document.getElementById('bookFormYear');
  const isCompleteCheckbox = document.getElementById('bookFormIsComplete');

  titleInput.value = '';
  authorInput.value = '';
  yearInput.value = '';
  isCompleteCheckbox.checked = false;
  syncBookFormSubmitLabel();
}

function stopEditMode() {
  editingBookId = null;
  resetBookForm();
}

function startEditMode(bookId) {
  const book = getBookById(bookId);
  if (!book) return;

  editingBookId = book.id;

  document.getElementById('bookFormTitle').value = book.title;
  document.getElementById('bookFormAuthor').value = book.author;
  document.getElementById('bookFormYear').value = String(book.year);
  document.getElementById('bookFormIsComplete').checked = Boolean(book.isComplete);

  syncBookFormSubmitLabel();
}

function handleBookFormSubmit(event) {
  event.preventDefault();

  const title = document.getElementById('bookFormTitle').value.trim();
  const author = document.getElementById('bookFormAuthor').value.trim();
  const year = Number(document.getElementById('bookFormYear').value);
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  if (!title || !author || Number.isNaN(year)) return;

  if (editingBookId !== null) {
    const existing = getBookById(editingBookId);
    if (!existing) {
      stopEditMode();
      return;
    }
    updateBookInState({
      ...existing,
      title,
      author,
      year,
      isComplete,
    });
    stopEditMode();
    return;
  }

  addBookToState({
    id: generateBookId(),
    title,
    author,
    year,
    isComplete,
  });
  resetBookForm();
}

function handleSearchSubmit(event) {
  event.preventDefault();
  const query = document.getElementById('searchBookTitle').value;
  currentQuery = String(query ?? '');
  renderBooks();
}

function init() {
  books = loadBooks();
  renderBooks();

  const bookForm = document.getElementById('bookForm');
  const searchForm = document.getElementById('searchBook');
  const isCompleteCheckbox = document.getElementById('bookFormIsComplete');
  const searchInput = document.getElementById('searchBookTitle');

  syncBookFormSubmitLabel();

  isCompleteCheckbox.addEventListener('change', () => {
    syncBookFormSubmitLabel();
  });

  bookForm.addEventListener('submit', handleBookFormSubmit);
  searchForm.addEventListener('submit', handleSearchSubmit);

  searchInput.addEventListener('input', () => {
    currentQuery = String(searchInput.value ?? '');
    renderBooks();
  });
}

document.addEventListener('DOMContentLoaded', init);
