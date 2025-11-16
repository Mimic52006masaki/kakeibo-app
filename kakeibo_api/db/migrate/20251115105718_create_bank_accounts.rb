class CreateBankAccounts < ActiveRecord::Migration[8.0]
  def change
    create_table :bank_accounts do |t|
      t.string :name, null: false
      t.integer :balance, null: false, default: 0

      t.timestamps
    end
  end
end
