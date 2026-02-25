import { useEffect } from "react";

function HomePage() {

useEffect(() => {
document.title = "Home";
}, []);

return (
<div className="container">
<div className="card">
<h3>CONCEPT EXPLANATION</h3>

<p><b>Conditional Rendering</b>
<br />Displays a component based on a condition. In this app, the billing details are only shown after clicking the Calculate button.</p>

<p><b>useEffect Hook</b>
<br />Is used to run code when the component loads. We use it to update the browser tab title based on the current page.</p>

<p><b>Routing & Navigation</b>
<br />Navigation between pages using BrowserRouter, Routes, Route, Link, and Outlet components. This allows us to create a multi-page experience without full page reloads.</p>
</div>
</div>
);
}
export default HomePage;
