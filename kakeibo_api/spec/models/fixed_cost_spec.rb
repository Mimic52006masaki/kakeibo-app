require 'rails_helper'

RSpec.describe FixedCost, type: :model do
  let(:account1) {BankAccount.create!(name: "A", balance: 10000)}
  let(:account2) {BankAccount.create!(name: "B", balance: 5000)}

  it "Move spent when account changes" do
    cost = FixedCost.create!(
      name: "家賃",
      withdraw_day: 25,
      budget: 50000,
      spent: 2000,
      bank_account: account1
    )

    # account1 残高: 10000 → 10000 - 2000 = 8000 (spent 反映)
    account1.update!(balance: account1.balance - 2000)

    cost.update_with_account_logic(bank_account_id: account2.id)

    expect(account1.reload.balance).to eq(8000 + 2000)
    expect(account2.reload.balance).to eq(5000 - 2000)
  end
end
