var books = [
  { title: "Wings of Fire", author: "A. P. J. Abdul Kalam", status: "Available" },
  { title: "The Alchemist", author: "Paulo Coelho", status: "Issued" },
  { title: "Ponniyin Selvan", author: "Kalki", status: "Available" },
  { title: "Harry Potter", author: "J. K. Rowling", status: "Available" }
];

function searchBook() {
  var word = document.getElementById("search").value.toLowerCase();
  var result = document.getElementById("result");
  var found = books.filter(function(book) {
    return book.title.toLowerCase().includes(word) ||
           book.author.toLowerCase().includes(word);
  });

  if (word === "") {
    result.innerHTML = "Please enter a book name or author.";
  } else if (found.length === 0) {
    result.innerHTML = "Book not found.";
  } else {
    result.innerHTML = "";
    found.forEach(function(book) {
      result.innerHTML += "<p><b>" + book.title + "</b><br>Author: " +
        book.author + "<br>Status: " + book.status + "</p>";
    });
  }
}
