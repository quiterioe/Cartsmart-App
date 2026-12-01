export default function ShelfTag({ store, price, size, best, missing, compact, style }) {
  const dollars = price != null ? Math.floor(price) : null;
  const cents = price != null ? Math.round((price - Math.floor(price)) * 100).toString().padStart(2, '0') : null;
  return (
    <div
      className={'tag' + (best ? ' tag--best' : '') + (missing ? ' tag--missing' : '') + (compact ? ' tag--compact' : '')}
      style={style}
    >
      <div className="tag__store">{store}</div>
      {missing ? (
        <div className="tag__none">Not carried</div>
      ) : (
        <div className="tag__price" aria-label={`$${price.toFixed(2)}`}>
          <span className="tag__sign">$</span>
          <span className="tag__dollars">{dollars}</span>
          <span className="tag__cents">{cents}</span>
        </div>
      )}
      {size && <div className="tag__size">{size}</div>}
      {best && <div className="tag__flag">Lowest nearby</div>}
    </div>
  );
}
