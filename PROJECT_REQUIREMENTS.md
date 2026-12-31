# SpendWise — Project Requirements

## 1. Project Overview

**Project Name:** SpendWise

**Project Type:** Personal Budget Management Application

**Purpose:**

To help individuals manage their monthly budget, monitor spending by category, and develop better spending habits.

**Description:**

SpendWise is a personal budget management application that allows users to allocate their monthly budget to different spending categories, plan their savings, track the amount spent in each category, and monitor their remaining budget.

SpendWise records spending entries as an amount and date so it can calculate totals by category. It does not store purchase details such as merchants, descriptions, or receipts.

---

## 2. Problem Definition

### Problem

Individuals often struggle to understand where their money goes because they do not consistently monitor their spending or establish clear spending limits.

As a result, they may overspend on certain categories and have little or no money left to save at the end of the month.

### Proposed Solution

SpendWise helps individuals manage their monthly finances by allowing them to:

- Set a monthly budget.
- Allocate their budget to different spending categories.
- Plan how much money they want to save.
- Monitor the amount spent in each category.
- Track the remaining budget available for spending.

---

## 3. Target Users

### Primary Target Users

Individuals who want to manage their personal finances, control daily spending, and build consistent saving habits.

### User Needs

1. Understand how their money is allocated.
2. Set spending limits for different categories.
3. Monitor how much they have spent.
4. Know how much budget remains.
5. Allocate money for savings consistently.

### User Goals

- Develop better spending habits.
- Avoid unnecessary overspending.
- Maintain consistent savings.
- Have better control over monthly finances.

---

## 4. Project Scope

### 4.1 In Scope

The MVP includes:

1. User Authentication
2. Monthly Budget Management
3. Budget Allocation
4. Savings Allocation
5. Custom Category Management
6. Spending Management
7. Dashboard
8. Monthly Navigation
9. Copy an Existing Monthly Budget
10. Currency Preference
11. Theme Selection
12. Budget and Spending Warnings

### 4.2 Out of Scope

The following features are not included in the first version:

- Bank integration.
- Automatic bank transaction synchronization.
- Income tracking.
- Detailed transaction history, such as merchants, descriptions, and receipts. SpendWise does store simple amount-and-date spending entries for category totals.
- Recurring expenses.
- Multiple wallets.
- PDF or Excel export.
- Notifications.
- Weekly and yearly budgeting.
- Google Login or other social login methods.

---

## 5. Functional Requirements

### 5.1 User Authentication

SpendWise supports multiple users through individual accounts.

Requirements:

- Users can register using an email and password.
- Users provide a username during registration; username and email must be unique.
- Usernames are limited to 20 characters; email addresses are limited to 255 characters.
- Passwords must be between 8 and 128 characters.
- Registration is open to anyone who has access to the application.
- Successful registration automatically logs the user in.
- Users can log in and log out.
- Users must be authenticated to access the dashboard.
- Each user can only access and manage their own data.
- User data must remain separate from other users.

### 5.2 Monthly Budget Management

Requirements:

- Users manually enter their total budget for each month.
- The total budget must be greater than zero.
- Each calendar month has its own budget.
- A new month does not automatically inherit the previous month's budget.
- If no budget exists for the selected month, SpendWise displays a no-budget state.
- Users can change their monthly budget whenever necessary.
- Users can create and save a monthly budget before setting up its allocations.
- Changes to one month's budget do not affect other months.

### 5.3 Budget Allocation Management

Users can divide their monthly budget into different spending categories and savings using fixed amounts.

Requirements:

- Users enter and edit allocation amounts; percentage entry and automatic percentage conversion are not supported.
- Savings is included in the total allocation.
- Users may leave some of the monthly budget unallocated.
- When users add or edit an allocation, the backend rejects a change that would make total allocations exceed the monthly budget.
- Reducing the monthly budget below existing allocations can leave the budget over-allocated; the dashboard displays a warning.
- Users can modify their allocations whenever necessary.

**Example:**

Total Monthly Budget: Rp3,000,000

| Allocation     |          Amount |
| -------------- | --------------: |
| Food           |     Rp1,050,000 |
| Transportation |       Rp450,000 |
| Shopping       |       Rp300,000 |
| Entertainment  |       Rp300,000 |
| Savings        |       Rp900,000 |
| **Total**      | **Rp3,000,000** |

### 5.4 Savings Allocation

Savings are treated as a planned budget allocation, not an expense transaction or regular spending category.

Requirements:

