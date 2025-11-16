class Api::FixedCostsController < ApplicationController
  def index
    render json: FixedCost.includes(:bank_account).as_json(include: :bank_account)
  end

  def show
    fixed_cost = FixedCost.find(params[:id])
    render json: fixed_cost
  rescue ActiveRecord::RecordNotFound
    render json: { errors: ["FixedCost not found"] }, status: :not_found
  end

  def create
    cost = FixedCost.new(fixed_costs_params)
    if cost.save
      render json: cost, status: :created
    else
      render json: {errors: cost.errors.full_messages}, status: :unprocessable_entity
    end
  end

  def update
    cost = FixedCost.find(params[:id])

    if cost.update_with_account_logic(fixed_costs_params.to_h)
      render json: cost
    else
      render json: {errors: cost.errors.full_messages}, status: :unprocessable_entity
    end
  end

  def destroy
    FixedCost.find(params[:id]).destroy
    head :no_content
  end

  def pay
    fixed_cost = FixedCost.find(params[:id])
    fixed_cost.pay!
    render json: fixed_cost, status: :ok
  rescue ActiveRecord::RecordNotFound
    render json: { errors: ["FixedCost not found"] }, status: :not_found
  rescue => e
    render json: { errors: [e.message] }, status: :unprocessable_entity
  end

  def unpay
    fixed_cost = FixedCost.find(params[:id])
    fixed_cost.unpay!
    render json: fixed_cost, status: :ok
  rescue ActiveRecord::RecordNotFound
    render json: { errors: ["FixedCost not found"] }, status: :not_found
  rescue => e
    render json: { errors: [e.message] }, status: :unprocessable_entity
  end

  private

  def fixed_costs_params
    params.require(:fixed_cost).permit(:name, :withdraw_day, :budget, :spent, :bank_account_id)
  end
end
