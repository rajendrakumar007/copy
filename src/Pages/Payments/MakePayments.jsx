import { useParams } from "react-router-dom";
import PaymentMethodSelector from "../../components/payments/PaymentMethodSelector";
import PaymentCard from "../../components/payments/PaymentCard";
import { policies } from "../Policies/Car";

const MakePayment = () => {
  const { policyId } = useParams();
  const policy = policies.find((p) => p.id === policyId);
  // const policy = policies[0];

  return (
    <div className="p-6 bg-bgBase min-h-screen">
      <h1 className="text-xl font-semibold mb-4">Make Payment – {policyId}</h1>

      <div className="bg-bgCard p-6 rounded-card shadow-sm max-w-md">
        <p className="mb-4 text-textSecondary">
          Amount: <span className="font-semibold">₹6,499</span>
        </p>

        {/* <PaymentMethodSelector /> */}
        <PaymentCard policy={policy} />

        {/* <button className="mt-6 w-full bg-primary text-textInverted py-2 rounded-md hover:bg-primaryDark">
          Confirm Payment
        </button> */}
      </div>
    </div>
  );
};

export default MakePayment;

// const MakePayment = () => {
//   const loadRazorpay = () => {
//     if (!window.Razorpay) {
//       alert("Razorpay SDK failed to load");
//       return;
//     }

//     const options = {
//       key: "rzp_test_xxxxxxxx", // YOUR TEST KEY ID
//       amount: 50000, // amount in paise = ₹500
//       currency: "INR",
//       name: "SelfServe Payments",
//       description: "Policy Premium Payment (Test)",
//       image: "/logo.png",

//       handler: function (response) {
//         console.log("PAYMENT SUCCESS", response);
//         alert("Payment Successful ✅");
//       },

//       prefill: {
//         name: "Bruce Wayne",
//         email: "bruce@wayneenterprises.com",
//         contact: "9999999999",
//       },

//       theme: {
//         color: "#2563EB",
//       },
//     };

//     const rzp = new window.Razorpay(options);

//     rzp.on("payment.failed", function (response) {
//       console.log("PAYMENT FAILED", response);
//       alert("Payment Failed ❌");
//     });

//     rzp.open();
//   };

//   return (
//     <button
//       onClick={loadRazorpay}
//       className="bg-primary text-white px-6 py-3 rounded-lg"
//     >
//       Pay Now
//     </button>
//   );
// };

// export default MakePayment;
