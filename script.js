const booksContainer = document.querySelector(".books-container");

const addButton = document.querySelector(".add-btn");
const modal = document.querySelector(".modal");
const closeModalButton = document.querySelector(".close-btn");

const form = document.querySelector("form");

const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");

addButton.addEventListener("click", () => {
    modal.showModal();
});

closeModalButton.addEventListener("click", () => {
    form.reset();
    modal.close();
});

form.addEventListener("submit", e => {
    if (title.validity.valueMissing || author.validity.valueMissing || pages.validity.valueMissing || pages.validity.rangeUnderflow || pages.validity.badInput){
        showEmptyFormInputMessage();
    }else{
        processNewBook();
        form.reset();
        modal.close();
    }
    
    e.preventDefault();
});

const books = [
    {
        title: "Elantris",
        author: "Brandon Sanderson",
        pages: 592,
        read: false,
        id: 1,
        toggleRead: function(){
            this.read = !this.read;
        }
    },
    {
        title: "The Final Empire",
        author: "Brandon Sanderson",
        pages: 541,
        read: true,
        id: 2,
        toggleRead: function(){
            this.read = !this.read;
        }
    },
    {
        title: "The Way of Kings",
        author: "Brandon Sanderson",
        pages: 1008,
        read: false,
        id: 3,
        toggleRead: function(){
            this.read = !this.read;
        }
    }
];

class Book{
    constructor(title, author, pages, read){
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID(); // generates a unique id, preventing issues when books get removed
    }
    
    toggleRead(){
        this.read = !this.read;
    }
}

function processNewBook(){
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);
};

function addBookToLibrary(title, author, pages, read){
    const newBook = new Book (title, author, pages, read);
    books.push(newBook);

    displayBooks();
}

function displayBooks(){
    booksContainer.textContent = ""; // clears existing cards first to prevent duplicates when re-rendering

    if (books.length === 0){
        let paragraph = document.createElement("p");
        paragraph.textContent = "Looks like your library is empty! Click the plus icon in the top-right corner to add your first book."
        booksContainer.append(paragraph);
    }

    for (let book of books){
        const card = document.createElement("div");
        card.classList.add("card");
        card.setAttribute("data-id", book.id);

        const bookTitle = document.createElement("h2");
        bookTitle.textContent = book.title;

        const authorName = document.createElement("p");
        authorName.textContent = book.author;

        const numberOfPages = document.createElement("p");
        numberOfPages.textContent = `${book.pages} ${(book.pages == 1) ? "page" : "pages"}`;

        const readStatus = document.createElement("button");
        readStatus.textContent = book.read ? "Read" : "Not read";

        if (book.read){
            readStatus.classList.add("read");
        }

        readStatus.addEventListener("click", e => {
            const selectedBook = e.target.parentElement;
            const selectedBookID = selectedBook.getAttribute("data-id");

            const bookToBeToggled = books.find(book => book.id == selectedBookID);

            bookToBeToggled.toggleRead();
            selectedBook.classList.toggle("read");
            
            displayBooks();
        })

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", e => {
            if (confirm(`Are you sure you want to delete ${book.title}?`)){
                const selectedBook = e.target.parentElement;
                const selectedBookID = selectedBook.getAttribute("data-id");

                const selectedBookIndex = books.findIndex(book => book.id == selectedBookID);

                books.splice(selectedBookIndex, 1);

                displayBooks();
            }
        });

        card.append(bookTitle, authorName, numberOfPages, readStatus, deleteButton);
        booksContainer.append(card);
    }
}

function showEmptyFormInputMessage(){
    const titleErrorMessage = document.querySelector(".title-error-message");
    const authorErrorMessage = document.querySelector(".author-error-message");
    const pagesErrorMessage = document.querySelector(".pages-error-message");

    if (title.validity.valueMissing){
        titleErrorMessage.textContent = "Please enter the book's title."
    }

    if (author.validity.valueMissing){
        authorErrorMessage.textContent = "Please enter the author's name."
    }

    if (pages.validity.valueMissing){
        pagesErrorMessage.textContent = "Please enter the number of pages."
    }else if (pages.validity.rangeUnderflow){
        pagesErrorMessage.textContent = "Number can't be less than 1."
    }else{
        pagesErrorMessage.textContent = "Please enter a number."
    }
}

displayBooks();