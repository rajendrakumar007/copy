const PaymentMethodSelector = () => {
  return (
    <div className="space-y-2">
      {["UPI", "Card", "Net Banking"].map((method) => (
        <label key={method} className="flex items-center gap-2">
          <input type="radio" name="payment" />
          {method}
        </label>
      ))}
    </div>
  );
};

export default PaymentMethodSelector;
