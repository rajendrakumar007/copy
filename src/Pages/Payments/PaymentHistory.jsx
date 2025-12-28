import payments from "../../data/payments/payments.json";
import PaymentTable from "../../components/payments/PaymentTable";

const PaymentHistory = () => {
  return (
    <div className="p-6 bg-bgBase min-h-screen">
      <h1 className="text-xl font-semibold mb-6">Payment History</h1>

      <PaymentTable payments={payments} />
    </div>
  );
};

export default PaymentHistory;
