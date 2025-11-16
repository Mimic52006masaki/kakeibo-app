import BankAccountForm from "../components/BankAccountForm";
import BankAccountList from "../components/BankAccountList";

export default function BankAccounts({ accounts, load }) {
    return (
        <div className="space-y-6">
            <BankAccountForm onSuccess={load} />
            <BankAccountList accounts={accounts} load={load} />
        </div>
    )
}
