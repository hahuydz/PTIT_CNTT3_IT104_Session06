class Book {
    private id: number;
    private title: string;
    private author: string;
    private stock: number;
    private status: string;

    constructor(id: number, title: string, author: string, stock: number, status: string = "Đang có sẵn") {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
    }

    public getStock(): number {
        return this.stock;
    }

    public getStatus(): string {
        return this.status;
    }
}

class Member {
    private id: number;
    private name: string;
    private contact: string;
    private lendedBooks: LendedBook[];
    private status: string;

    constructor(id: number, name: string, contact: string, status: string = "Đang hoạt động") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = [];
        this.status = status;
    }

    public getId(): number {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public getContact(): string {
        return this.contact;
    }

    public getLendedBooks(): LendedBook[] {
        return this.lendedBooks;
    }

    public getStatus(): string {
        return this.status;
    }
}

class LendedBook {
    private memberId: number;
    private bookId: number;
    private dueDate: Date;

    constructor(memberId: number, bookId: number, dueDate: Date) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }

    public getMemberId(): number {
        return this.memberId;
    }

    public getBookId(): number {
        return this.bookId;
    }

    public getDueDate(): Date {
        return this.dueDate;
    }
}

class Library {
    private books: Book[];
    private members: Member[];

    constructor() {
        this.books = [];
        this.members = [];
    }

    public addBook(book: Book): void {
        this.books.push(book);
        console.log(`Đã thêm sách "${book.getTitle()}" vào thư viện.`);
    }

    public showBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện hiện không có sách nào.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(book => {
            console.log(`Mã số: ${book.getId()}, Tiêu đề: ${book.getTitle()}, Tác giả: ${book.getAuthor()}, Số lượng: ${book.getStock()}, Trạng thái: ${book.getStatus()}`);
        });
    }
}

const library = new Library();

const book1 = new Book(1, "Nhà giả kim", "Paulo Coelho", 5, "Đang có sẵn");
const book2 = new Book(2, "Dế mèn phiêu lưu ký", "Tô Hoài", 3, "Đang có sẵn");
const book3 = new Book(3, "Truyện Kiều", "Nguyễn Du", 2, "Đang có sẵn");

console.log("\nThêm sách vào thư viện:");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log("\nDanh sách sách trong thư viện:");
library.showBooks();