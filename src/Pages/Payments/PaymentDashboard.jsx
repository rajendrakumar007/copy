// import policies from "../../data/payments/policies.json";
import PaymentCard from "../../components/payments/PaymentCard";
import { policies } from "../Policies/Car";

const PaymentsDashboard = () => {
  // const policies = policies
  // console.log(JSON.stringify(policies.policies));
  return (
    <div className="p-6 bg-bgBase min-h-screen">
      <h1 className="text-2xl font-bold text-textPrimary mb-6">
        Payments Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {policies.map((policy) => (
          <PaymentCard key={policy.id} policy={policy} />
        ))}
      </div>
    </div>
  );
};

export default PaymentsDashboard;
