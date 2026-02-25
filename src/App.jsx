import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/navigation";
import HomePage from "./pages/homepage";
import PriceChecker from "./pages/pricechecker";

function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Navigation />}>
<Route index element={<HomePage />} />
<Route path="price-checker" element={<PriceChecker />} />
</Route>
</Routes>
</BrowserRouter>
);
}

export default App;
