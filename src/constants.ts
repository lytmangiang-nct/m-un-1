import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Thẻ nào được sử dụng để tạo một liên kết siêu văn bản trong HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correctAnswer: 1,
    explanation: "Thẻ <a> (anchor) được dùng để tạo liên kết. Thuộc tính href xác định địa chỉ đích."
  },
  {
    id: 2,
    text: "Trong CSS, thuộc tính nào dùng để thay đổi màu nền của một phần tử?",
    options: ["color", "bg-color", "background-color", "back-color"],
    correctAnswer: 2,
    explanation: "background-color được dùng để thiết lập màu nền. Thuộc tính color dùng cho màu chữ."
  },
  {
    id: 3,
    text: "Đâu là cấu trúc đúng của một tài liệu HTML5?",
    options: [
      "<html><body><head></head></body></html>",
      "<!DOCTYPE html><html><head></head><body></body></html>",
      "<head><body><html></html></body></head>",
      "<!DOCTYPE html><body><head></head></body>"
    ],
    correctAnswer: 1,
    explanation: "Cấu trúc chuẩn bắt đầu bằng khai báo DOCTYPE, sau đó là thẻ html chứa head và body."
  },
  {
    id: 4,
    text: "Thẻ <img> dùng để chèn ảnh có thuộc tính bắt buộc nào để hiển thị nguồn ảnh?",
    options: ["link", "href", "src", "url"],
    correctAnswer: 2,
    explanation: "src (source) là thuộc tính chỉ định đường dẫn đến tệp hình ảnh."
  },
  {
    id: 5,
    text: "Để căn giữa một khối (block element) theo chiều ngang bằng CSS, ta dùng cách nào?",
    options: [
      "align: center",
      "text-align: center",
      "margin: 0 auto",
      "padding: center"
    ],
    correctAnswer: 2,
    explanation: "margin: 0 auto (hoặc margin-left: auto; margin-right: auto) giúp căn giữa các phần tử khối."
  },
  {
    id: 6,
    text: "Thẻ nào dùng để tạo danh sách có thứ tự (đánh số)?",
    options: ["<ul>", "<li>", "<ol>", "<list>"],
    correctAnswer: 2,
    explanation: "<ol> là Ordered List (danh sách có thứ tự). <ul> là Unordered List (danh sách dấu đầu dòng)."
  },
  {
    id: 7,
    text: "Trong CSS, giá trị 'fixed' của thuộc tính 'position' có ý nghĩa gì?",
    options: [
      "Cố định phần tử so với phần tử cha",
      "Cố định phần tử so với cửa sổ trình duyệt (viewport)",
      "Phần tử di chuyển theo luồng văn bản bình thường",
      "Phần tử bị ẩn đi"
    ],
    correctAnswer: 1,
    explanation: "position: fixed cố định phần tử tại một vị trí trên màn hình ngay cả khi cuộn trang."
  },
  {
    id: 8,
    text: "Thẻ <title> phải nằm trong cặp thẻ nào?",
    options: ["<body>", "<head>", "<footer>", "<meta>"],
    correctAnswer: 1,
    explanation: "Thẻ <title> chứa tiêu đề trang web hiển thị trên thanh tiêu đề trình duyệt và phải nằm trong <head>."
  },
  {
    id: 9,
    text: "Làm thế nào để chọn tất cả các thẻ <p> bên trong một <div> trong CSS?",
    options: ["div p", "div + p", "div.p", "p > div"],
    correctAnswer: 0,
    explanation: "Sử dụng bộ chọn hậu duệ (descendant selector) 'div p' để chọn mọi thẻ p nằm trong div."
  },
  {
    id: 10,
    text: "Thuộc tính CSS nào điều chỉnh khoảng cách giữa các dòng văn bản?",
    options: ["letter-spacing", "line-height", "word-spacing", "text-indent"],
    correctAnswer: 1,
    explanation: "line-height xác định chiều cao của dòng, từ đó thay đổi khoảng cách giữa các dòng."
  }
];
