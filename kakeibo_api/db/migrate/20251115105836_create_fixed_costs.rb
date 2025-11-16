class CreateFixedCosts < ActiveRecord::Migration[8.0]
  def change
    create_table :fixed_costs do |t|
      t.string :name, null: false
      t.integer :withdraw_day, null: false
      t.integer :budget, null: false
      t.integer :spent, null: false, default: 0
      t.references :bank_account, null: false, foreign_key: true

      t.timestamps
    end
  end
end
