function PizzaMenuFooter() {
  const currentTime = new Date().getHours();
  const openHour = 12;
  const closeHours = 22;
  const isOpen = currentTime > openHour && currentTime < closeHours;

  return (
    <footer className="footer">
      <div className="order">
        {isOpen ? (
          <>
            <p>
              We&apos;re open until {closeHours}:00. Come visit us or order
              online.
            </p>
            <button className="btn">Order Now</button>
          </>
        ) : (
          <p>
            Sorry, we&apos;re closed right now. We open at {openHour}:00 every
            day!
          </p>
        )}
      </div>
    </footer>
  );
}

export default PizzaMenuFooter;
