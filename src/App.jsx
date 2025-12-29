import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import { CartProvider } from "./hooks/CartProvider.jsx";
import Header from "./components/Header";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        <AppRouter />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;



