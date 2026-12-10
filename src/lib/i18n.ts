export type Locale = "en" | "he";

export interface Translations {
  // Navigation
  nav_dashboard: string;
  nav_transactions: string;
  nav_import_csv: string;
  nav_categories: string;
  budget_summary_income: string;
  budget_summary_expenses: string;
  budget_summary_net: string;
  budget_summary_subtitle: string;
  budget_all_categories: string;
  nav_recurring: string;
  nav_tasks: string;
  nav_debts: string;
  nav_simulation: string;
  nav_settings: string;
  nav_admin: string;
  nav_sign_out: string;
  nav_search_placeholder: string;
  nav_brand: string;
  nav_more: string;
  nav_more_close: string;

  // Global search
  search_placeholder: string;
  search_no_results: string;
  search_group_heading: string;

  // Book switcher
  book_active: string;
  book_new: string;
  book_name: string;
  book_color: string;
  book_name_placeholder: string;
  book_cancel: string;
  book_creating: string;
  book_create: string;

  // Month switcher
  month_today: string;

  // Dashboard
  dashboard_title: string;
  dashboard_delete_confirm: string;
  dashboard_income: string;
  dashboard_expenses: string;
  dashboard_net: string;
  dashboard_monthly_limits: string;
  dashboard_expenses_by_category: string;
  dashboard_income_by_category: string;
  dashboard_income_vs_expenses: string;
  dashboard_income_legend: string;
  dashboard_expense_legend: string;
  dashboard_top_merchants: string;
  dashboard_recent_transactions: string;
  dashboard_no_transactions: string;
  dashboard_edit_transaction: string;
  dashboard_no_category_transactions: string;
  dashboard_income_wrong_category: string;
  dashboard_income_missing_category: string;
  dashboard_budget_over: string;
  dashboard_budget_left: string;

  // Transactions page
  transactions_title: string;
  transactions_last_updated: string;
  transactions_last_updated_never: string;
  transactions_search_placeholder: string;
  transactions_all_types: string;
  transactions_expense: string;
  transactions_income: string;
  transactions_all_categories: string;
  transactions_all_tags: string;
  transactions_clear: string;
  transactions_no_results: string;
  transactions_edit: string;
  transactions_move_to_book: string;
  transactions_delete: string;
  transactions_edit_dialog_title: string;
  transactions_move_dialog_title: string;
  transactions_select_book: string;
  transactions_cancel: string;
  transactions_moving: string;
  transactions_move: string;
  transactions_delete_confirm: string;
  transactions_convert_to_recurring: string;
  transactions_recurring_dialog_title: string;
  transactions_recurring_cadence: string;
  transactions_recurring_converting: string;
  transactions_recurring_convert: string;

  // Categories page
  categories_title: string;
  categories_expenses_tab: string;
  categories_income_tab: string;
  categories_add_expense: string;
  categories_add_income: string;
  categories_no_categories: string;
  categories_limit_prefix: string;
  categories_limit_per_month: string;
  categories_unpin: string;
  categories_pin: string;
  categories_limit: string;
  categories_edit_title: string;
  categories_new_expense_title: string;
  categories_new_income_title: string;
  categories_name: string;
  categories_icon: string;
  categories_color: string;
  categories_name_placeholder: string;
  categories_cancel: string;
  categories_saving: string;
  categories_save: string;
  categories_create: string;
  categories_limit_dialog_prefix: string;
  categories_limit_input_label: string;
  categories_limit_placeholder: string;
  categories_limit_hint: string;
  categories_limit_period: string;
  categories_limit_period_monthly: string;
  categories_limit_period_yearly: string;
  categories_limit_yearly_equiv: string;
  categories_limit_per_year: string;
  categories_delete_confirm: string;
  categories_name_en: string;
  categories_name_en_placeholder: string;
  categories_translate: string;
  categories_translating: string;
  dashboard_budget: string;

  // Monthly budget editor
  monthly_budget_title: string;
  monthly_budget_save: string;
  monthly_budget_saved: string;
  monthly_budget_save_error: string;
  monthly_budget_loading: string;
  monthly_budget_total: string;
  monthly_budget_income: string;
  monthly_budget_income_total_hint: string;
  monthly_budget_section_income: string;
  monthly_budget_section_expenses: string;
  monthly_budget_debts_hint: string;
  monthly_budget_received: string;
  monthly_budget_copy_sim: string;
  monthly_budget_copy_sim_done: string;
  monthly_budget_copy_sim_empty: string;
  monthly_budget_copy_sim_whatif: string;
  monthly_budget_copy_sim_error: string;
  monthly_budget_left: string;
  monthly_budget_not_set: string;
  monthly_budget_seeded_previous: string;
  monthly_budget_seeded_legacy: string;
  monthly_budget_col_category: string;
  monthly_budget_col_recurring: string;
  monthly_budget_col_prev: string;
  monthly_budget_col_avg3: string;
  monthly_budget_col_budget: string;
  monthly_budget_spent: string;
  monthly_budget_cleanup: string;
  monthly_budget_cleanup_applied: string;
  monthly_budget_suggest: string;
  monthly_budget_suggesting: string;
  monthly_budget_suggest_error: string;
  monthly_budget_suggest_title: string;
  monthly_budget_suggest_apply: string;
  monthly_budget_suggest_applied: string;
  monthly_budget_suggest_empty: string;
  monthly_budget_suggest_remove: string;
  monthly_budget_suggest_amount: string;
  monthly_budget_suggest_kept: string;
  monthly_budget_below_recurring: string;
  monthly_budget_tx_count: string;
  monthly_budget_no_transactions: string;
  monthly_budget_over_income: string;

  // Settings page
  settings_title: string;
  settings_preferences: string;
  settings_currency: string;
  settings_month_start: string;
  settings_month_start_desc: string;
  settings_month_start_option: string;
  settings_language: string;
  settings_books: string;
  settings_books_description: string;
  settings_active: string;
  settings_account: string;
  settings_sign_out: string;
  settings_edit_book_title: string;
  settings_book_name: string;
  settings_book_color: string;
  settings_cancel: string;
  settings_saving: string;
  settings_save: string;
  settings_one_book_required: string;
  settings_delete_book_confirm: string;
  settings_rebuild_memory: string;
  settings_rebuild_memory_desc: string;
  settings_rebuilding: string;
  settings_rebuild_done: string;

  settings_max_title: string;
  settings_max_description: string;
  settings_max_secrets_title: string;
  settings_max_secrets_steps: string;
  settings_max_run_workflow: string;
  settings_max_last_sync: string;
  settings_max_never: string;
  settings_max_status_ok: string;
  settings_max_status_error: string;
  settings_max_status_running: string;
  settings_max_imported: string;
  settings_max_book: string;

  settings_alerts_title: string;
  settings_alerts_description: string;
  settings_alerts_email_enabled: string;
  settings_alerts_email_override: string;
  settings_alerts_email_placeholder: string;
  settings_alerts_saved: string;
  settings_alerts_test: string;
  settings_alerts_testing: string;
  settings_alerts_test_ok: string;
  settings_alerts_test_fail: string;

  settings_ai_title: string;
  settings_ai_description: string;
  settings_ai_new_token: string;
  settings_ai_token_name_placeholder: string;
  settings_ai_scope_read: string;
  settings_ai_scope_write: string;
  settings_ai_scope_write_hint: string;
  settings_ai_create: string;
  settings_ai_token_once: string;
  settings_ai_copy_token: string;
  settings_ai_last_used: string;
  settings_ai_never_used: string;
  settings_ai_revoke: string;
  settings_ai_revoke_title: string;
  settings_ai_revoke_confirm: string;
  settings_ai_connect_title: string;
  settings_ai_endpoint: string;
  settings_ai_cursor: string;
  settings_ai_claude: string;
  settings_ai_chatgpt_note: string;

  // Login page
  login_title: string;
  login_sign_in_description: string;
  login_email: string;
  login_password: string;
  login_email_placeholder: string;
  login_password_signin_placeholder: string;
  login_signing_in: string;
  login_sign_in: string;
  login_account_blocked: string;
  login_sign_out_blocked: string;
  login_error_invalid_email: string;
  login_error_wrong_password: string;
  login_error_disabled: string;
  login_error_too_many_requests: string;
  login_error_popup_closed: string;
  login_error_generic: string;

  // Admin
  admin_title: string;
  admin_privacy_note: string;
  admin_accounts: string;
  admin_accounts_description: string;
  admin_loading: string;
  admin_empty: string;
  admin_refresh: string;
  admin_create: string;
  admin_create_title: string;
  admin_creating: string;
  admin_created: string;
  admin_create_hint: string;
  admin_email: string;
  admin_email_placeholder: string;
  admin_name: string;
  admin_name_placeholder: string;
  admin_cancel: string;
  admin_you: string;
  admin_status_active: string;
  admin_status_disabled: string;
  admin_status_unprovisioned: string;
  admin_last_login: string;
  admin_never_logged_in: string;
  admin_enable: string;
  admin_disable: string;
  admin_enable_title: string;
  admin_disable_title: string;
  admin_enable_confirm: string;
  admin_disable_confirm: string;
  admin_enabled: string;
  admin_disabled: string;
  admin_reset_password: string;
  admin_reset_ready: string;
  admin_reset_link_title: string;
  admin_reset_link_description: string;
  admin_copy_link: string;
  admin_link_copied: string;
  admin_delete: string;
  admin_delete_title: string;
  admin_delete_confirm: string;
  admin_delete_type_email: string;
  admin_delete_email_mismatch: string;
  admin_deleting: string;
  admin_deleted: string;
  admin_error_generic: string;

  // Import CSV
  import_title: string;
  import_step_upload: string;
  import_step_map: string;
  import_step_review: string;
  import_step_done: string;
  import_upload_title: string;
  import_upload_subtitle: string;
  import_choose_file: string;
  import_detected_format: string;
  import_xlsx_unsupported: string;
  import_map_title: string;
  import_map_detected: string;
  import_date_col: string;
  import_date_format: string;
  import_date_format_auto: string;
  import_date_format_dmy: string;
  import_date_format_mdy: string;
  import_date_format_ymd: string;
  import_merchant_col: string;
  import_none: string;
  import_debit_credit_toggle: string;
  import_debit_col: string;
  import_credit_col: string;
  import_amount_col: string;
  import_negative_expense: string;
  import_back: string;
  import_preview: string;
  import_bulk_assign: string;
  import_all_rows: string;
  import_col_skip: string;
  import_col_date: string;
  import_col_merchant: string;
  import_col_amount: string;
  import_col_category: string;
  import_col_book: string;
  import_col_tags: string;
  import_duplicates: string;
  import_duplicate_badge: string;
  import_other_book_badge: string;
  import_other_book_fallback: string;
  import_deleted_badge: string;
  import_duplicate_check_failed: string;
  import_auto_hint: string;
  import_importing: string;
  import_done_title: string;
  import_another: string;
  import_go_dashboard: string;
  import_desktop_only: string;

  // Recurring page
  recurring_title: string;
  recurring_add: string;
  recurring_no_items: string;
  recurring_next: string;
  recurring_edit_title: string;
  recurring_new_title: string;
  recurring_expense: string;
  recurring_income: string;
  recurring_amount: string;
  recurring_cadence: string;
  recurring_weekly: string;
  recurring_monthly: string;
  recurring_yearly: string;
  recurring_category: string;
  recurring_merchant: string;
  recurring_merchant_placeholder: string;
  recurring_note: string;
  recurring_note_placeholder: string;
  recurring_amount_placeholder: string;
  recurring_active: string;
  recurring_cancel: string;
  recurring_saving: string;
  recurring_save: string;
  recurring_create: string;
  recurring_delete_confirm: string;
  recurring_add_to_transaction: string;
  recurring_added_to_transaction: string;
  recurring_add_to_transaction_error: string;
  recurring_suggestions_title: string;
  recurring_suggestions_subtitle: string;
  recurring_suggestions_empty: string;
  recurring_suggestions_seen: string;
  recurring_suggestions_accept: string;
  recurring_suggestions_dismiss: string;
  recurring_suggestions_accepted: string;
  recurring_suggestions_accept_error: string;
  recurring_suggestions_day: string;

  // Tasks page
  tasks_title: string;
  tasks_add: string;
  tasks_no_items: string;
  tasks_tab_open: string;
  tasks_tab_done: string;
  tasks_tab_all: string;
  tasks_edit_title: string;
  tasks_new_title: string;
  tasks_title_label: string;
  tasks_title_placeholder: string;
  tasks_note: string;
  tasks_note_placeholder: string;
  tasks_end_date: string;
  tasks_cost_frequency: string;
  tasks_freq_once: string;
  tasks_freq_monthly: string;
  tasks_freq_yearly: string;
  tasks_possible_savings: string;
  tasks_projected_yearly: string;
  tasks_overdue: string;
  tasks_due: string;
  tasks_mark_done: string;
  tasks_mark_open: string;
  tasks_attach_transactions: string;
  tasks_search_transactions: string;
  tasks_no_matching_transactions: string;
  tasks_attached: string;
  tasks_cancel: string;
  tasks_saving: string;
  tasks_save: string;
  tasks_create: string;
  tasks_delete: string;
  tasks_delete_confirm: string;
  tasks_status_open: string;
  tasks_status_done: string;

