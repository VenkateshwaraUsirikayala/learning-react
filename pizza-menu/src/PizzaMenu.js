import Pizza from "./Pizza";
import pizzaData from "./pizzaData";

function PizzaMenu() {
  return (
    <section className="menu">
      <h2>Our Menu</h2>

      {pizzaData?.length > 0 ? (
        <>
          <p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All
            from our stone oven, all organic, all delicious.
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza {...pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>No pizzas available at the moment.</p>
      )}
    </section>
  );
}

export default PizzaMenu;
