const PaymentTable = ({ payments }) => {
  return (
    <table className="w-full bg-bgCard rounded-card shadow-sm">
      <thead className="bg-bgMuted">
        <tr>
          <th className="p-3 text-left">Policy</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {payments.map((p) => (
          <tr key={p.paymentId} className="border-t">
            <td className="p-3">{p.policyId}</td>
            <td>₹{p.amount}</td>
            <td>{p.paymentStatus}</td>
            <td>{p.paymentDate}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PaymentTable;
