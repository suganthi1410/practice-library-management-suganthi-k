// Step 1: To create a Base Class
// class : LibraryItem,Properties :title, id, isAvailable
//Methods: checkout() and returnItem()

class LibraryItem{
    constructor(title,id) {
        this.title = title;
        this.id = id;
        this.isAvailable = true;
    
}
 checkOut() {
    if (this.isAvailable) {
      this.isAvailable = false;
      console.log(`${this.title} has been checked out.`);
    } else {
      console.log(`${this.title} is not available.`);
    }
  }

  returnItem() {
    this.isAvailable = true;
    console.log(`${this.title} has been returned.`);
  }
}
// Create child classes Book, DVD, and Magazine 
//child class Book
class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id);
    this.author = author;
    this.genre = genre;
  }

  getBookInfo() {
    console.log(`${this.title} by ${this.author} — Genre: ${this.genre}`);
  }
}

//childclass DVD
class DVD extends LibraryItem {
  constructor(title, id, director, duration) {
    super(title, id);
    this.director = director;
    this.duration = duration;
  }

  getDVDInfo() {
    console.log(`${this.title} directed by ${this.director} — Duration: ${this.duration} mins`);
  }
}
 
//child class magazine 
class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher) {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }

  getMagazineInfo() {
    console.log(`${this.title} — Issue ${this.issueNumber}, Publisher: ${this.publisher}`);
  }
}

// Creating instances of each class and test the shared and unique methods.
// Tamil Books
const book1 = new Book("Ponniyin Selvan", 101, "Kalki", "Historical Fiction");
const book2 = new Book("Sivagamiyin Sabatham", 102, "Kalki", "Historical Romance");

// Tamil DVD
const dvd1 = new DVD("Baahubali", 201, "S. S. Rajamouli", 167);

// Tamil Magazine
const mag1 = new Magazine("Ananda Vikatan", 301, 202, "Vikatan Publications");
// Testing 
// Use inherited methods like checkOut() and returnItem() to manage the availability of items.
book1.checkOut();
book1.returnItem();

dvd1.checkOut();
mag1.checkOut();

//Test accessing and displaying unique properties of each child class.
book1.getBookInfo();
book2.getBookInfo();
dvd1.getDVDInfo();
mag1.getMagazineInfo();