import BuyButton from "@/components/BuyButton";
export default function Pricing() {
  return (
    <main>
      <h1>Plans</h1>
      <div className="plans">
        <div className="plan"><h2>Free</h2><p>The first labs of every chapter.</p></div>
        <div className="plan"><h2>Pro</h2><p>Every lab, chapter projects and certificates.</p><BuyButton interval="monthly" /> <BuyButton interval="yearly" /></div>
      </div>
    </main>
  );
}
