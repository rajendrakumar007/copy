import { FaCheckCircle, FaShieldAlt, FaArrowRight } from "react-icons/fa";

const PaymentCard = ({ policy, onPay }) => {
  if (!policy) return null;
  console.log(policy);

  return (
    <div className="bg-bgCard rounded-2xl shadow-md p-6 w-full max-w-md">
      {/* Policy Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 rounded-xl bg-primaryLight/20 text-primary">
          <FaShieldAlt size={22} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-textPrimary">
            {policy.policyName}
          </h2>
          <p className="text-sm text-textMuted">
            Coverage up to ${policy.cover.toLocaleString()}
          </p>
        </div>
      </div>

      <hr className="border-borderDefault my-4" />

      {/*  Benefits */}
      <ul className="space-y-3 text-sm text-textSecondary">
        {policy.perks.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <FaCheckCircle className="text-accent" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Premium Section */}
      <div className="mt-6 bg-bgMuted rounded-xl p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-textMuted">Annual Premium</p>
          <p className="text-2xl font-bold text-textPrimary">
            ${policy.price.toLocaleString()}
            <span className="text-sm font-medium text-textMuted"> /year</span>
          </p>
        </div>

        {policy.discountLabel && (
          <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
            {policy.discountLabel}
          </span>
        )}
      </div>

      {/* Pay CTA */}
      <button
        onClick={() => onPay(policy)}
        className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
      >
        Pay Premium <FaArrowRight />
      </button>

      {/* Helper text */}
      <p className="text-xs text-textMuted text-center mt-3">
        Secure payment • Receipt generated instantly
      </p>
    </div>
  );
};

export default PaymentCard;