  // Debts & snowball
  debts_title: string;
  debts_subtitle: string;
  debts_add: string;
  debts_edit_title: string;
  debts_new_title: string;
  debts_name: string;
  debts_name_placeholder: string;
  debts_balance: string;
  debts_monthly_payment: string;
  debts_monthly_payment_hint: string;
  debts_monthly_badge: string;
  debts_interest_rate: string;
  debts_interest_rate_hint: string;
  debts_interest_badge: string;
  debts_interest_type_fixed: string;
  debts_interest_type_prime: string;
  debts_prime_label: string;
  debts_prime_sign_toggle: string;
  debts_prime_hint: string;
  debts_expected_interest: string;
  debts_expected_interest_detail: string;
  debts_interest_never: string;
  debts_interest_summary: string;
  debts_interest_summary_hint: string;
  debts_interest_months: string;
  debts_total: string;
  debts_total_hint: string;
  debts_due_date: string;
  debts_due_date_hint: string;
  debts_due_date_clear: string;
  debts_due_badge: string;
  debts_due_soon: string;
  debts_due_today: string;
  debts_overdue: string;
  debts_interest_ongoing_title: string;
  debts_interest_ongoing_label: string;
  debts_interest_ongoing_amount: string;
  debts_interest_ongoing_hint: string;
  debts_interest_until_paid: string;
  debts_pay_first: string;
  debts_pay_first_hint: string;
  debts_pay_first_badge: string;
  debts_order_hint: string;
  debts_order_no_plan: string;
  debts_order_reset: string;
  debts_order_drag: string;
  debts_order_save_error: string;
  debts_closes_badge: string;
  payoff_order_hint: string;
  payoff_order_change: string;
  debts_note: string;
  debts_note_placeholder: string;
  debts_category: string;
  debts_status: string;
  debts_status_open: string;
  debts_status_paid: string;
  debts_tab_open: string;
  debts_tab_paid: string;
  debts_tab_all: string;
  debts_no_items: string;
  debts_attach_transactions: string;
  debts_attached: string;
  debts_search_transactions: string;
  debts_no_matching_transactions: string;
  debts_recognition_merchants: string;
  debts_recognition_hint: string;
  debts_attach_prefill_hint: string;
  debts_save: string;
  debts_saving: string;
  debts_create: string;
  debts_cancel: string;
  debts_delete: string;
  debts_delete_confirm_title: string;
  debts_delete_confirm: string;
  debts_saved: string;
  debts_save_error: string;
  debts_deleted: string;
  debts_mark_paid: string;
  debts_mark_open: string;
  debts_celebration_title: string;
  debts_recurring_synced: string;
  debts_balance_updated: string;
  debts_load_error: string;
  debts_loading: string;

  // Debt payoff (simulation tab)
  payoff_subtitle: string;
  payoff_manage_debts: string;
  payoff_no_debts: string;
  payoff_loading: string;
  payoff_load_error: string;
  payoff_settings_title: string;
  payoff_available_monthly: string;
  payoff_available_monthly_hint: string;
  payoff_use_budget_net: string;
  payoff_use_budget_done: string;
  payoff_use_budget_empty: string;
  payoff_ef_months: string;
  payoff_ef_months_hint: string;
  payoff_ef_income: string;
  payoff_ef_income_hint: string;
  payoff_one_time: string;
  payoff_one_time_hint: string;
  payoff_one_time_add: string;
  payoff_one_time_label: string;
  payoff_one_time_label_placeholder: string;
  payoff_one_time_amount: string;
  payoff_one_time_month: string;
  payoff_one_time_past: string;
  payoff_one_time_remove: string;
  payoff_save_plan: string;
  payoff_saving: string;
  payoff_plan_saved: string;
  payoff_plan_save_error: string;
  payoff_results_title: string;
  payoff_step1: string;
  payoff_step2: string;
  payoff_step3: string;
  payoff_months: string;
  payoff_step_until: string;
  payoff_step_none: string;
  payoff_step_same_month: string;
  payoff_stuck_mins: string;
  payoff_stuck_max: string;
  payoff_ef_target: string;
  payoff_payoff_at: string;
  payoff_no_available: string;
  payoff_free_by: string;
  payoff_free_in: string;
  payoff_debt_now: string;
  payoff_debts_count: string;
  payoff_balance_label: string;
  payoff_timeline_title: string;
  payoff_timeline_hint: string;
  payoff_timeline_today: string;
  payoff_timeline_fund_done: string;
  payoff_timeline_free: string;
  payoff_timeline_not_paid: string;
  payoff_total_interest: string;
  payoff_total_interest_hint: string;
  payoff_interest_label: string;
  payoff_after_due: string;
  payoff_schedule_show: string;
  payoff_schedule_title: string;
  payoff_schedule_desc: string;
  payoff_schedule_empty: string;
  payoff_schedule_step1: string;
  payoff_schedule_step2: string;
  payoff_schedule_step3: string;
  payoff_schedule_in: string;
  payoff_schedule_interest: string;
  payoff_schedule_paid: string;
  payoff_schedule_debt_left: string;
  payoff_schedule_available: string;
  payoff_schedule_one_time: string;
  payoff_schedule_col_debt: string;
  payoff_schedule_col_start: string;
  payoff_schedule_col_interest: string;
  payoff_schedule_col_paid: string;
  payoff_schedule_col_left: string;
  payoff_schedule_paid_off: string;
  payoff_schedule_ef: string;
  payoff_schedule_unused: string;

  // Simulation page
  simulation_title: string;
  simulation_subtitle: string;
  simulation_tab_budget: string;
  simulation_tab_payoff: string;
  simulation_loading: string;
  simulation_load_error: string;
  simulation_save: string;
  simulation_saving: string;
  simulation_saved: string;
  simulation_save_error: string;
  simulation_reset: string;
  simulation_reset_confirm_title: string;
  simulation_reset_confirm: string;
  simulation_cancel: string;
  simulation_add: string;
  simulation_add_whatif: string;
  simulation_add_whatif_title: string;
  simulation_whatif_name: string;
  simulation_whatif_name_placeholder: string;
  simulation_whatif_type: string;
  simulation_whatif_hint: string;
  simulation_whatif_badge: string;
  simulation_remove_whatif: string;
  simulation_no_categories: string;
  simulation_section_income: string;
  simulation_section_expenses: string;
  simulation_col_category: string;
  simulation_col_recurring: string;
  simulation_col_prev: string;
  simulation_col_avg3: string;
  simulation_col_sim: string;
  simulation_totals_title: string;
  simulation_total_income: string;
  simulation_total_expenses: string;
  simulation_total_net: string;
  simulation_section_debts: string;
  simulation_debts_hint: string;
  simulation_debts_fill: string;
  simulation_debts_filled: string;
  simulation_col_debt: string;
  simulation_debt_balance: string;
  simulation_debts_required: string;
  simulation_debts_available: string;
  simulation_debts_available_hint: string;
  simulation_debts_covered: string;
  simulation_debts_short: string;
  simulation_debts_below_required: string;

  // Transaction form
  form_add_title: string;
  form_expense: string;
  form_income: string;
  form_amount: string;
  form_date: string;
  form_category: string;
  form_book: string;
  form_merchant: string;
  form_merchant_placeholder: string;
  form_note: string;
  form_note_placeholder: string;
  form_installment: string;
  form_tags: string;
  form_tag_placeholder: string;
  form_add_tag: string;
  form_auto_suggested: string;
  form_suggested_prefix: string;
  form_receipt: string;
  form_attach_photo: string;
  form_receipt_attached: string;
  form_cancel: string;
  form_saving: string;
  form_save_changes: string;
  form_add_transaction: string;

  // Category picker
  picker_placeholder: string;
  picker_search: string;
  picker_no_category: string;
  picker_pinned: string;
  picker_all: string;
  picker_create_new: string;
  picker_new_category_title: string;
  picker_name: string;
  picker_icon: string;
  picker_color: string;
  picker_name_placeholder: string;
  picker_cancel: string;
  picker_create: string;

  // QuickAdd FAB
  fab_add_transaction: string;

  // Statistics page
  nav_statistics: string;
  stats_title: string;
  stats_date_from: string;
  stats_date_to: string;
  stats_preset: string;
  stats_preset_this_month: string;
  stats_preset_last_month: string;
  stats_preset_last_3_months: string;
  stats_preset_last_6_months: string;
  stats_preset_this_year: string;
  stats_preset_custom: string;
  stats_group_by: string;
  stats_group_none: string;
  stats_group_category: string;
  stats_group_tag: string;
  stats_group_month: string;
  stats_group_merchant: string;
  stats_col_date: string;
  stats_col_merchant: string;
  stats_col_category: string;
  stats_col_amount: string;
  stats_col_type: string;
  stats_col_tags: string;
  stats_col_note: string;
  stats_col_count: string;
  stats_col_income: string;
  stats_col_expenses: string;
  stats_col_net: string;
  stats_col_name: string;
  stats_col_month: string;
  stats_summary_income: string;
  stats_summary_expenses: string;
  stats_summary_net: string;
  stats_summary_transactions: string;
  stats_no_results: string;
  stats_loading: string;

  // Tags management
  tags_tab: string;
  tags_title: string;
  tags_add: string;
  tags_no_tags: string;
  tags_name: string;
  tags_name_placeholder: string;
  tags_color: string;
  tags_create_title: string;
  tags_edit_title: string;
  tags_create: string;
  tags_save: string;
  tags_saving: string;
  tags_cancel: string;
  tags_delete_confirm: string;
  tags_stats_spent: string;
  tags_stats_transactions: string;
  tags_stats_empty: string;
  tags_picker_search: string;
  tags_picker_no_results: string;
  tags_picker_create: string;

  // Guide / rhythm
  guide_next_step: string;
  guide_needs_attention: string;
  guide_dismiss_snooze: string;
  guide_bell_title: string;
  guide_bell_empty: string;
  guide_suggested: string;
  guide_looks_good: string;
  guide_looks_good_done: string;
  guide_cta: string;
  /** Button label in alert emails (absolute link to the matching page). */
  guide_email_cta: string;
  guide_setup_categories_title: string;
  guide_setup_categories_reason: string;
  guide_setup_import_title: string;
  guide_setup_import_reason: string;
  guide_setup_recurring_title: string;
  guide_setup_recurring_reason: string;
  guide_setup_budget_current_title: string;
  guide_setup_budget_current_reason: string;
  guide_setup_budget_next_title: string;
  guide_setup_budget_next_reason: string;
  guide_habit_weekly_activity_title: string;
  guide_habit_weekly_activity_reason: string;
  guide_habit_budget_current_title: string;
  guide_habit_budget_current_reason: string;
  guide_habit_budget_next_title: string;
  guide_habit_budget_next_reason: string;
  guide_habit_budget_mismatch_title: string;
  guide_habit_budget_mismatch_reason: string;
  guide_habit_overdue_tasks_title: string;
  guide_habit_overdue_tasks_reason: string;
  guide_banner_import: string;
  guide_banner_budget: string;
  guide_banner_recurring: string;
  settings_alerts_guide_email: string;
}

