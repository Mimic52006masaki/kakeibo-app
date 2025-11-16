class AddIsPaidToFixedCosts < ActiveRecord::Migration[8.0]
  def change
    add_column :fixed_costs, :is_paid, :boolean, default: false, null: false
  end
end