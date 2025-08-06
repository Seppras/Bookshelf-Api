const {
  addBookshelfHandler,
  getAllBookshelfHandler,
  getBookshelIdHandler,
  putBookshelfIdHandler,
  deleteBookshelfIdHandler,
} = require("./handler");

const routes = [
  {
    method: "POST",
    path: "/books",
    handler: addBookshelfHandler,
  },
  {
    method: "GET",
    path: "/books",
    handler: getAllBookshelfHandler,
  },
  {
    method: "GET",
    path: "/books/{bookId}",
    handler: getBookshelIdHandler,
  },
  {
    method: "PUT",
    path: "/books/{bookId}",
    handler: putBookshelfIdHandler,
  },
  {
    method: "DELETE",
    path: "/books/{bookId}",
    handler: deleteBookshelfIdHandler,
  },
];

module.exports = routes;
