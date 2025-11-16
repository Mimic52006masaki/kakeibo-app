class Api::BankAccountsController < ApplicationController
  def index
    render json: BankAccount.all
  end

  def create
    account = BankAccount.new(bank_account_params)
    if account.save
      render json: account, status: :created
    else
      render json: {errors: account.errors.full_messages}, status: :unprocessable_entity
    end
  end

  def update
    account = BankAccount.find(params[:id])
    if account.update(bank_account_params)
      render json: account
    else
      render json: {errors: account.errors.full_messages}, status: :unprocessable_entity
    end
  end

  def destroy
    account = BankAccount.find(params[:id])

    if account.fixed_costs.exists?
      return render json: {errors: "固定費が紐づいているため削除できません"}, status: :unprocessable_entity
    end

    account.destroy
    head :no_content
  end

  private

  def bank_account_params
    params.require(:bank_account).permit(:name, :balance)
  end
end