const en: Translations = {
  nav_dashboard: "Dashboard",
  nav_transactions: "Transactions",
  nav_import_csv: "Import",
  nav_categories: "Budget",
  budget_summary_income: "Monthly Income",
  budget_summary_expenses: "Monthly Expenses",
  budget_summary_net: "Net / Month",
  budget_summary_subtitle: "Based on active recurring items",
  budget_all_categories: "All Categories",
  nav_recurring: "Recurring",
  nav_tasks: "Tasks",
  nav_debts: "Debts",
  nav_simulation: "Simulation",
  nav_settings: "Settings",
  nav_admin: "Admin",
  nav_sign_out: "Sign out",
  nav_search_placeholder: "Search…",
  nav_brand: "FinanceApp",
  nav_more: "More",
  nav_more_close: "Close",

  search_placeholder: "Search transactions…",
  search_no_results: "No transactions found.",
  search_group_heading: "Transactions",

  book_active: "Active",
  book_new: "New Book",
  book_name: "Name",
  book_color: "Color",
  book_name_placeholder: "e.g. Business",
  book_cancel: "Cancel",
  book_creating: "Creating…",
  book_create: "Create",

  month_today: "Today",

  dashboard_title: "Dashboard",
  dashboard_delete_confirm: "Delete this transaction?",
  dashboard_income: "Income",
  dashboard_expenses: "Expenses",
  dashboard_net: "Net",
  dashboard_monthly_limits: "Monthly Budget",
  dashboard_expenses_by_category: "Expenses by Category",
  dashboard_income_by_category: "Income by Category",
  dashboard_income_vs_expenses: "Income vs Expenses (6 months)",
  dashboard_income_legend: "Income",
  dashboard_expense_legend: "Expense",
  dashboard_top_merchants: "Top Merchants",
  dashboard_recent_transactions: "Recent Transactions",
  dashboard_no_transactions: "No transactions this month. Use the + button to add one!",
  dashboard_edit_transaction: "Edit Transaction",
  dashboard_no_category_transactions: "No transactions in this category this month.",
  dashboard_income_wrong_category: "Assigned to expense category",
  dashboard_income_missing_category: "Missing category",
  dashboard_budget_over: "over",
  dashboard_budget_left: "left",

  transactions_title: "Transactions",
  transactions_last_updated: "Last updated",
  transactions_last_updated_never: "Never",
  transactions_search_placeholder: "Search…",
  transactions_all_types: "All types",
  transactions_expense: "Expense",
  transactions_income: "Income",
  transactions_all_categories: "All categories",
  transactions_all_tags: "All tags",
  transactions_clear: "Clear",
  transactions_no_results: "No transactions found.",
  transactions_edit: "Edit",
  transactions_move_to_book: "Move to book…",
  transactions_delete: "Delete",
  transactions_edit_dialog_title: "Edit Transaction",
  transactions_move_dialog_title: "Move to another Book",
  transactions_select_book: "Select book",
  transactions_cancel: "Cancel",
  transactions_moving: "Moving…",
  transactions_move: "Move",
  transactions_delete_confirm: "Delete this transaction?",
  transactions_convert_to_recurring: "Make recurring…",
  transactions_recurring_dialog_title: "Make Recurring",
  transactions_recurring_cadence: "Repeat",
  transactions_recurring_converting: "Converting…",
  transactions_recurring_convert: "Convert",

  categories_title: "Categories",
  categories_expenses_tab: "Expenses",
  categories_income_tab: "Income",
  categories_add_expense: "Add Expense Category",
  categories_add_income: "Add Income Category",
  categories_no_categories: "No categories yet.",
  categories_limit_prefix: "Limit:",
  categories_limit_per_month: "/mo",
  categories_unpin: "Unpin",
  categories_pin: "Pin to top",
  categories_limit: "Limit",
  categories_edit_title: "Edit Category",
  categories_new_expense_title: "New Expense Category",
  categories_new_income_title: "New Income Category",
  categories_name: "Name",
  categories_icon: "Icon (emoji)",
  categories_color: "Color",
  categories_name_placeholder: "e.g. Gym",
  categories_cancel: "Cancel",
  categories_saving: "Saving…",
  categories_save: "Save",
  categories_create: "Create",
  categories_limit_dialog_prefix: "Budget —",
  categories_limit_input_label: "Budget amount",
  categories_limit_placeholder: "e.g. 500",
  categories_limit_hint: "Leave empty to remove the budget.",
  categories_limit_period: "Period",
  categories_limit_period_monthly: "Monthly",
  categories_limit_period_yearly: "Yearly",
  categories_limit_yearly_equiv: "≈ {amount}/mo",
  categories_limit_per_year: "/yr",
  categories_delete_confirm: "Transactions in this category won't be deleted.",
  categories_name_en: "English name",
  categories_name_en_placeholder: "e.g. Gym",
  categories_translate: "Auto-translate",
  categories_translating: "Translating…",
  dashboard_budget: "Monthly Budget",
  monthly_budget_title: "Monthly budget",
  monthly_budget_save: "Save budget",
  monthly_budget_saved: "Monthly budget saved",
  monthly_budget_save_error: "Could not save budget",
  monthly_budget_loading: "Loading budget…",
  monthly_budget_total: "Budgeted",
  monthly_budget_income: "Income",
  monthly_budget_income_total_hint: "Sum of income categories",
  monthly_budget_section_income: "Income",
  monthly_budget_section_expenses: "Expenses",
  monthly_budget_debts_hint:
    "Open debt payments are included in Budgeted and Left. Change a row if you're paying more this month.",
  monthly_budget_received: "Received",
  monthly_budget_copy_sim: "Copy from simulation",
  monthly_budget_copy_sim_done: "Copied from your saved simulation — review and save",
  monthly_budget_copy_sim_empty: "No saved simulation yet — save one on the Simulation page first",
  monthly_budget_copy_sim_whatif: "{count} what-if rows aren't real categories, so they weren't copied",
  monthly_budget_copy_sim_error: "Could not load the simulation",
  monthly_budget_left: "Left",
  monthly_budget_not_set: "Budget not set for this month yet — edit and save",
  monthly_budget_seeded_previous: "Pre-filled from last month — review and save",
  monthly_budget_seeded_legacy: "Pre-filled from your previous limits — review and save",
  monthly_budget_col_category: "Category",
  monthly_budget_col_recurring: "Recurring",
  monthly_budget_col_prev: "Last month",
  monthly_budget_col_avg3: "Avg 3 mo",
  monthly_budget_col_budget: "Budget",
  monthly_budget_spent: "Spent",
  monthly_budget_cleanup: "Clean up",
  monthly_budget_cleanup_applied:
    "Budgets reset to recurring minimums (or 0) — save to keep them",
  monthly_budget_suggest: "Suggest solution",
  monthly_budget_suggesting: "Thinking…",
  monthly_budget_suggest_error: "Could not get AI suggestions",
  monthly_budget_suggest_title: "Suggested reallocation",
  monthly_budget_suggest_apply: "Apply suggestions",
  monthly_budget_suggest_applied: "Suggestions applied — save to keep them",
  monthly_budget_suggest_empty: "No moves needed — gaps look covered.",
  monthly_budget_suggest_remove: "Remove",
  monthly_budget_suggest_amount: "New budget",
  monthly_budget_suggest_kept: "{count} changes ready to apply",
  monthly_budget_below_recurring: "Below recurring — raise budget to cover fixed costs",
  monthly_budget_tx_count: "{count} transactions",
  monthly_budget_no_transactions: "No transactions in this category this month.",
  monthly_budget_over_income: "Budget exceeds income — reduce expenses or increase income so Left is not negative.",

  settings_title: "Settings",
  settings_preferences: "Preferences",
  settings_currency: "Currency",
  settings_month_start: "Month starts on",
  settings_month_start_desc: "Set this to your credit card billing day (e.g. the 10th) and the Dashboard and Transactions will show each month from that day to the day before it in the next month, instead of the calendar month.",
  settings_month_start_option: "Day {n}",
  settings_language: "Language",
  settings_books: "Books",
  settings_books_description: "Manage your financial books (e.g. Personal, Business).",
  settings_active: "Active",
  settings_account: "Account",
  settings_sign_out: "Sign out",
  settings_edit_book_title: "Edit Book",
  settings_book_name: "Name",
  settings_book_color: "Color",
  settings_cancel: "Cancel",
  settings_saving: "Saving…",
  settings_save: "Save",
  settings_one_book_required: "You must keep at least one book.",
  settings_delete_book_confirm: "All transactions inside will be lost.",
  settings_rebuild_memory: "Rebuild Merchant Memory",
  settings_rebuild_memory_desc: "Re-scan all transactions and rebuild auto-category suggestions from your history. Use this if suggestions stopped working after adding transactions.",
  settings_rebuilding: "Rebuilding…",
  settings_rebuild_done: "Rebuilt {n} merchant categories",

  settings_max_title: "MAX Credit Card Sync",
  settings_max_description: "Import MAX transactions manually when you want (daily or weekly). Store MAX credentials in your repo Secrets — never in this app.",
  settings_max_secrets_title: "One-time setup",
  settings_max_secrets_steps: "In GitHub: Settings → Secrets and variables → Actions. Add MAX_USERNAME, MAX_PASSWORD, FIREBASE_SERVICE_ACCOUNT_KEY, OPENAI_API_KEY, SYNC_USER_UID, and SYNC_BOOK_ID.",
  settings_max_run_workflow: "Run sync manually",
  settings_max_last_sync: "Last sync",
  settings_max_never: "Never",
  settings_max_status_ok: "Success",
  settings_max_status_error: "Failed",
  settings_max_status_running: "Running…",
  settings_max_imported: "{n} transactions imported",
  settings_max_book: "Target book",

  settings_alerts_title: "Budget email alerts",
  settings_alerts_description: "Get an email when any category reaches 80% or 100% of its monthly budget.",
  settings_alerts_email_enabled: "Enable email alerts",
  settings_alerts_email_override: "Alert email (optional)",
  settings_alerts_email_placeholder: "Defaults to your login email",
  settings_alerts_saved: "Alert settings saved",
  settings_alerts_test: "Send test email",
  settings_alerts_testing: "Sending…",
  settings_alerts_test_ok: "Test email sent to {email}",
  settings_alerts_test_fail: "Could not send test email",

  settings_ai_title: "AI assistants (MCP)",
  settings_ai_description: "Let AI assistants like Claude, Cursor or LM Studio read your finances — and optionally add transactions and tasks — through a personal access token.",
  settings_ai_new_token: "New access token",
  settings_ai_token_name_placeholder: "e.g. Claude on my laptop",
  settings_ai_scope_read: "Read only",
  settings_ai_scope_write: "Read + Write",
  settings_ai_scope_write_hint: "Write tokens can add transactions, change a transaction's category, note or tags, create or fix categories, and create or complete tasks. They cannot delete anything.",
  settings_ai_create: "Create token",
  settings_ai_token_once: "Copy this token now — it won't be shown again. The snippets below already include it.",
  settings_ai_copy_token: "Access token",
  settings_ai_last_used: "Last used",
  settings_ai_never_used: "never",
  settings_ai_revoke: "Revoke",
  settings_ai_revoke_title: "Revoke \"{name}\"?",
  settings_ai_revoke_confirm: "Any AI assistant using this token will lose access immediately.",
  settings_ai_connect_title: "Connect an assistant",
  settings_ai_endpoint: "MCP endpoint",
  settings_ai_cursor: "Cursor / LM Studio (mcp.json)",
  settings_ai_claude: "Claude Desktop (claude_desktop_config.json)",
  settings_ai_chatgpt_note: "ChatGPT and Claude.ai web connectors require OAuth sign-in, which isn't supported yet — use a desktop app for now.",

  login_title: "FinanceApp",
  login_sign_in_description: "Sign in to your account",
  login_email: "Email",
  login_password: "Password",
  login_email_placeholder: "you@example.com",
  login_password_signin_placeholder: "••••••••",
  login_signing_in: "Signing in…",
  login_sign_in: "Sign in",
  login_account_blocked:
    "This account is not provisioned or has been disabled. Contact the admin.",
  login_sign_out_blocked: "Sign out",
  login_error_invalid_email: "Invalid email address.",
  login_error_wrong_password: "Incorrect email or password.",
  login_error_disabled: "This account has been disabled.",
  login_error_too_many_requests: "Too many attempts — please try again later.",
  login_error_popup_closed: "Sign-in popup was closed. Please try again.",
  login_error_generic: "Something went wrong. Please try again.",

  admin_title: "Account management",
  admin_privacy_note:
    "Admins can create and manage accounts, but cannot view another account’s financial data (transactions, budgets, books, or merchants).",
  admin_accounts: "Accounts",
  admin_accounts_description: "Email, name, status, and last login only.",
  admin_loading: "Loading…",
  admin_empty: "No accounts found.",
  admin_refresh: "Refresh",
  admin_create: "Create account",
  admin_create_title: "Create account",
  admin_creating: "Creating…",
  admin_created: "Account created",
  admin_create_hint: "A one-time password reset link will be shown so they can set their password.",
  admin_email: "Email",
  admin_email_placeholder: "user@example.com",
  admin_name: "Name",
  admin_name_placeholder: "Optional display name",
  admin_cancel: "Cancel",
  admin_you: "you",
  admin_status_active: "Active",
  admin_status_disabled: "Disabled",
  admin_status_unprovisioned: "Unprovisioned",
  admin_last_login: "Last login",
  admin_never_logged_in: "Never signed in",
  admin_enable: "Enable",
  admin_disable: "Disable",
  admin_enable_title: "Enable account",
  admin_disable_title: "Disable account",
  admin_enable_confirm: "Enable {email}?",
  admin_disable_confirm: "Disable {email}? They will not be able to sign in or access their data.",
  admin_enabled: "Account enabled",
  admin_disabled: "Account disabled",
  admin_reset_password: "Reset password",
  admin_reset_ready: "Password reset link ready",
  admin_reset_link_title: "Password reset link",
  admin_reset_link_description:
    "Copy and send this link privately. It is shown once and is not stored.",
  admin_copy_link: "Copy link",
  admin_link_copied: "Link copied",
  admin_delete: "Delete",
  admin_delete_title: "Delete account",
  admin_delete_confirm:
    "Permanently delete {email} and all of their finance data? This cannot be undone.",
  admin_delete_type_email: "Type the account email to confirm",
  admin_delete_email_mismatch: "Email does not match",
  admin_deleting: "Deleting…",
  admin_deleted: "Account deleted",
  admin_error_generic: "Something went wrong",

  import_title: "Import",
  import_step_upload: "upload",
  import_step_map: "map",
  import_step_review: "review",
  import_step_done: "done",
  import_upload_title: "Upload a CSV or Excel file",
  import_upload_subtitle: "Exported from your bank, credit card (e.g. MAX), or other app.",
  import_choose_file: "Choose file",
  import_detected_format: "Detected {name} export — {n} transactions ready to review.",
  import_xlsx_unsupported: "This Excel file isn't a recognized credit-card export yet. Try CSV, or share a sample so we can add support.",
  import_map_title: "Map Columns",
  import_map_detected: "We detected {n} columns. Match them to the right fields.",
  import_date_col: "Date column *",
  import_date_format: "Date format",
  import_date_format_auto: "Auto-detect",
  import_date_format_dmy: "DD/MM/YYYY (e.g. 01-02-2026)",
  import_date_format_mdy: "MM/DD/YYYY (e.g. 02-01-2026)",
  import_date_format_ymd: "YYYY-MM-DD (e.g. 2026-02-01)",
  import_merchant_col: "Merchant / Description *",
  import_none: "-- none --",
  import_debit_credit_toggle: "Separate Debit / Credit columns",
  import_debit_col: "Debit (charges)",
  import_credit_col: "Credit (deposits)",
  import_amount_col: "Amount column *",
  import_negative_expense: "Negative = Expense",
  import_back: "Back",
  import_preview: "Preview rows",
  import_bulk_assign: "Bulk assign:",
  import_all_rows: "All rows…",
  import_col_skip: "Skip",
  import_col_date: "Date",
  import_col_merchant: "Merchant",
  import_col_amount: "Amount",
  import_col_category: "Category",
  import_col_book: "Book",
  import_col_tags: "Tags",
  import_duplicates: "{n} already known (skipped)",
  import_duplicate_badge: "known",
  import_other_book_badge: "in {book}",
  import_other_book_fallback: "another book",
  import_deleted_badge: "removed",
  import_duplicate_check_failed: "Could not check for existing expenses. Nothing was auto-skipped.",
  import_auto_hint: "✦ = auto-categorized from merchant history",
  import_importing: "Importing…",
  import_done_title: "Import complete!",
  import_another: "Import another file",
  import_go_dashboard: "Go to Dashboard",
  import_desktop_only: "Import is available on desktop only. Open this page on a computer to import transactions.",

  recurring_title: "Recurring",
  recurring_add: "Add Recurring",
  recurring_no_items: "No recurring transactions yet.",
  recurring_next: "Next:",
  recurring_edit_title: "Edit Recurring",
  recurring_new_title: "New Recurring Transaction",
  recurring_expense: "Expense",
  recurring_income: "Income",
  recurring_amount: "Amount",
  recurring_cadence: "Cadence",
  recurring_weekly: "Weekly",
  recurring_monthly: "Monthly",
  recurring_yearly: "Yearly",
  recurring_category: "Category",
  recurring_merchant: "Merchant / Description",
  recurring_merchant_placeholder: "e.g. Netflix",
  recurring_note: "Note",
  recurring_note_placeholder: "Optional note",
  recurring_amount_placeholder: "0.00",
  recurring_active: "Active",
  recurring_cancel: "Cancel",
  recurring_saving: "Saving…",
  recurring_save: "Save",
  recurring_create: "Create",
  recurring_delete_confirm: "Delete this recurring item?",
  recurring_add_to_transaction: "Add to transactions",
  recurring_added_to_transaction: "Added to this month's transactions",
  recurring_add_to_transaction_error: "Could not add transaction",
  recurring_suggestions_title: "Suggested recurring",
  recurring_suggestions_subtitle: "Same merchant, exact same amount, around the same day (±3) in all of the last 3 months",
  recurring_suggestions_empty: "No recurring patterns found in the last 3 months.",
  recurring_suggestions_seen: "Seen in {months}",
  recurring_suggestions_accept: "Add",
  recurring_suggestions_dismiss: "Dismiss",
  recurring_suggestions_accepted: "Added as recurring expense",
  recurring_suggestions_accept_error: "Could not add recurring expense",
  recurring_suggestions_day: "Around day {day}",

  tasks_title: "Tasks",
  tasks_add: "Add Task",
  tasks_no_items: "No tasks yet.",
  tasks_tab_open: "Open",
  tasks_tab_done: "Done",
  tasks_tab_all: "All",
  tasks_edit_title: "Edit Task",
  tasks_new_title: "New Task",
  tasks_title_label: "Title",
  tasks_title_placeholder: "e.g. Move CC to another bank",
  tasks_note: "Note",
  tasks_note_placeholder: "Optional note",
  tasks_end_date: "End date",
  tasks_cost_frequency: "Cost frequency",
  tasks_freq_once: "One-time",
  tasks_freq_monthly: "Monthly",
  tasks_freq_yearly: "Yearly",
  tasks_possible_savings: "Possible savings",
  tasks_projected_yearly: "/yr",
  tasks_overdue: "Overdue",
  tasks_due: "Due",
  tasks_mark_done: "Mark done",
  tasks_mark_open: "Reopen",
  tasks_attach_transactions: "Attach transactions",
  tasks_search_transactions: "Search merchant or note…",
  tasks_no_matching_transactions: "No matching transactions.",
  tasks_attached: "Attached",
  tasks_cancel: "Cancel",
  tasks_saving: "Saving…",
  tasks_save: "Save",
  tasks_create: "Create",
  tasks_delete: "Delete",
  tasks_delete_confirm: "Delete this task?",
  tasks_status_open: "Open",
  tasks_status_done: "Done",

  debts_title: "Debts",
  debts_subtitle:
    "Track what you owe — bank loans, money from family or friends, and unpaid bills.",
  debts_add: "Add debt",
  debts_edit_title: "Edit debt",
  debts_new_title: "New debt",
  debts_name: "Name",
  debts_name_placeholder: "e.g. Bank loan / Friend / Unpaid bill",
  debts_balance: "Balance",
  debts_monthly_payment: "Monthly payment",
  debts_monthly_payment_hint:
    "If set, a recurring expense is created or updated automatically. Each month the balance goes down by this payment (after interest).",
  debts_monthly_badge: "Monthly payment",
  debts_interest_rate: "Annual interest",
  debts_interest_rate_hint: "Leave empty if this debt has no interest.",
  debts_interest_badge: "Interest",
  debts_interest_type_fixed: "Fixed",
  debts_interest_type_prime: "Prime ±",
  debts_prime_label: "Prime",
  debts_prime_sign_toggle: "Switch between prime plus and prime minus",
  debts_prime_hint:
    "Prime today: {prime}% (Bank of Israel, since {date}) → your rate: {rate}%",
  debts_expected_interest: "Expected interest",
  debts_expected_interest_detail:
    "Expected interest: {amount} over {n} months (paying the monthly payment only).",
  debts_interest_never:
    "The monthly payment doesn't cover the interest — this debt will keep growing.",
  debts_interest_summary: "Interest until paid off",
  debts_interest_summary_hint:
    "Debts with a monthly payment, paying only that payment until the end. Paying faster (see Simulation) means less interest.",
  debts_interest_months: "{n} months",
  debts_total: "Total debts",
  debts_total_hint: "{n} open debts · {monthly} in monthly payments",
  debts_due_date: "Pay by (optional)",
  debts_due_date_hint:
    "For debts with a deadline — fines, loans from friends or family.",
  debts_due_date_clear: "Clear date",
  debts_due_badge: "Pay by {date}",
  debts_due_soon: "Due in {n} days",
  debts_due_today: "Due today",
  debts_overdue: "Overdue since {date}",
  debts_interest_ongoing_title: "Ongoing interest (no end date)",
  debts_interest_ongoing_label: "Interest",
  debts_interest_ongoing_amount: "{monthly} a month · {yearly} a year",
  debts_interest_ongoing_hint:
    "Debts with no monthly payment (like an overdraft) or a payment that doesn't cover the interest. This is charged every month until you pay them off — the Simulation shows the total under your pay-off plan.",
  debts_interest_until_paid: "until paid off",
  debts_pay_first: "Pay first",
  debts_pay_first_hint:
    "Clear this debt before others in the pay-off plan (Simulation).",
  debts_pay_first_badge: "Pay first",
  debts_order_hint:
    "Listed in the order they'll be paid off — #1 closes first. Drag a debt by its handle to change the order; the Simulation uses the same order.",
  debts_order_no_plan: "Save a plan in Simulation to see when each debt closes.",
  debts_order_reset: "Reset to suggested order",
  debts_order_drag: "Drag to change the order",
  debts_order_save_error: "Could not save the new order",
  debts_closes_badge: "Closes: month {n} · {date}",
  payoff_order_hint: "Paid in the order set on the Debts page.",
  payoff_order_change: "Change order",
  debts_note: "Note",
  debts_note_placeholder: "Optional details",
  debts_category: "Category",
  debts_status: "Status",
  debts_status_open: "Open",
  debts_status_paid: "Paid",
  debts_tab_open: "Open",
  debts_tab_paid: "Paid",
  debts_tab_all: "All",
  debts_no_items: "No debts yet. Add bank loans, family loans, or unpaid bills.",
  debts_attach_transactions: "Attach transactions",
  debts_attached: "Attached",
  debts_search_transactions: "Search merchant or note…",
  debts_no_matching_transactions: "No matching transactions.",
  debts_recognition_merchants: "Recognition merchants",
  debts_recognition_hint:
    "Attached merchants are remembered so future imports categorize to Debts.",
  debts_attach_prefill_hint:
    "Start here: picking a transaction fills in the name and monthly payment for you.",
  debts_save: "Save",
  debts_saving: "Saving…",
  debts_create: "Create",
  debts_cancel: "Cancel",
  debts_delete: "Delete",
  debts_delete_confirm_title: "Delete debt?",
  debts_delete_confirm:
    "The linked recurring payment will be deactivated. Transactions are not deleted.",
  debts_saved: "Debt saved",
  debts_save_error: "Could not save debt",
  debts_deleted: "Debt deleted",
  debts_mark_paid: "Mark paid",
  debts_mark_open: "Reopen",
  debts_celebration_title: "Debt paid off!",
  debts_recurring_synced: "Monthly payment synced to recurring",
  debts_balance_updated:
    "Updated balances for {n} debt(s) after this month's payments",
  debts_load_error: "Could not load debts",
  debts_loading: "Loading debts…",

  payoff_subtitle:
    "See how long it takes to clear your debts and build an emergency fund. Order: “Pay first” debts, then the emergency fund, then debts with interest (smallest first) and finally interest-free debts (smallest first).",
  payoff_manage_debts: "Manage debts",
  payoff_no_debts: "No open debts yet. Add them on the Debts page first.",
  payoff_loading: "Loading…",
  payoff_load_error: "Could not load the pay-off plan",
  payoff_settings_title: "Your numbers",
  payoff_available_monthly: "Available each month",
  payoff_available_monthly_hint:
    "How much you can put toward debts and savings each month. Change this number to see how the timeline changes.",
  payoff_use_budget_net: "Use what's left for debts in the Budget tab",
  payoff_use_budget_done: "Set from what's left for debts in the Budget tab",
  payoff_use_budget_empty: "The Budget tab leaves nothing for debts yet",
  payoff_ef_months: "Emergency fund (months)",
  payoff_ef_months_hint: "Recommended: 3 to 6 months of income.",
  payoff_ef_income: "Monthly income for the fund",
  payoff_ef_income_hint: "Target = months × this amount.",
  payoff_one_time: "One-time money",
  payoff_one_time_hint: "e.g. selling something — added once, in the month you pick.",
  payoff_one_time_add: "Add",
  payoff_one_time_label: "What",
  payoff_one_time_label_placeholder: "e.g. Sell old phone",
  payoff_one_time_amount: "Amount",
  payoff_one_time_month: "Month",
  payoff_one_time_past: "This month has already passed, so it isn't counted. Pick a new month.",
  payoff_one_time_remove: "Remove",
  payoff_save_plan: "Save",
  payoff_saving: "Saving…",
  payoff_plan_saved: "Plan saved",
  payoff_plan_save_error: "Could not save plan",
  payoff_results_title: "Plan steps",
  payoff_step1: "Step 1 — “Pay first” debts",
  payoff_step2: "Step 2 — emergency fund",
  payoff_step3: "Step 3 — debts with interest, then interest-free",
  payoff_months: "{n} mo",
  payoff_step_until: "until {date}",
  payoff_step_none: "Not needed",
  payoff_step_same_month: "Same month",
  payoff_stuck_mins: "Available money is too low to cover monthly payments.",
  payoff_stuck_max: "Could not finish within the projection limit.",
  payoff_ef_target: "Emergency fund target",
  payoff_payoff_at: "Month {n}",
  payoff_no_available: "Enter how much is available each month to see when each debt will be paid off.",
  payoff_free_by: "Debt-free by",
  payoff_free_in: "in {n} months",
  payoff_debt_now: "Debt today",
  payoff_debts_count: "{n} open debts",
  payoff_balance_label: "Balance",
  payoff_timeline_title: "When each debt is paid off",
  payoff_timeline_hint: "Tap a debt to see that month's calculation.",
  payoff_timeline_today: "Today",
  payoff_timeline_fund_done: "Emergency fund complete",
  payoff_timeline_free: "Debt-free!",
  payoff_timeline_not_paid: "Not paid off within this plan",
  payoff_total_interest: "Total interest you'll pay",
  payoff_total_interest_hint:
    "Following this plan. More money each month means less interest.",
  payoff_interest_label: "interest",
  payoff_after_due: "Paid off after its due date ({date})",
  payoff_schedule_show: "Show month-by-month calculation",
  payoff_schedule_title: "Month-by-month calculation",
  payoff_schedule_desc:
    "Each month: interest is added, the monthly payments are made, then the rest of the money goes to the current step. Tap a month for the details.",
  payoff_schedule_empty: "Nothing to show yet.",
  payoff_schedule_step1: "Step 1 · Pay first",
  payoff_schedule_step2: "Step 2 · Emergency fund",
  payoff_schedule_step3: "Step 3 · Debts",
  payoff_schedule_in: "In",
  payoff_schedule_interest: "Interest",
  payoff_schedule_paid: "Paid to debts",
  payoff_schedule_debt_left: "Debt left",
  payoff_schedule_available: "Available this month",
  payoff_schedule_one_time: "One-time money",
  payoff_schedule_col_debt: "Debt",
  payoff_schedule_col_start: "Start",
  payoff_schedule_col_interest: "Interest",
  payoff_schedule_col_paid: "Paid",
  payoff_schedule_col_left: "Left",
  payoff_schedule_paid_off: "Paid off!",
  payoff_schedule_ef: "Emergency fund",
  payoff_schedule_unused: "Left over (not needed)",

  simulation_title: "Simulation",
  simulation_subtitle:
    "Play with your budget, or see how long paying off debts would take — without changing real data.",
  simulation_tab_budget: "Budget",
  simulation_tab_payoff: "Pay off debts",
  simulation_loading: "Loading simulation…",
  simulation_load_error: "Could not load simulation",
  simulation_save: "Save",
  simulation_saving: "Saving…",
  simulation_saved: "Simulation saved",
  simulation_save_error: "Could not save simulation",
  simulation_reset: "Reset",
  simulation_reset_confirm_title: "Reset simulation?",
  simulation_reset_confirm:
    "This clears your simulated amounts and what-if categories, then re-seeds from recurring (or last month) and your debts' monthly payments.",
  simulation_cancel: "Cancel",
  simulation_add: "Add",
  simulation_add_whatif: "Add what-if",
  simulation_add_whatif_title: "Add what-if category",
  simulation_whatif_name: "Name",
  simulation_whatif_name_placeholder: "e.g. Side hustle / New car",
  simulation_whatif_type: "Type",
  simulation_whatif_hint:
    "What-if rows exist only in this simulation and are not added to your real categories.",
  simulation_whatif_badge: "What-if",
  simulation_remove_whatif: "Remove",
  simulation_no_categories: "No categories in this section.",
  simulation_section_income: "Income",
  simulation_section_expenses: "Expenses",
  simulation_col_category: "Category",
  simulation_col_recurring: "Recurring",
  simulation_col_prev: "Last mo",
  simulation_col_avg3: "Avg 3 mo",
  simulation_col_sim: "Simulation",
  simulation_totals_title: "Simulated monthly picture",
  simulation_total_income: "Income",
  simulation_total_expenses: "Expenses",
  simulation_total_net: "Net",
  simulation_section_debts: "Debt payments",
  simulation_debts_hint:
    "Filled in from each open debt's monthly payment. Change a row to try a different payment.",
  simulation_debts_fill: "Fill from debts",
  simulation_debts_filled: "Debt payments filled from your debts",
  simulation_col_debt: "Debt",
  simulation_debt_balance: "Balance {amount}",
  simulation_debts_required: "Monthly debt payments needed",
  simulation_debts_available: "Left for debts",
  simulation_debts_available_hint: "Income minus all other expenses",
  simulation_debts_covered: "You can make the monthly debt payments, with {amount} to spare.",
  simulation_debts_short: "You're {amount} a month short of the monthly debt payments.",
  simulation_debts_below_required:
    "Your simulated debt payments are {amount} below what your debts need each month.",

  form_add_title: "Add Transaction",
  form_expense: "Expense",
  form_income: "Income",
  form_amount: "Amount",
  form_date: "Date",
  form_category: "Category",
  form_book: "Book",
  form_merchant: "Merchant / Description",
  form_merchant_placeholder: "e.g. Trader Joe's",
  form_note: "Note",
  form_note_placeholder: "Optional note…",
  form_installment: "Payment {n} of {total}",
  form_tags: "Tags",
  form_tag_placeholder: "Add tag…",
  form_add_tag: "Add",
  form_auto_suggested: "Auto-suggested from merchant history",
  form_suggested_prefix: "Suggested:",
  form_receipt: "Receipt",
  form_attach_photo: "Attach photo",
  form_receipt_attached: "Receipt already attached",
  form_cancel: "Cancel",
  form_saving: "Saving…",
  form_save_changes: "Save changes",
  form_add_transaction: "Add transaction",

  picker_placeholder: "Select category…",
  picker_search: "Search categories…",
  picker_no_category: "No category found.",
  picker_pinned: "Pinned",
  picker_all: "All",
  picker_create_new: "Create new category",
  picker_new_category_title: "New Category",
  picker_name: "Name",
  picker_icon: "Icon",
  picker_color: "Color",
  picker_name_placeholder: "e.g. Gym",
  picker_cancel: "Cancel",
  picker_create: "Create",

  fab_add_transaction: "Add transaction",

  tags_tab: "Tags",
  tags_title: "Tags",
  tags_add: "New Tag",
  tags_no_tags: "No tags yet. Create one to label your expenses.",
  tags_name: "Name",
  tags_name_placeholder: "e.g. Greece Trip",
  tags_color: "Color",
  tags_create_title: "New Tag",
  tags_edit_title: "Edit Tag",
  tags_create: "Create",
  tags_save: "Save",
  tags_saving: "Saving…",
  tags_cancel: "Cancel",
  tags_delete_confirm: "Transactions tagged with this won't be deleted.",
  tags_stats_spent: "Total spent",
  tags_stats_transactions: "transactions",
  tags_stats_empty: "No spending yet this month.",
  tags_picker_search: "Search or create tag…",
  tags_picker_no_results: "No tags found.",
  tags_picker_create: "Create",

  nav_statistics: "Statistics",
  stats_title: "Statistics",
  stats_date_from: "From",
  stats_date_to: "To",
  stats_preset: "Preset",
  stats_preset_this_month: "This month",
  stats_preset_last_month: "Last month",
  stats_preset_last_3_months: "Last 3 months",
  stats_preset_last_6_months: "Last 6 months",
  stats_preset_this_year: "This year",
  stats_preset_custom: "Custom",
  stats_group_by: "Group by",
  stats_group_none: "No grouping",
  stats_group_category: "Category",
  stats_group_tag: "Tag",
  stats_group_month: "Month",
  stats_group_merchant: "Merchant",
  stats_col_date: "Date",
  stats_col_merchant: "Merchant",
  stats_col_category: "Category",
  stats_col_amount: "Amount",
  stats_col_type: "Type",
  stats_col_tags: "Tags",
  stats_col_note: "Note",
  stats_col_count: "Transactions",
  stats_col_income: "Income",
  stats_col_expenses: "Expenses",
  stats_col_net: "Net",
  stats_col_name: "Name",
  stats_col_month: "Month",
  stats_summary_income: "Total Income",
  stats_summary_expenses: "Total Expenses",
  stats_summary_net: "Net",
  stats_summary_transactions: "Transactions",
  stats_no_results: "No transactions found for the selected filters.",
  stats_loading: "Loading…",

  guide_next_step: "Next step",
  guide_needs_attention: "Needs attention",
  guide_dismiss_snooze: "Remind me in a week",
  guide_bell_title: "Your finance rhythm",
  guide_bell_empty: "You're on track — nothing waiting.",
  guide_suggested: "Suggested",
  guide_looks_good: "Looks good",
  guide_looks_good_done: "Categories confirmed",
  guide_cta: "Go",
  guide_email_cta: "Open in app",
  guide_setup_categories_title: "Categories need a review",
  guide_setup_categories_reason: "Confirm or tweak the default categories so budgets match how you spend.",
  guide_setup_import_title: "Missing transaction history",
  guide_setup_import_reason: "Import about 3 months of transactions so budgets and patterns become reliable.",
  guide_setup_recurring_title: "Missing recurring expenses",
  guide_setup_recurring_reason: "Rent, subscriptions, and other fixed costs should be listed here.",
  guide_setup_budget_current_title: "Missing this month's budget",
  guide_setup_budget_current_reason: "Save a budget that fits within your monthly income — expenses should not exceed income.",
  guide_setup_budget_next_title: "Missing next month's budget",
  guide_setup_budget_next_reason: "Plan next month within your income before it starts.",
  guide_habit_weekly_activity_title: "Missing financial activity",
  guide_habit_weekly_activity_reason: "No recent expenses or bank sync this week — add activity or run a sync.",
  guide_habit_budget_current_title: "Missing this month's budget",
  guide_habit_budget_current_reason: "This month's budget is missing or exceeds your income.",
  guide_habit_budget_next_title: "Missing info for next month",
  guide_habit_budget_next_reason: "Month-end is close and next month's budget is missing or exceeds income.",
  guide_habit_budget_mismatch_title: "Budgets no longer match spending",
  guide_habit_budget_mismatch_reason: "{count} categories are over budget or below recurring costs.",
  guide_habit_overdue_tasks_title: "Overdue savings tasks",
  guide_habit_overdue_tasks_reason: "You have {count} open tasks past their due date.",
  guide_banner_import: "Import enough history so at least 3 months have transactions.",
  guide_banner_budget: "Save a budget that fits within your income (and next month near month-end).",
  guide_banner_recurring: "Add at least one active recurring expense.",
  settings_alerts_guide_email: "Also email setup and weekly reminders",
};

