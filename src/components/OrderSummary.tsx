interface OrderSummaryProps {
  ingredientPrice: number;
  totalPrice: number;
}

export default function OrderSummary({
  ingredientPrice,
  totalPrice,
}: OrderSummaryProps) {
  return (
    <div
      className="card order-summary"
      style={{ width: "22rem", order: "2", height: "190px" }}
    >
      <div className="w-100">
        <div className="pd-4">
          <p className="f-weight">Sipariş Toplamı</p>
          <div className="d-flex mb-2">
            <span className="me-5 pr-50">Seçimler</span>
            <span>{ingredientPrice}&#8378;</span>
          </div>
          <div className="d-flex f-weight">
            <span className="me-5 red-special pr-60">Toplam</span>
            <span className="red-special">{totalPrice}&#8378;</span>
          </div>
        </div>
      </div>
    </div>
  );
}