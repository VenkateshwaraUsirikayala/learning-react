import PizzaMenuHeader from "./Pizza_Menu_Header";
import PizzaMenu from "./PizzaMenu";
import PizzaMenuFooter from "./PizzaMenuFooter";

function App() {
  return (
    <div className="container">
      <PizzaMenuHeader />
      <PizzaMenu />
      <PizzaMenuFooter />
    </div>
  );
}

export default App;
