import AddBook from "./pages/AddBook";
import BookList from "./pages/BookList";
import "./styles.css";

function App() {
  return (
    <div>
      <h1>EPUB Book Management</h1>

      {/* ADD BOOK FORM */}
      <AddBook />

      <hr />

      {/* BOOK LIST */}
      <BookList />
    </div>
  );
}

export default App;
