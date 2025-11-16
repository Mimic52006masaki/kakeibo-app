import FixedCostForm from "../components/FixedCostForm";
import FixedCostList from "../components/FixedCostList";

export default function FixedCosts({ costs, bankAccounts, loadCosts }) {
    return (
        <div className="space-y-6">
            <FixedCostForm bankAccounts={bankAccounts} onSuccess={loadCosts} />
            <FixedCostList costs={costs} bankAccounts={bankAccounts} loadCosts={loadCosts} />
        </div>
    );
}
