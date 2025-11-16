Rails.application.routes.draw do
  namespace :api do
    resources :bank_accounts
    resources :fixed_costs do
      member do
        post :pay
        post :unpay
      end
    end
  end
end
