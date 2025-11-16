class BankAccount < ApplicationRecord
  has_many :fixed_costs, dependent: :restrict_with_error

  validates :name, presence: true
  validates :balance, numericality: {greater_than_or_equal_to: 0}
end