- Users can allocate a portion of their monthly budget to savings.
- Savings is entered as a fixed amount and is included in total allocations.
- Each monthly budget can have only one Savings allocation.
- SpendWise only tracks planned savings.
- SpendWise does not track actual savings or connect to bank accounts.

### 5.5 Category Management

Users can create and manage their own spending categories for each monthly budget.

Requirements:

- Users can create custom categories for a monthly budget.
- Users can view their categories for each month.
- Users can edit category names.
- Users can delete categories.
- Category names must be unique within a monthly budget.
- Each category must have a budget allocation.
- Categories belong to a specific monthly budget.
- Categories from different months are treated as separate records.
- Users can create categories from scratch when setting up a new month.
- Users can copy categories as part of copying another existing month's budget.
- Changes to a category in one month must not affect categories in other months.

Savings is managed separately and is not a regular spending category.

### 5.6 Spending Management

SpendWise records each spending entry as an amount and date, then calculates the total spent for its category. It does not capture purchase details such as merchants or descriptions.

Requirements:

- Users can add a positive spending amount and select a date within the selected budget month.
- SpendWise adds the entry to the category's calculated spending total.
- Users can undo a newly added entry from its confirmation dialog; direct editing of the category's aggregate spent amount is not supported.
- Spending values start at zero when a new monthly budget is created or copied.
- Remaining budget is calculated automatically.
- Spending may exceed its category allocation; the current backend does not enforce a cumulative category spending limit.
- Savings does not have a spending amount.

**Formula:**

`Remaining = Allocated - Spent`

**Example:**

Food Allocation: Rp1,000,000

| Action           |    Amount |
| ---------------- | --------: |
| Initial Spending |       Rp0 |
| Add Spending     | Rp100,000 |
| Add Spending     |  Rp50,000 |
| Total Spent      | Rp150,000 |
| Remaining        | Rp850,000 |

### 5.7 Dashboard

The dashboard provides a clear overview of the user's monthly budget.

It displays:

- Total Monthly Budget
- Total Allocated
- Total Spent
- Total Remaining
- Planned Savings
- Category Overview

Each spending category displays:

- Allocated Amount
- Spent Amount
- Remaining Amount

The dashboard should remain simple and easy to understand.

The dashboard displays warnings when total allocations exceed the monthly budget or total spending exceeds the monthly budget. It does not display a warning solely because some of the budget remains unallocated.

### 5.8 Monthly Navigation

Requirements:

- Users can navigate between different months.
- The current month is displayed by default.
- Users can view previous months.
- Users can modify previous months' budget, allocations, categories, and spending data.
- Changes to one month do not affect other months.

### 5.9 Copy an Existing Monthly Budget

When viewing a month without a budget, users can choose to copy the configuration from another existing month.

The copied information includes:

- Total monthly budget.
- Spending categories and their names.
- Category allocations.
- Planned savings.

Additional requirements:

- Copied categories must be created as new category records for the new month.
- Category allocations must be associated with the new month's categories.
- The new month starts with no spending entries.
- Copying a budget must not modify the source month's data.
- Changes to copied categories or allocations must not affect the original month.

### 5.10 Overspending Behavior and Warnings

The current backend accepts spending entries without comparing the cumulative category spending to its allocation. The dashboard warns when total spending exceeds the monthly budget; it does not prevent the spending entry.

### 5.11 User Preferences

- Users can select a preferred display currency from IDR, USD, EUR, JPY, MYR, and SGD.
- Users can switch between light and dark themes.

---

## 6. Non-Functional Requirements

### 6.1 Usability

- The interface must be simple and easy to understand.
- Budget, spent, and remaining information must be clearly displayed.
- Updating spending should be quick and straightforward.
- Error messages must be understandable.
- The application must be responsive on desktop and mobile devices.

### 6.2 Performance

- Pages should load quickly.
- Data changes should be reflected without disruptive delays.
- Budget calculations should be responsive.
- The application should work smoothly with a reasonable number of categories and monthly records.

### 6.3 Reliability

- Budget and spending data must be saved correctly.
- Successfully saved changes must not be lost.
- Budget calculations must remain consistent.
- The application must display an error when saving fails.
- The interface must not report a change as successful when the database has not saved it.

### 6.4 Data Integrity

