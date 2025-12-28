import renewals from "../../data/payments/renewals.json";
import RenewalCard from "../../components/payments/RenewalCard";

const RenewalOverview = () => {
  return (
    <div className="p-6 bg-bgBase min-h-screen">
      <h1 className="text-xl font-semibold mb-6">Renewals</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {renewals.map((r) => (
          <RenewalCard key={r.renewalId} renewal={r} />
        ))}
      </div>
    </div>
  );
};

export default RenewalOverview;