const he: Translations = {
  nav_dashboard: "לוח בקרה",
  nav_transactions: "עסקאות",
  nav_import_csv: "ייבוא",
  nav_categories: "תקציב",
  budget_summary_income: "הכנסה חודשית",
  budget_summary_expenses: "הוצאה חודשית",
  budget_summary_net: "נטו / חודש",
  budget_summary_subtitle: "לפי תשלומים קבועים פעילים",
  budget_all_categories: "כל הקטגוריות",
  nav_recurring: "תשלומים קבועים",
  nav_tasks: "משימות",
  nav_debts: "חובות",
  nav_simulation: "סימולציה",
  nav_settings: "הגדרות",
  nav_admin: "ניהול",
  nav_sign_out: "התנתק",
  nav_search_placeholder: "חיפוש…",
  nav_brand: "FinanceApp",
  nav_more: "עוד",
  nav_more_close: "סגור",

  search_placeholder: "חפש עסקאות…",
  search_no_results: "לא נמצאו עסקאות.",
  search_group_heading: "עסקאות",

  book_active: "פעיל",
  book_new: "ספר חדש",
  book_name: "שם",
  book_color: "צבע",
  book_name_placeholder: "לדוגמה: עסקים",
  book_cancel: "ביטול",
  book_creating: "יוצר…",
  book_create: "צור",

  month_today: "היום",

  dashboard_title: "לוח בקרה",
  dashboard_delete_confirm: "למחוק עסקה זו?",
  dashboard_income: "הכנסות",
  dashboard_expenses: "הוצאות",
  dashboard_net: "נטו",
  dashboard_monthly_limits: "תקציב חודשי",
  dashboard_expenses_by_category: "הוצאות לפי קטגוריה",
  dashboard_income_by_category: "הכנסות לפי קטגוריה",
  dashboard_income_vs_expenses: "הכנסות מול הוצאות (6 חודשים)",
  dashboard_income_legend: "הכנסות",
  dashboard_expense_legend: "הוצאות",
  dashboard_top_merchants: "ספקים מובילים",
  dashboard_recent_transactions: "עסקאות אחרונות",
  dashboard_no_transactions: "אין עסקאות החודש. לחץ על + כדי להוסיף!",
  dashboard_edit_transaction: "עריכת עסקה",
  dashboard_no_category_transactions: "אין עסקאות בקטגוריה זו החודש.",
  dashboard_income_wrong_category: "משויך לקטגוריית הוצאה",
  dashboard_income_missing_category: "קטגוריה חסרה",
  dashboard_budget_over: "חריגה",
  dashboard_budget_left: "נותר",

  transactions_title: "עסקאות",
  transactions_last_updated: "עודכן לאחרונה",
  transactions_last_updated_never: "מעולם לא",
  transactions_search_placeholder: "חיפוש…",
  transactions_all_types: "כל הסוגים",
  transactions_expense: "הוצאה",
  transactions_income: "הכנסה",
  transactions_all_categories: "כל הקטגוריות",
  transactions_all_tags: "כל התגיות",
  transactions_clear: "נקה",
  transactions_no_results: "לא נמצאו עסקאות.",
  transactions_edit: "עריכה",
  transactions_move_to_book: "העבר לספר…",
  transactions_delete: "מחיקה",
  transactions_edit_dialog_title: "עריכת עסקה",
  transactions_move_dialog_title: "העבר לספר אחר",
  transactions_select_book: "בחר ספר",
  transactions_cancel: "ביטול",
  transactions_moving: "מעביר…",
  transactions_move: "העבר",
  transactions_delete_confirm: "למחוק עסקה זו?",
  transactions_convert_to_recurring: "הפוך לתשלום קבוע…",
  transactions_recurring_dialog_title: "הפוך לתשלום קבוע",
  transactions_recurring_cadence: "חזרה",
  transactions_recurring_converting: "ממיר…",
  transactions_recurring_convert: "המר",

  categories_title: "קטגוריות",
  categories_expenses_tab: "הוצאות",
  categories_income_tab: "הכנסות",
  categories_add_expense: "הוסף קטגוריית הוצאה",
  categories_add_income: "הוסף קטגוריית הכנסה",
  categories_no_categories: "אין קטגוריות עדיין.",
  categories_limit_prefix: "מגבלה:",
  categories_limit_per_month: "/חודש",
  categories_unpin: "בטל נעיצה",
  categories_pin: "נעץ לראש",
  categories_limit: "מגבלה",
  categories_edit_title: "עריכת קטגוריה",
  categories_new_expense_title: "קטגוריית הוצאה חדשה",
  categories_new_income_title: "קטגוריית הכנסה חדשה",
  categories_name: "שם",
  categories_icon: "אייקון (אמוג׳י)",
  categories_color: "צבע",
  categories_name_placeholder: "לדוגמה: חדר כושר",
  categories_cancel: "ביטול",
  categories_saving: "שומר…",
  categories_save: "שמור",
  categories_create: "צור",
  categories_limit_dialog_prefix: "תקציב —",
  categories_limit_input_label: "סכום תקציב",
  categories_limit_placeholder: "לדוגמה: 500",
  categories_limit_hint: "השאר ריק להסרת התקציב.",
  categories_limit_period: "תקופה",
  categories_limit_period_monthly: "חודשי",
  categories_limit_period_yearly: "שנתי",
  categories_limit_yearly_equiv: "≈ {amount}/חודש",
  categories_limit_per_year: "/שנה",
  categories_delete_confirm: "עסקאות בקטגוריה זו לא יימחקו.",
  categories_name_en: "שם באנגלית",
  categories_name_en_placeholder: "לדוגמה: Gym",
  categories_translate: "תרגם אוטומטית",
  categories_translating: "מתרגם…",
  dashboard_budget: "תקציב חודשי",
  monthly_budget_title: "תקציב חודשי",
  monthly_budget_save: "שמור תקציב",
  monthly_budget_saved: "התקציב החודשי נשמר",
  monthly_budget_save_error: "שמירת התקציב נכשלה",
  monthly_budget_loading: "טוען תקציב…",
  monthly_budget_total: "תוקצב",
  monthly_budget_income: "הכנסה",
  monthly_budget_income_total_hint: "סכום קטגוריות ההכנסה",
  monthly_budget_section_income: "הכנסות",
  monthly_budget_section_expenses: "הוצאות",
  monthly_budget_debts_hint:
    "תשלומי החובות הפתוחים נכללים ב״תוקצב״ וב״נותר״. שנו שורה אם אתם משלמים יותר החודש.",
  monthly_budget_received: "התקבל",
  monthly_budget_copy_sim: "העתק מהסימולציה",
  monthly_budget_copy_sim_done: "הועתק מהסימולציה השמורה — בדקו ושמרו",
  monthly_budget_copy_sim_empty: "עדיין אין סימולציה שמורה — שמרו אחת בעמוד הסימולציה",
  monthly_budget_copy_sim_whatif: "{count} שורות ״מה אם״ אינן קטגוריות אמיתיות ולכן לא הועתקו",
  monthly_budget_copy_sim_error: "טעינת הסימולציה נכשלה",
  monthly_budget_left: "נותר",
  monthly_budget_not_set: "עדיין לא הוגדר תקציב לחודש זה — ערכו ושמרו",
  monthly_budget_seeded_previous: "מולא לפי החודש הקודם — בדקו ושמרו",
  monthly_budget_seeded_legacy: "מולא לפי המגבלות הקודמות — בדקו ושמרו",
  monthly_budget_col_category: "קטגוריה",
  monthly_budget_col_recurring: "קבוע",
  monthly_budget_col_prev: "חודש קודם",
  monthly_budget_col_avg3: "ממוצע 3 ח׳",
  monthly_budget_col_budget: "תקציב",
  monthly_budget_spent: "הוצא",
  monthly_budget_cleanup: "ניקוי",
  monthly_budget_cleanup_applied:
    "התקציבים אופסו למינימום הקבוע (או 0) — שמרו כדי לשמור אותם",
  monthly_budget_suggest: "הצע פתרון",
  monthly_budget_suggesting: "חושב…",
  monthly_budget_suggest_error: "לא ניתן לקבל הצעות AI",
  monthly_budget_suggest_title: "הצעת הקצאה מחדש",
  monthly_budget_suggest_apply: "החל הצעות",
  monthly_budget_suggest_applied: "ההצעות הוחלו — שמרו כדי לשמור אותן",
  monthly_budget_suggest_empty: "אין צורך בהעברה — הפערים נראים מכוסים.",
  monthly_budget_suggest_remove: "הסר",
  monthly_budget_suggest_amount: "תקציב חדש",
  monthly_budget_suggest_kept: "{count} שינויים מוכנים להחלה",
  monthly_budget_below_recurring: "מתחת לקבוע — העלו את התקציב לכיסוי ההוצאות הקבועות",
  monthly_budget_tx_count: "{count} עסקאות",
  monthly_budget_no_transactions: "אין עסקאות בקטגוריה זו בחודש זה.",
  monthly_budget_over_income: "התקציב גבוה מההכנסה — הפחת הוצאות או הגדל הכנסה כך ש״נותר״ לא יהיה שלילי.",

  settings_title: "הגדרות",
  settings_preferences: "העדפות",
  settings_currency: "מטבע",
  settings_month_start: "החודש מתחיל ב־",
  settings_month_start_desc: "הגדר כאן את יום החיוב של כרטיס האשראי (למשל ה־10), ולוח הבקרה והעסקאות יציגו כל חודש מהיום הזה ועד היום שלפניו בחודש הבא, במקום החודש הקלנדרי.",
  settings_month_start_option: "{n} בחודש",
  settings_language: "שפה",
  settings_books: "ספרים",
  settings_books_description: "נהל את ספרי הכספים שלך (לדוגמה: אישי, עסקי).",
  settings_active: "פעיל",
  settings_account: "חשבון",
  settings_sign_out: "התנתק",
  settings_edit_book_title: "עריכת ספר",
  settings_book_name: "שם",
  settings_book_color: "צבע",
  settings_cancel: "ביטול",
  settings_saving: "שומר…",
  settings_save: "שמור",
  settings_one_book_required: "חייב להישאר לפחות ספר אחד.",
  settings_delete_book_confirm: "כל העסקאות בספר זה יאבדו.",
  settings_rebuild_memory: "שחזר זיכרון ספקים",
  settings_rebuild_memory_desc: "סרוק מחדש את כל העסקאות ובנה מחדש את הצעות הקטגוריה האוטומטיות. השתמש בזה אם ההצעות הפסיקו לעבוד.",
  settings_rebuilding: "בונה מחדש…",
  settings_rebuild_done: "שוחזרו {n} ספקים",

  settings_max_title: "סנכרון MAX",
  settings_max_description: "ייבוא עסקאות MAX ידנית כשאתה רוצה (יומי או שבועי). שמור את פרטי MAX ב-Secrets של הריפו — לא באפליקציה.",
  settings_max_secrets_title: "הגדרה חד-פעמית",
  settings_max_secrets_steps: "ב-GitHub: Settings → Secrets and variables → Actions. הוסף MAX_USERNAME, MAX_PASSWORD, FIREBASE_SERVICE_ACCOUNT_KEY, OPENAI_API_KEY, SYNC_USER_UID ו-SYNC_BOOK_ID.",
  settings_max_run_workflow: "הרץ סנכרון ידנית",
  settings_max_last_sync: "סנכרון אחרון",
  settings_max_never: "מעולם לא",
  settings_max_status_ok: "הצליח",
  settings_max_status_error: "נכשל",
  settings_max_status_running: "רץ…",
  settings_max_imported: "{n} עסקאות יובאו",
  settings_max_book: "ספר יעד",

  settings_alerts_title: "התראות תקציב במייל",
  settings_alerts_description: "קבל מייל כשקטגוריה מגיעה ל-80% או 100% מהתקציב החודשי.",
  settings_alerts_email_enabled: "הפעל התראות במייל",
  settings_alerts_email_override: "מייל להתראות (אופציונלי)",
  settings_alerts_email_placeholder: "ברירת מחדל: מייל ההתחברות",
  settings_alerts_saved: "הגדרות ההתראות נשמרו",
  settings_alerts_test: "שלח מייל בדיקה",
  settings_alerts_testing: "שולח…",
  settings_alerts_test_ok: "מייל בדיקה נשלח אל {email}",
  settings_alerts_test_fail: "שליחת מייל הבדיקה נכשלה",

  settings_ai_title: "עוזרי AI ‏(MCP)",
  settings_ai_description: "אפשר לעוזרי AI כמו Claude, ‏Cursor או LM Studio לקרוא את הנתונים הפיננסיים שלך — ואם תרצה גם להוסיף עסקאות ומשימות — באמצעות טוקן גישה אישי.",
  settings_ai_new_token: "טוקן גישה חדש",
  settings_ai_token_name_placeholder: "למשל: Claude במחשב הנייד",
  settings_ai_scope_read: "קריאה בלבד",
  settings_ai_scope_write: "קריאה + כתיבה",
  settings_ai_scope_write_hint: "טוקן כתיבה יכול להוסיף עסקאות, לשנות קטגוריה, הערה או תגיות של עסקה, ליצור או לתקן קטגוריות, וליצור או לסגור משימות. הוא לא יכול למחוק דבר.",
  settings_ai_create: "צור טוקן",
  settings_ai_token_once: "העתק את הטוקן עכשיו — הוא לא יוצג שוב. קטעי ההגדרה למטה כבר כוללים אותו.",
  settings_ai_copy_token: "טוקן גישה",
  settings_ai_last_used: "שימוש אחרון",
  settings_ai_never_used: "אף פעם",
  settings_ai_revoke: "בטל",
  settings_ai_revoke_title: "לבטל את \"{name}\"?",
  settings_ai_revoke_confirm: "כל עוזר AI שמשתמש בטוקן הזה יאבד גישה מיד.",
  settings_ai_connect_title: "חיבור עוזר",
  settings_ai_endpoint: "כתובת MCP",
  settings_ai_cursor: "Cursor / LM Studio ‏(mcp.json)",
  settings_ai_claude: "Claude Desktop ‏(claude_desktop_config.json)",
  settings_ai_chatgpt_note: "חיבורי הרשת של ChatGPT ו-Claude.ai דורשים התחברות OAuth שעדיין לא נתמכת — בינתיים השתמש באפליקציית דסקטופ.",

  login_title: "FinanceApp",
  login_sign_in_description: "התחבר לחשבונך",
  login_email: "אימייל",
  login_password: "סיסמה",
  login_email_placeholder: "you@example.com",
  login_password_signin_placeholder: "••••••••",
  login_signing_in: "מתחבר…",
  login_sign_in: "התחבר",
  login_account_blocked:
    "החשבון אינו מופעל או שנוטרל. פנה למנהל המערכת.",
  login_sign_out_blocked: "התנתק",
  login_error_invalid_email: "כתובת אימייל לא תקינה.",
  login_error_wrong_password: "אימייל או סיסמה שגויים.",
  login_error_disabled: "החשבון נוטרל.",
  login_error_too_many_requests: "יותר מדי ניסיונות — נסה שוב מאוחר יותר.",
  login_error_popup_closed: "חלון הכניסה נסגר. נסה שוב.",
  login_error_generic: "משהו השתבש. נסה שוב.",

  admin_title: "ניהול חשבונות",
  admin_privacy_note:
    "מנהלים יכולים ליצור ולנהל חשבונות, אך אינם יכולים לצפות במידע הפיננסי של חשבון אחר (עסקאות, תקציבים, ספרים או ספקים).",
  admin_accounts: "חשבונות",
  admin_accounts_description: "אימייל, שם, סטטוס והתחברות אחרונה בלבד.",
  admin_loading: "טוען…",
  admin_empty: "לא נמצאו חשבונות.",
  admin_refresh: "רענן",
  admin_create: "צור חשבון",
  admin_create_title: "יצירת חשבון",
  admin_creating: "יוצר…",
  admin_created: "החשבון נוצר",
  admin_create_hint: "יוצג קישור חד-פעמי לאיפוס סיסמה כדי שהמשתמש יוכל להגדיר סיסמה.",
  admin_email: "אימייל",
  admin_email_placeholder: "user@example.com",
  admin_name: "שם",
  admin_name_placeholder: "שם תצוגה (אופציונלי)",
  admin_cancel: "ביטול",
  admin_you: "אתה",
  admin_status_active: "פעיל",
  admin_status_disabled: "מנוטרל",
  admin_status_unprovisioned: "לא מופעל",
  admin_last_login: "התחברות אחרונה",
  admin_never_logged_in: "מעולם לא התחבר",
  admin_enable: "הפעל",
  admin_disable: "נטרל",
  admin_enable_title: "הפעלת חשבון",
  admin_disable_title: "נטרול חשבון",
  admin_enable_confirm: "להפעיל את {email}?",
  admin_disable_confirm: "לנטרל את {email}? לא יוכל להתחבר או לגשת לנתונים.",
  admin_enabled: "החשבון הופעל",
  admin_disabled: "החשבון נוטרל",
  admin_reset_password: "איפוס סיסמה",
  admin_reset_ready: "קישור לאיפוס סיסמה מוכן",
  admin_reset_link_title: "קישור לאיפוס סיסמה",
  admin_reset_link_description:
    "העתק ושלח את הקישור באופן פרטי. הוא מוצג פעם אחת ואינו נשמר.",
  admin_copy_link: "העתק קישור",
  admin_link_copied: "הקישור הועתק",
  admin_delete: "מחק",
  admin_delete_title: "מחיקת חשבון",
  admin_delete_confirm:
    "למחוק לצמיתות את {email} ואת כל נתוני הכספים שלו? לא ניתן לבטל.",
  admin_delete_type_email: "הקלד את האימייל לאישור",
  admin_delete_email_mismatch: "האימייל אינו תואם",
  admin_deleting: "מוחק…",
  admin_deleted: "החשבון נמחק",
  admin_error_generic: "משהו השתבש",

  import_title: "ייבוא",
  import_step_upload: "העלאה",
  import_step_map: "מיפוי",
  import_step_review: "סקירה",
  import_step_done: "סיום",
  import_upload_title: "העלה קובץ CSV או Excel",
  import_upload_subtitle: "מיוצא מהבנק, כרטיס האשראי (למשל MAX), או אפליקציה אחרת.",
  import_choose_file: "בחר קובץ",
  import_detected_format: "זוהה ייצוא {name} — {n} עסקאות מוכנות לסקירה.",
  import_xlsx_unsupported: "קובץ ה-Excel הזה עדיין לא מזוהה כייצוא כרטיס אשראי. נסה CSV, או שלח דוגמה כדי שנוסיף תמיכה.",
  import_map_title: "מיפוי עמודות",
  import_map_detected: "זיהינו {n} עמודות. התאם אותן לשדות הנכונים.",
  import_date_col: "עמודת תאריך *",
  import_date_format: "פורמט תאריך",
  import_date_format_auto: "זיהוי אוטומטי",
  import_date_format_dmy: "DD/MM/YYYY (לדוגמה: 01-02-2026)",
  import_date_format_mdy: "MM/DD/YYYY (לדוגמה: 02-01-2026)",
  import_date_format_ymd: "YYYY-MM-DD (לדוגמה: 2026-02-01)",
  import_merchant_col: "ספק / תיאור *",
  import_none: "-- ללא --",
  import_debit_credit_toggle: "עמודות חיוב / זיכוי נפרדות",
  import_debit_col: "חיוב (הוצאות)",
  import_credit_col: "זיכוי (הפקדות)",
  import_amount_col: "עמודת סכום *",
  import_negative_expense: "שלילי = הוצאה",
  import_back: "חזרה",
  import_preview: "תצוגה מקדימה",
  import_bulk_assign: "הקצה לכולם:",
  import_all_rows: "כל השורות…",
  import_col_skip: "דלג",
  import_col_date: "תאריך",
  import_col_merchant: "ספק",
  import_col_amount: "סכום",
  import_col_category: "קטגוריה",
  import_col_book: "ספר",
  import_col_tags: "תגיות",
  import_duplicates: "{n} כבר מוכרות (דולגו)",
  import_duplicate_badge: "קיים",
  import_other_book_badge: "בספר {book}",
  import_other_book_fallback: "ספר אחר",
  import_deleted_badge: "הוסר",
  import_duplicate_check_failed: "לא ניתן לבדוק הוצאות קיימות. שום שורה לא דולגה אוטומטית.",
  import_auto_hint: "✦ = קובץ אוטומטי מהיסטוריית ספקים",
  import_importing: "מייבא…",
  import_done_title: "הייבוא הושלם!",
  import_another: "ייבא קובץ נוסף",
  import_go_dashboard: "עבור ללוח הבקרה",
  import_desktop_only: "ייבוא זמין במחשב בלבד. פתח דף זה במחשב כדי לייבא עסקאות.",

  recurring_title: "תשלומים קבועים",
  recurring_add: "הוסף תשלום קבוע",
  recurring_no_items: "אין תשלומים קבועים עדיין.",
  recurring_next: "הבא:",
  recurring_edit_title: "עריכת תשלום קבוע",
  recurring_new_title: "תשלום קבוע חדש",
  recurring_expense: "הוצאה",
  recurring_income: "הכנסה",
  recurring_amount: "סכום",
  recurring_cadence: "תדירות",
  recurring_weekly: "שבועי",
  recurring_monthly: "חודשי",
  recurring_yearly: "שנתי",
  recurring_category: "קטגוריה",
  recurring_merchant: "ספק / תיאור",
  recurring_merchant_placeholder: "לדוגמה: Netflix",
  recurring_note: "הערה",
  recurring_note_placeholder: "הערה אופציונלית",
  recurring_amount_placeholder: "0.00",
  recurring_active: "פעיל",
  recurring_cancel: "ביטול",
  recurring_saving: "שומר…",
  recurring_save: "שמור",
  recurring_create: "צור",
  recurring_delete_confirm: "למחוק תשלום קבוע זה?",
  recurring_add_to_transaction: "הוסף לעסקאות",
  recurring_added_to_transaction: "נוסף לעסקאות החודש",
  recurring_add_to_transaction_error: "לא ניתן להוסיף עסקה",
  recurring_suggestions_title: "הצעות לתשלומים קבועים",
  recurring_suggestions_subtitle: "אותו בית עסק, אותו סכום בדיוק, ובערך אותו יום בחודש (±3) בכל אחד מ־3 החודשים האחרונים",
  recurring_suggestions_empty: "לא נמצאו דפוסים חוזרים ב־3 החודשים האחרונים.",
  recurring_suggestions_seen: "נראה ב־{months}",
  recurring_suggestions_accept: "הוסף",
  recurring_suggestions_dismiss: "התעלם",
  recurring_suggestions_accepted: "נוסף כתשלום קבוע",
  recurring_suggestions_accept_error: "לא ניתן להוסיף תשלום קבוע",
  recurring_suggestions_day: "סביב יום {day}",

  tasks_title: "משימות",
  tasks_add: "הוסף משימה",
  tasks_no_items: "אין משימות עדיין.",
  tasks_tab_open: "פתוחות",
  tasks_tab_done: "בוצעו",
  tasks_tab_all: "הכל",
  tasks_edit_title: "עריכת משימה",
  tasks_new_title: "משימה חדשה",
  tasks_title_label: "כותרת",
  tasks_title_placeholder: "לדוגמה: העברת כרטיס אשראי לבנק אחר",
  tasks_note: "הערה",
  tasks_note_placeholder: "הערה אופציונלית",
  tasks_end_date: "תאריך סיום",
  tasks_cost_frequency: "תדירות עלות",
  tasks_freq_once: "חד־פעמי",
  tasks_freq_monthly: "חודשי",
  tasks_freq_yearly: "שנתי",
  tasks_possible_savings: "חיסכון אפשרי",
  tasks_projected_yearly: "/שנה",
  tasks_overdue: "באיחור",
  tasks_due: "עד",
  tasks_mark_done: "סמן כבוצע",
  tasks_mark_open: "פתח מחדש",
  tasks_attach_transactions: "צרף עסקאות",
  tasks_search_transactions: "חפש ספק או הערה…",
  tasks_no_matching_transactions: "לא נמצאו עסקאות תואמות.",
  tasks_attached: "מצורפות",
  tasks_cancel: "ביטול",
  tasks_saving: "שומר…",
  tasks_save: "שמור",
  tasks_create: "צור",
  tasks_delete: "מחק",
  tasks_delete_confirm: "למחוק משימה זו?",
  tasks_status_open: "פתוחה",
  tasks_status_done: "בוצעה",

  debts_title: "חובות",
  debts_subtitle:
    "עקבו אחרי מה שאתם חייבים — הלוואות בנק, כסף ממשפחה או חברים, וחשבונות שלא שולמו.",
  debts_add: "הוסף חוב",
  debts_edit_title: "עריכת חוב",
  debts_new_title: "חוב חדש",
  debts_name: "שם",
  debts_name_placeholder: "לדוגמה: הלוואת בנק / חבר / חשבון שלא שולם",
  debts_balance: "יתרה",
  debts_monthly_payment: "תשלום חודשי",
  debts_monthly_payment_hint:
    "אם מוגדר, נוצר או מתעדכן תשלום קבוע אוטומטית. בכל חודש היתרה יורדת בסכום התשלום (אחרי ריבית).",
  debts_monthly_badge: "תשלום חודשי",
  debts_interest_rate: "ריבית שנתית",
  debts_interest_rate_hint: "השאירו ריק אם אין ריבית על החוב.",
  debts_interest_badge: "ריבית",
  debts_interest_type_fixed: "קבועה",
  debts_interest_type_prime: "פריים ±",
  debts_prime_label: "פריים",
  debts_prime_sign_toggle: "החלפה בין פריים פלוס לפריים מינוס",
  debts_prime_hint:
    "הפריים היום: {prime}% (בנק ישראל, מ-{date}) ← הריבית שלכם: {rate}%",
  debts_expected_interest: "ריבית צפויה",
  debts_expected_interest_detail:
    "ריבית צפויה: {amount} לאורך {n} חודשים (בתשלום החודשי בלבד).",
  debts_interest_never:
    "התשלום החודשי לא מכסה את הריבית — החוב ימשיך לגדול.",
  debts_interest_summary: "ריבית עד סגירת החובות",
  debts_interest_summary_hint:
    "חובות עם תשלום חודשי, אם משלמים רק אותו עד הסוף. תשלום מהיר יותר (ראו סימולציה) = פחות ריבית.",
  debts_interest_months: "{n} חודשים",
  debts_total: "סה״כ חובות",
  debts_total_hint: "{n} חובות פתוחים · {monthly} בתשלומים חודשיים",
  debts_due_date: "תאריך לתשלום (אופציונלי)",
  debts_due_date_hint:
    "לחובות עם תאריך יעד — קנסות, הלוואות מחברים או ממשפחה.",
  debts_due_date_clear: "נקה תאריך",
  debts_due_badge: "לשלם עד {date}",
  debts_due_soon: "בעוד {n} ימים",
  debts_due_today: "לתשלום היום",
  debts_overdue: "באיחור מאז {date}",
  debts_interest_ongoing_title: "ריבית שוטפת (ללא תאריך סיום)",
  debts_interest_ongoing_label: "ריבית",
  debts_interest_ongoing_amount: "{monthly} בחודש · {yearly} בשנה",
  debts_interest_ongoing_hint:
    "חובות בלי תשלום חודשי (כמו מינוס בבנק) או שהתשלום לא מכסה את הריבית. הריבית הזו נגבית כל חודש עד שסוגרים אותם — בסימולציה רואים את הסכום הכולל לפי תוכנית הסגירה.",
  debts_interest_until_paid: "עד לסגירה",
  debts_pay_first: "לשלם קודם",
  debts_pay_first_hint:
    "לסגור את החוב הזה לפני אחרים בתוכנית הסגירה (בסימולציה).",
  debts_pay_first_badge: "לשלם קודם",
  debts_order_hint:
    "החובות מסודרים לפי סדר הסגירה — מס׳ 1 נסגר ראשון. גררו חוב בידית כדי לשנות את הסדר; הסימולציה משתמשת באותו סדר.",
  debts_order_no_plan: "שמרו תוכנית בסימולציה כדי לראות מתי כל חוב נסגר.",
  debts_order_reset: "חזרה לסדר המומלץ",
  debts_order_drag: "גררו כדי לשנות את הסדר",
  debts_order_save_error: "לא ניתן לשמור את הסדר החדש",
  debts_closes_badge: "נסגר: חודש {n} · {date}",
  payoff_order_hint: "משולם לפי הסדר שנקבע בעמוד החובות.",
  payoff_order_change: "שינוי סדר",
  debts_note: "הערה",
  debts_note_placeholder: "פרטים אופציונליים",
  debts_category: "קטגוריה",
  debts_status: "סטטוס",
  debts_status_open: "פתוח",
  debts_status_paid: "שולם",
  debts_tab_open: "פתוחים",
  debts_tab_paid: "שולמו",
  debts_tab_all: "הכל",
  debts_no_items: "אין חובות עדיין. הוסיפו הלוואות בנק, משפחה או חשבונות שלא שולמו.",
  debts_attach_transactions: "צרף עסקאות",
  debts_attached: "מצורפות",
  debts_search_transactions: "חפש ספק או הערה…",
  debts_no_matching_transactions: "לא נמצאו עסקאות תואמות.",
  debts_recognition_merchants: "ספקים לזיהוי",
  debts_recognition_hint:
    "ספקים מצורפים נשמרים כדי שייבוא עתידי יסווג אוטומטית לחובות.",
  debts_attach_prefill_hint:
    "התחילו כאן: בחירת עסקה ממלאת עבורכם את השם והתשלום החודשי.",
  debts_save: "שמור",
  debts_saving: "שומר…",
  debts_create: "צור",
  debts_cancel: "ביטול",
  debts_delete: "מחק",
  debts_delete_confirm_title: "למחוק חוב?",
  debts_delete_confirm:
    "התשלום הקבוע המקושר יושבת. עסקאות לא יימחקו.",
  debts_saved: "החוב נשמר",
  debts_save_error: "לא ניתן לשמור את החוב",
  debts_deleted: "החוב נמחק",
  debts_mark_paid: "סמן כשולם",
  debts_mark_open: "פתח מחדש",
  debts_celebration_title: "החוב נסגר!",
  debts_recurring_synced: "התשלום החודשי סונכרן לקבועים",
  debts_balance_updated: "עודכנו יתרות עבור {n} חובות אחרי התשלומים החודשיים",
  debts_load_error: "לא ניתן לטעון חובות",
  debts_loading: "טוען חובות…",

  payoff_subtitle:
    "ראו כמה זמן לוקח לסגור את החובות ולבנות קרן לשעת חירום. הסדר: חובות ״לשלם קודם״, אחר כך הקרן לשעת חירום, אחר כך חובות עם ריבית (מהקטן לגדול) ולבסוף חובות בלי ריבית (מהקטן לגדול).",
  payoff_manage_debts: "ניהול חובות",
  payoff_no_debts: "אין חובות פתוחים. הוסיפו אותם קודם בעמוד החובות.",
  payoff_loading: "טוען…",
  payoff_load_error: "לא ניתן לטעון את תוכנית הסגירה",
  payoff_settings_title: "המספרים שלכם",
  payoff_available_monthly: "פנוי בכל חודש",
  payoff_available_monthly_hint:
    "כמה אפשר להפנות לחובות ולחיסכון בכל חודש. שנו את המספר כדי לראות איך הזמן משתנה.",
  payoff_use_budget_net: "השתמש במה שנשאר לחובות בלשונית התקציב",
  payoff_use_budget_done: "הוגדר לפי מה שנשאר לחובות בלשונית התקציב",
  payoff_use_budget_empty: "בלשונית התקציב לא נשאר עדיין כסף לחובות",
  payoff_ef_months: "קרן לשעת חירום (חודשים)",
  payoff_ef_months_hint: "מומלץ: 3 עד 6 חודשי הכנסה.",
  payoff_ef_income: "הכנסה חודשית לחישוב הקרן",
  payoff_ef_income_hint: "יעד = מספר חודשים × סכום זה.",
  payoff_one_time: "כסף חד־פעמי",
  payoff_one_time_hint: "למשל מכירת משהו — נכנס פעם אחת, בחודש שתבחרו.",
  payoff_one_time_add: "הוסף",
  payoff_one_time_label: "מה",
  payoff_one_time_label_placeholder: "לדוגמה: מכירת טלפון ישן",
  payoff_one_time_amount: "סכום",
  payoff_one_time_month: "חודש",
  payoff_one_time_past: "החודש הזה כבר עבר ולכן לא נספר. בחרו חודש חדש.",
  payoff_one_time_remove: "הסר",
  payoff_save_plan: "שמור",
  payoff_saving: "שומר…",
  payoff_plan_saved: "התוכנית נשמרה",
  payoff_plan_save_error: "לא ניתן לשמור את התוכנית",
  payoff_results_title: "שלבי התוכנית",
  payoff_step1: "שלב 1 — חובות ״לשלם קודם״",
  payoff_step2: "שלב 2 — קרן לשעת חירום",
  payoff_step3: "שלב 3 — חובות עם ריבית, אחר כך בלי ריבית",
  payoff_months: "{n} ח׳",
  payoff_step_until: "עד {date}",
  payoff_step_none: "לא נדרש",
  payoff_step_same_month: "באותו חודש",
  payoff_stuck_mins: "הסכום הפנוי נמוך מדי לכיסוי התשלומים החודשיים.",
  payoff_stuck_max: "לא ניתן להשלים בתוך מגבלת הסימולציה.",
  payoff_ef_target: "יעד הקרן לשעת חירום",
  payoff_payoff_at: "חודש {n}",
  payoff_no_available: "הזינו כמה פנוי בכל חודש כדי לראות מתי כל חוב ייסגר.",
  payoff_free_by: "סוף החובות",
  payoff_free_in: "בעוד {n} חודשים",
  payoff_debt_now: "חוב היום",
  payoff_debts_count: "{n} חובות פתוחים",
  payoff_balance_label: "יתרה",
  payoff_timeline_title: "מתי כל חוב נסגר",
  payoff_timeline_hint: "הקישו על חוב כדי לראות את החישוב של אותו חודש.",
  payoff_timeline_today: "היום",
  payoff_timeline_fund_done: "הקרן לשעת חירום מלאה",
  payoff_timeline_free: "חופשיים מחובות!",
  payoff_timeline_not_paid: "לא נסגרים בתוכנית הזו",
  payoff_total_interest: "סה״כ ריבית שתשלמו",
  payoff_total_interest_hint:
    "לפי התוכנית הזו. יותר כסף בכל חודש = פחות ריבית.",
  payoff_interest_label: "ריבית",
  payoff_after_due: "ייסגר אחרי תאריך היעד ({date})",
  payoff_schedule_show: "הצג חישוב חודש אחר חודש",
  payoff_schedule_title: "חישוב חודש אחר חודש",
  payoff_schedule_desc:
    "בכל חודש: מתווספת ריבית, משולמים התשלומים החודשיים, ושאר הכסף הולך לשלב הנוכחי. הקישו על חודש לפירוט.",
  payoff_schedule_empty: "אין עדיין מה להציג.",
  payoff_schedule_step1: "שלב 1 · לשלם קודם",
  payoff_schedule_step2: "שלב 2 · קרן לשעת חירום",
  payoff_schedule_step3: "שלב 3 · חובות",
  payoff_schedule_in: "נכנס",
  payoff_schedule_interest: "ריבית",
  payoff_schedule_paid: "שולם לחובות",
  payoff_schedule_debt_left: "חוב שנותר",
  payoff_schedule_available: "פנוי החודש",
  payoff_schedule_one_time: "כסף חד־פעמי",
  payoff_schedule_col_debt: "חוב",
  payoff_schedule_col_start: "התחלה",
  payoff_schedule_col_interest: "ריבית",
  payoff_schedule_col_paid: "שולם",
  payoff_schedule_col_left: "נותר",
  payoff_schedule_paid_off: "נסגר!",
  payoff_schedule_ef: "קרן לשעת חירום",
  payoff_schedule_unused: "נשאר (לא נדרש)",

  simulation_title: "סימולציה",
  simulation_subtitle:
    "שחקו עם התקציב, או בדקו כמה זמן ייקח לסגור חובות — בלי לשנות נתונים אמיתיים.",
  simulation_tab_budget: "תקציב",
  simulation_tab_payoff: "סגירת חובות",
  simulation_loading: "טוען סימולציה…",
  simulation_load_error: "לא ניתן לטעון את הסימולציה",
  simulation_save: "שמור",
  simulation_saving: "שומר…",
  simulation_saved: "הסימולציה נשמרה",
  simulation_save_error: "לא ניתן לשמור את הסימולציה",
  simulation_reset: "איפוס",
  simulation_reset_confirm_title: "לאפס את הסימולציה?",
  simulation_reset_confirm:
    "פעולה זו תמחק את הסכומים והקטגוריות ההיפותטיות ותמלא מחדש לפי תשלומים קבועים (או החודש הקודם) והתשלומים החודשיים של החובות.",
  simulation_cancel: "ביטול",
  simulation_add: "הוסף",
  simulation_add_whatif: "הוסף היפותטי",
  simulation_add_whatif_title: "הוספת קטגוריה היפותטית",
  simulation_whatif_name: "שם",
  simulation_whatif_name_placeholder: "לדוגמה: עבודה צדדית / רכב חדש",
  simulation_whatif_type: "סוג",
  simulation_whatif_hint:
    "שורות היפותטיות קיימות רק בסימולציה ואינן מתווספות לקטגוריות האמיתיות.",
  simulation_whatif_badge: "היפותטי",
  simulation_remove_whatif: "הסר",
  simulation_no_categories: "אין קטגוריות בחלק זה.",
  simulation_section_income: "הכנסות",
  simulation_section_expenses: "הוצאות",
  simulation_col_category: "קטגוריה",
  simulation_col_recurring: "קבוע",
  simulation_col_prev: "חודש קודם",
  simulation_col_avg3: "ממוצע 3 ח׳",
  simulation_col_sim: "סימולציה",
  simulation_totals_title: "תמונה חודשית מדומה",
  simulation_total_income: "הכנסות",
  simulation_total_expenses: "הוצאות",
  simulation_total_net: "נטו",
  simulation_section_debts: "תשלומי חובות",
  simulation_debts_hint:
    "ממולא לפי התשלום החודשי של כל חוב פתוח. שנו שורה כדי לנסות תשלום אחר.",
  simulation_debts_fill: "מלא מהחובות",
  simulation_debts_filled: "תשלומי החובות מולאו לפי החובות שלך",
  simulation_col_debt: "חוב",
  simulation_debt_balance: "יתרה {amount}",
  simulation_debts_required: "תשלומי חובות נדרשים בחודש",
  simulation_debts_available: "נשאר לחובות",
  simulation_debts_available_hint: "הכנסות פחות כל שאר ההוצאות",
  simulation_debts_covered: "אפשר לעמוד בתשלומי החובות החודשיים, ונשארים {amount}.",
  simulation_debts_short: "חסרים {amount} בחודש כדי לעמוד בתשלומי החובות.",
  simulation_debts_below_required:
    "תשלומי החובות בסימולציה נמוכים ב-{amount} ממה שהחובות דורשים בכל חודש.",

  form_add_title: "הוסף עסקה",
  form_expense: "הוצאה",
  form_income: "הכנסה",
  form_amount: "סכום",
  form_date: "תאריך",
  form_category: "קטגוריה",
  form_book: "ספר",
  form_merchant: "ספק / תיאור",
  form_merchant_placeholder: "לדוגמה: סופרמרקט",
  form_note: "הערה",
  form_note_placeholder: "הערה אופציונלית…",
  form_installment: "תשלום {n} מתוך {total}",
  form_tags: "תגיות",
  form_tag_placeholder: "הוסף תגית…",
  form_add_tag: "הוסף",
  form_auto_suggested: "הוצע אוטומטית מהיסטוריית ספקים",
  form_suggested_prefix: "מוצע:",
  form_receipt: "קבלה",
  form_attach_photo: "צרף תמונה",
  form_receipt_attached: "קבלה כבר מצורפת",
  form_cancel: "ביטול",
  form_saving: "שומר…",
  form_save_changes: "שמור שינויים",
  form_add_transaction: "הוסף עסקה",

  picker_placeholder: "בחר קטגוריה…",
  picker_search: "חפש קטגוריות…",
  picker_no_category: "לא נמצאה קטגוריה.",
  picker_pinned: "נעוצות",
  picker_all: "הכל",
  picker_create_new: "צור קטגוריה חדשה",
  picker_new_category_title: "קטגוריה חדשה",
  picker_name: "שם",
  picker_icon: "אייקון",
  picker_color: "צבע",
  picker_name_placeholder: "לדוגמה: חדר כושר",
  picker_cancel: "ביטול",
  picker_create: "צור",

  fab_add_transaction: "הוסף עסקה",

  tags_tab: "תגיות",
  tags_title: "תגיות",
  tags_add: "תגית חדשה",
  tags_no_tags: "אין תגיות עדיין. צור תגית לסימון הוצאות.",
  tags_name: "שם",
  tags_name_placeholder: "לדוגמה: טיול ביוון",
  tags_color: "צבע",
  tags_create_title: "תגית חדשה",
  tags_edit_title: "עריכת תגית",
  tags_create: "צור",
  tags_save: "שמור",
  tags_saving: "שומר…",
  tags_cancel: "ביטול",
  tags_delete_confirm: "עסקאות עם תגית זו לא יימחקו.",
  tags_stats_spent: "סה״כ הוצאה",
  tags_stats_transactions: "עסקאות",
  tags_stats_empty: "אין הוצאות החודש.",
  tags_picker_search: "חפש או צור תגית…",
  tags_picker_no_results: "לא נמצאו תגיות.",
  tags_picker_create: "צור",

  nav_statistics: "סטטיסטיקות",
  stats_title: "סטטיסטיקות",
  stats_date_from: "מתאריך",
  stats_date_to: "עד תאריך",
  stats_preset: "תקופה מוגדרת",
  stats_preset_this_month: "החודש",
  stats_preset_last_month: "חודש שעבר",
  stats_preset_last_3_months: "3 חודשים אחרונים",
  stats_preset_last_6_months: "6 חודשים אחרונים",
  stats_preset_this_year: "השנה",
  stats_preset_custom: "מותאם אישית",
  stats_group_by: "קבץ לפי",
  stats_group_none: "ללא קיבוץ",
  stats_group_category: "קטגוריה",
  stats_group_tag: "תגית",
  stats_group_month: "חודש",
  stats_group_merchant: "ספק",
  stats_col_date: "תאריך",
  stats_col_merchant: "ספק",
  stats_col_category: "קטגוריה",
  stats_col_amount: "סכום",
  stats_col_type: "סוג",
  stats_col_tags: "תגיות",
  stats_col_note: "הערה",
  stats_col_count: "עסקאות",
  stats_col_income: "הכנסות",
  stats_col_expenses: "הוצאות",
  stats_col_net: "נטו",
  stats_col_name: "שם",
  stats_col_month: "חודש",
  stats_summary_income: "סה״כ הכנסות",
  stats_summary_expenses: "סה״כ הוצאות",
  stats_summary_net: "נטו",
  stats_summary_transactions: "עסקאות",
  stats_no_results: "לא נמצאו עסקאות לפי הסינון שנבחר.",
  stats_loading: "טוען…",

  guide_next_step: "הצעד הבא",
  guide_needs_attention: "דורש תשומת לב",
  guide_dismiss_snooze: "תזכיר לי בעוד שבוע",
  guide_bell_title: "הקצב הפיננסי שלך",
  guide_bell_empty: "הכול תקין — אין פריטים ממתינים.",
  guide_suggested: "מוצע",
  guide_looks_good: "נראה טוב",
  guide_looks_good_done: "הקטגוריות אושרו",
  guide_cta: "עבור",
  guide_email_cta: "פתח באתר",
  guide_setup_categories_title: "חסרות קטגוריות מעודכנות",
  guide_setup_categories_reason: "אשר או התאם את ברירת המחדל כדי שהתקציב יתאים להוצאות שלך.",
  guide_setup_import_title: "חסרה היסטוריית עסקאות",
  guide_setup_import_reason: "ייבא כ־3 חודשי עסקאות כדי שהתקציבים והתובנות יהיו אמינים.",
  guide_setup_recurring_title: "חסרות הוצאות קבועות",
  guide_setup_recurring_reason: "שכירות, מנויים והוצאות קבועות צריכות להופיע כאן.",
  guide_setup_budget_current_title: "חסר תקציב לחודש הנוכחי",
  guide_setup_budget_current_reason: "שמור תקציב שנכנס במסגרת ההכנסה החודשית — ההוצאות לא צריכות לעלות על ההכנסה.",
  guide_setup_budget_next_title: "חסר תקציב לחודש הבא",
  guide_setup_budget_next_reason: "תכנן את החודש הבא במסגרת ההכנסה לפני שהוא מתחיל.",
  guide_habit_weekly_activity_title: "פעולות פיננסיות חסרות",
  guide_habit_weekly_activity_reason: "לא נרשמו הוצאות או סנכרון בנק השבוע — הוסף פעילות או הרץ סנכרון.",
  guide_habit_budget_current_title: "חסר תקציב לחודש הנוכחי",
  guide_habit_budget_current_reason: "תקציב החודש חסר או גבוה מההכנסה.",
  guide_habit_budget_next_title: "חסר מידע לחודש הבא",
  guide_habit_budget_next_reason: "סוף החודש קרוב ותקציב החודש הבא חסר או גבוה מההכנסה.",
  guide_habit_budget_mismatch_title: "התקציב לא תואם להוצאות",
  guide_habit_budget_mismatch_reason: "{count} קטגוריות חורגות מהתקציב או מתחת להוצאות הקבועות.",
  guide_habit_overdue_tasks_title: "משימות חיסכון באיחור",
  guide_habit_overdue_tasks_reason: "יש לך {count} משימות פתוחות שעברו את תאריך היעד.",
  guide_banner_import: "ייבא מספיק היסטוריה כך שלפחות 3 חודשים יכללו עסקאות.",
  guide_banner_budget: "שמור תקציב שנכנס במסגרת ההכנסה (ולחודש הבא לקראת סוף החודש).",
  guide_banner_recurring: "הוסף לפחות הוצאה קבועה פעילה אחת.",
  settings_alerts_guide_email: "שלח גם תזכורות הקמה ושבועיות באימייל",
};

export const translations: Record<Locale, Translations> = { en, he };

// Module-level locale state for use in non-React utility functions
let _locale: Locale = "en";

export function setModuleLocale(locale: Locale) {
  _locale = locale;
}

export function getModuleLocale(): Locale {
  return _locale;
}

export function getIntlLocale(locale: Locale = _locale): string {
  return locale === "he" ? "he-IL" : "en-US";
}
