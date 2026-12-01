// Scrolling marquee strip under the hero. (prototype `Jm`)
// The run is rendered twice so the CSS animation can loop seamlessly;
// the copy is hidden from screen readers.

const TICKER_ITEMS = ["Cookies", "Cupcakes", "Layer cakes", "Build a box", "Baking kits", "Catering", "Order anytime"];

function TickerRun({ hidden }: { hidden: boolean }) {
  return (
    <div className="ticker__run" aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((item) => (
        <span key={item} className="ticker__item">
          {item}
          <svg viewBox="0 0 24 24" className="ticker__star" aria-hidden="true">
            <path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6-6.2-4.7-6.2 4.7 2.4-7.6L2 9.6h7.6z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker" role="marquee" aria-label={TICKER_ITEMS.join(", ")}>
      <div className="ticker__track">
        <TickerRun hidden={false} />
        <TickerRun hidden />
      </div>
    </div>
  );
}
