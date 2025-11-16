require 'rails_helper'

RSpec.describe BankAccount, type: :model do
  it "valid with name & balance" do
    acc = BankAccount.new(name: "東北労働金庫", balance: 10000)
    expect(acc).to be_valid
  end

  it "invalid with negative balance" do
    acc = BankAccount.new(name: "住信SBIネット銀行", balance: -10)
    expect(acc).not_to be_valid
  end
end
