/*
    variable: biến : dùng để lưu trữ dữ liệu
    3 từ khóa để khai báo biến
        1. var
            + có thể khai báo lại
            + có thể gán lại giá trị
            + có hosting và truy cập được
            + phạm vi hoạt động function
        2. let
            + không thể khai báo lại
            + có thể gán lại giá trị
            + có hosting nhưng không truy cập được
            + pham vi là block scope
        3. const
            + không thể khai báo lại
            + không thể gán lại giá trị
            + có hosting nhưng không truy cập được
            + pham vi là block scope

    tên biến:
        + viết theo tên tiếng anh
        + tuân theo quy tắc con lạc đà camel case
        + không bắt đầu bằng số
        + tránh các từ khóa đặc biệt ( let, var, const, class...)
*/

var fullName = 'Hoàng Anh'
var fullName = 'Hoàng'
fullName = 'Anh'

let bookName = 'quả cam'
bookName = 'quả chanh'

let age = 20;

let islogin = true;

{
    var a = 6;
}

console.log(a);
