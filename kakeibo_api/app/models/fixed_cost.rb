class FixedCost < ApplicationRecord
  belongs_to :bank_account

  validates :name, presence: true
  validates :withdraw_day, inclusion: {in: 1..31}
  validates :budget, numericality: {greater_than_or_equal_to: 0}
  validates :spent, numericality: {greater_than_or_equal_to: 0}

  # 口座変更時の支出補正ロジック
  def update_with_account_logic(params)
    old_account = bank_account
    new_account = params[:bank_account_id] ? BankAccount.find(params[:bank_account_id]) : old_account

    ActiveRecord::Base.transaction do
      # spentがあるなら旧口座に戻す
      if old_account != new_account && spent > 0
        old_account.update!(balance: old_account.balance + spent)

        # 新口座に十分な残高があるか
        raise ActiveRecord::Rollback if new_account.balance < spent
        new_account.update!(balance: new_account.balance - spent)
      end
      update!(params)
    end
    true
  rescue
    false
  end

  # 支払い処理
  def pay!
    raise '支払いが完了しています。' if is_paid?
    raise '口座の残高が不足しています。' if bank_account.balance < budget

    transaction do
      update!(spent: budget, is_paid: true)
      bank_account.decrement!(:balance, budget)
    end
  end

  # 支払い取り消し処理
  def unpay!
    raise '支払いが完了していません。' unless is_paid?

    transaction do
      update!(spent: 0, is_paid: false)
      bank_account.increment!(:balance, budget)
    end
  end

  def is_paid?
    self.is_paid
  end

  def as_json(options = {})
    super(options.merge(include: :bank_account))
  end
end