- Monthly budget amounts must be greater than zero; allocation amounts may be zero or greater; spending entries must be greater than zero.
- Allocation updates are limited so the resulting total allocation does not exceed the monthly budget. Reducing the budget can leave existing allocations above the new budget, which is shown as a dashboard warning.
- Spending entries are not currently limited by the remaining category allocation.
- Remaining must always be calculated from allocated minus spent.
- Each monthly budget can have only one Savings allocation.
- Each category can have only one allocation within its monthly budget.
- Each category name must be unique within its monthly budget.
- Category names are limited to 100 characters by the database schema.
- Spending dates must fall within the selected budget month.
- Changes must preserve the consistency of budget calculations.
- Changes to one month's data must not affect another month's data.

### 6.5 Security

- Input validation must be performed on both frontend and backend.
- Database credentials and secret keys must be stored in environment variables.
- Sensitive backend information must not be exposed through error messages.
- Authentication must protect access to user data.
- Each user must only be able to access and modify their own records.
- The backend must verify data ownership before performing operations.

---

## 7. User Flow & Acceptance Criteria

### 7.1 New User Flow

1. User opens SpendWise.
2. User registers using a username, email, and password.
3. Registration succeeds.
4. User is automatically logged in.
5. User enters the dashboard.
6. User creates or copies a monthly budget from the dashboard.

### 7.2 First-Time Setup

There is no separate setup wizard or completion state. The user creates a monthly budget, then can add categories, edit their allocations, and set planned savings from the dashboard. Allocation setup can remain incomplete, with some of the budget unallocated.

### 7.3 Returning User Flow

1. User opens SpendWise.
2. User logs in.
3. SpendWise opens the current month's dashboard.
4. User views the budget overview.
5. User can update spending, categories, or allocations.
6. User can navigate to other months.

### 7.4 Monthly Budget Flow

- If a budget exists for the selected month, SpendWise displays it.
- If no budget exists, SpendWise displays a no-budget state.
- Users can create a new budget.
- A new monthly budget starts with a zero-amount Savings allocation.
- Users can create categories from scratch or copy another existing month's configuration.
- Category and allocation changes are scoped to the selected monthly budget.

### 7.5 Copy Existing Budget Flow

1. User selects an existing month as the source.
2. SpendWise copies the total monthly budget.
3. SpendWise creates new category records using the source month's category names.
4. SpendWise copies the category allocations.
5. SpendWise copies the planned Savings allocation.
6. The new month starts with no spending entries.
7. The source month's data remains unchanged.

### 7.6 Acceptance Criteria Summary

| Feature            | Expected Result                                                             |
| ------------------ | --------------------------------------------------------------------------- |
| Authentication     | Users register with username, email, and password; log in and log out        |
| User Data          | Each user's data is isolated                                                 |
| Monthly Budget     | Users create and modify positive monthly budgets                             |
| Budget Allocation  | Users allocate fixed amounts; partial allocation is allowed                  |
| Savings            | One planned Savings allocation per month                                     |
| Categories         | Users manage month-specific categories with unique names per month           |
| Spending           | Users add dated spending entries and can undo a newly added entry            |
| Overspending       | Entries may exceed category allocation; dashboard warns on monthly overspend |
| Dashboard          | Displays monthly budget, allocation, spending, savings, and remaining totals |
| Monthly Navigation | Users view and modify budgets for different months                           |
| Copy Budget        | Another existing month's configuration can be copied without changing source |
| Preferences        | Users select a display currency and light or dark theme                      |

---

## 8. Project Principles

The following principles guide the development of SpendWise:

1. **Simplicity:** Build only the features necessary to solve the main problem.
2. **Flexibility:** Users should be able to adjust their budgets and spending values whenever necessary.
3. **Clarity:** Users should immediately understand their financial situation.
4. **Accuracy:** All budget calculations and displayed values must be consistent.
5. **User Control:** Users manage their own budget allocations and spending.
6. **Data Isolation:** Each user's financial data must remain private and separate.

---

## 9. Current MVP

The current version of SpendWise allows users to:

- Register with a username, email, and password; log in and log out.
- Set a positive monthly budget.
- Create custom spending categories for each month.
- Set fixed-amount allocations for categories and planned Savings; leave part of the budget unallocated.
- Add dated spending entries to categories and undo a newly added entry.
- Monitor allocated, spent, and remaining amounts.
- Navigate between months.
- Copy another existing month's budget configuration without affecting the source month.
- Select a preferred currency and light or dark theme.
- Keep personal financial data separate from other users.

Spending can currently exceed a category allocation. The dashboard warns when total spending exceeds the monthly budget, but the backend does not block the entry.
