let bookName = prompt('Nhập tên sách:');
let authorName = prompt('Nhập tên tác giá:');
let publicYear = +prompt('Nhập năm xuất bản:');
let price = parseFloat(prompt('Nhập giá tiền một cuốn:'));
let quantity = +prompt('Nhap số lượng nhập kho:');

let trueBookName = bookName.trim().toUpperCase();
let trueAuthorName = authorName.toUpperCase();

let bookID = authorName.slice(0, 3) + publicYear + '-' + (Math.floor(Math.random() * 1000) + 1);

let currentYear = 2026;
currentYear = Number(currentYear);
let bookAge = currentYear - publicYear;

let totalValue = price * quantity;

let shelves = Math.floor(Math.random() * 10) + 1;

console.log(`--- PHIẾU NHẬP KHO ---`);
console.log(`Mã sách: ${bookID}`);
console.log(`Tên sách: ${trueBookName}`);
console.log(`Tác giả: ${trueAuthorName}`);
console.log(`Năm xuất bản: ${publicYear}`);
console.log(`Tuổi sách: ${bookAge}`);
console.log(`Tổng giá trị: ${totalValue} VND`);
console.log(`Ngăn kệ gợi ý: Kệ số ${shelves}`);