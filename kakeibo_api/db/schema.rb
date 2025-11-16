# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.0].define(version: 2025_11_16_025407) do
  create_table "bank_accounts", force: :cascade do |t|
    t.string "name", null: false
    t.integer "balance", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  create_table "fixed_costs", force: :cascade do |t|
    t.string "name", null: false
    t.integer "withdraw_day", null: false
    t.integer "budget", null: false
    t.integer "spent", default: 0, null: false
    t.integer "bank_account_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.boolean "is_paid", default: false, null: false
    t.index ["bank_account_id"], name: "index_fixed_costs_on_bank_account_id"
  end

  add_foreign_key "fixed_costs", "bank_accounts"
end
