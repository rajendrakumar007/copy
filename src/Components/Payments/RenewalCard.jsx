import StatusBadge from "./StatusBadge";

const RenewalCard = ({ renewal }) => {
  return (
    <div className="bg-bgCard p-5 rounded-card shadow-sm">
      <h3 className="font-semibold">{renewal.policyId}</h3>
      <p className="text-textMuted mb-2">Renewal Date: {renewal.renewalDate}</p>

      <StatusBadge status={renewal.status} />
    </div>
  );
};

export default RenewalCard;
