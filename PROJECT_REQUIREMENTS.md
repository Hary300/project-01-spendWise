# SpendWise — Project Requirements

## 1. Project Overview

**Project Name:** SpendWise

**Project Type:** Personal Budget Management Application

**Purpose:**

To help individuals manage their monthly budget, monitor spending by category, and develop better spending habits.

**Description:**

SpendWise is a personal budget management application that allows users to allocate their monthly budget to different spending categories, plan their savings, track the amount spent in each category, and monitor their remaining budget.

SpendWise focuses on budget allocation and spending monitoring rather than recording individual transactions.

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
9. Copy Previous Month's Budget
10. Overspending Prevention

### 4.2 Out of Scope

The following features are not included in the first version:

- Bank integration.
- Automatic bank transaction synchronization.
- Income tracking.
- Individual transaction history.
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
- Registration is open to anyone who has access to the application.
- Successful registration automatically logs the user in.
- Users can log in and log out.
- Users must be authenticated to access the dashboard.
- Each user can only access and manage their own data.
- User data must remain separate from other users.

### 5.2 Monthly Budget Management

Requirements:

- Users manually enter their total budget for each month.
- Each calendar month has its own budget.
- A new month does not automatically inherit the previous month's budget.
- If no budget exists for the current month, SpendWise displays a `No Budget Set` state.
- Users can change their monthly budget whenever necessary.
- Users can create and save a monthly budget before setting up its allocations.
- Changes to one month's budget do not affect other months.

### 5.3 Budget Allocation Management

Users can divide their monthly budget into different spending categories and savings.

Requirements:

- Users can allocate their budget using percentages or fixed amounts.
- Entering a percentage automatically calculates its corresponding amount.
- Entering an amount automatically calculates its corresponding percentage.
- Updating one value automatically updates the other.
- Savings is included in the total allocation.
- Total allocation must equal exactly 100% before the budget allocation setup can be marked as complete.
- Total allocation cannot exceed 100%.
- Users can save an incomplete allocation setup and continue configuring it later.
- Users can modify their allocations whenever necessary.

**Example:**

Total Monthly Budget: Rp3,000,000

| Allocation     | Percentage |          Amount |
| -------------- | ---------: | --------------: |
| Food           |        35% |     Rp1,050,000 |
| Transportation |        15% |       Rp450,000 |
| Shopping       |        10% |       Rp300,000 |
| Entertainment  |        10% |       Rp300,000 |
| Savings        |        30% |       Rp900,000 |
| **Total**      |   **100%** | **Rp3,000,000** |

### 5.4 Savings Allocation

Savings are treated as a planned budget allocation, not an expense transaction or regular spending category.

Requirements:

- Users can allocate a portion of their monthly budget to savings.
- Savings can be defined using a percentage or a fixed amount.
- Savings is included in the total 100% allocation.
- Each monthly budget can have only one Savings allocation.
- SpendWise only tracks planned savings.
- SpendWise does not track actual savings or connect to bank accounts.

### 5.5 Category Management

Users can create and manage their own spending categories for each monthly budget.

Requirements:

- Users can create custom categories for a monthly budget.
- Users can view their categories for each month.
- Users can edit category names.
- Each category must have a budget allocation.
- Categories belong to a specific monthly budget.
- Categories from different months are treated as separate records.
- Users can create categories from scratch when setting up a new month.
- Users can also copy categories from the previous month's budget.
- Changes to a category in one month must not affect categories in other months.

Savings is managed separately and is not a regular spending category.

### 5.6 Spending Management

SpendWise does not record individual purchases or transactions.

Instead, users update the total spending amount for each category.

Requirements:

- Users can add an additional spending amount to a category.
- SpendWise automatically adds the new amount to the existing total.
- Users can directly edit the total spending amount to correct mistakes.
- Spending values start at zero when a new monthly budget is created or copied.
- Remaining budget is calculated automatically.
- Spending cannot exceed the allocated amount for its category.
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

If the monthly budget has not been fully allocated, the application should clearly indicate that the budget allocation setup is incomplete.

### 5.8 Monthly Navigation

Requirements:

- Users can navigate between different months.
- The current month is displayed by default.
- Users can view previous months.
- Users can modify previous months' budget, allocations, categories, and spending data.
- Changes to one month do not affect other months.

### 5.9 Copy Previous Month's Budget

When creating a budget for a new month, users can choose to copy the previous month's configuration.

The copied information includes:

- Total monthly budget.
- Spending categories and their names.
- Category allocations.
- Planned savings.

Additional requirements:

- Copied categories must be created as new category records for the new month.
- Category allocations must be associated with the new month's categories.
- The new month's spending values start at zero.
- Copying a previous month's budget must not modify the original month's data.
- Changes to copied categories or allocations must not affect the original month.

### 5.10 Overspending Prevention

SpendWise prevents users from recording spending beyond the allocated amount of a category.

Requirements:

- Users cannot add spending that exceeds the remaining allocation.
- Users cannot directly edit the total spending amount to a value greater than the allocated amount.
- The application displays a clear message when spending exceeds the available budget.
- Spending values can be corrected by editing the total spent amount.
- Overspending prevention applies to individual spending categories.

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

- Total allocation must equal 100% before the allocation setup is marked as complete.
- Spending must not exceed the allocated amount.
- Remaining must always be calculated from allocated minus spent.
- Budget and spending values must be valid non-negative amounts.
- Each monthly budget can have only one Savings allocation.
- Each category can have only one allocation within its monthly budget.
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
2. User registers using email and password.
3. Registration succeeds.
4. User is automatically logged in.
5. User enters the dashboard.
6. User starts the initial budget setup.

### 7.2 First-Time Setup

The initial setup is performed step by step:

1. Set Monthly Budget.
2. Create Expense Categories.
3. Allocate Budget.
4. Set Planned Savings.
5. Complete Budget Setup.
6. View Dashboard.

The monthly budget can be saved before the allocation setup is completed.

The total allocation must equal 100% before the setup can be marked as complete.

Users can return later to finish an incomplete setup.

### 7.3 Returning User Flow

1. User opens SpendWise.
2. User logs in.
3. SpendWise opens the current month's dashboard.
4. User views the budget overview.
5. User can update spending, categories, or allocations.
6. User can navigate to other months.

### 7.4 Monthly Budget Flow

- If a budget exists for the current month, SpendWise displays it.
- If no budget exists, SpendWise displays `No Budget Set`.
- Users can create a new budget.
- Users can save a budget before configuring its allocations.
- Users can create categories from scratch or copy the previous month's configuration.
- Previous monthly data remains unchanged.
- Incomplete allocation setup can be continued later.

### 7.5 Copy Previous Month's Budget Flow

1. User selects the option to copy the previous month's budget.
2. SpendWise copies the total monthly budget.
3. SpendWise creates new category records using the previous month's category names.
4. SpendWise copies the category allocations.
5. SpendWise copies the planned Savings allocation.
6. All spending values in the new month start at zero.
7. The previous month's data remains unchanged.

### 7.6 Acceptance Criteria Summary

| Feature                 | Expected Result                                                            |
| ----------------------- | -------------------------------------------------------------------------- |
| Authentication          | Users can register, log in, and log out                                    |
| User Data               | Each user has separate data                                                |
| Monthly Budget          | Users can create and modify monthly budgets                                |
| Budget Allocation       | Total allocation must equal 100% before setup is complete                  |
| Incomplete Budget Setup | Users can save and continue incomplete allocation setups                   |
| Savings                 | One planned Savings allocation per month                                   |
| Categories              | Users can create and manage month-specific categories                      |
| Category Independence   | Changes to one month's categories do not affect other months               |
| Spending                | Users can add spending and edit total spending                             |
| Overspending            | Spending cannot exceed category allocation                                 |
| Dashboard               | Displays monthly budget and spending overview                              |
| Monthly Navigation      | Users can view and modify previous months                                  |
| Copy Budget             | Previous month's configuration can be copied without changing the original |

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

## 9. MVP Goal

The first version of SpendWise should allow users to:

- Create an account and log in.
- Set a monthly budget.
- Create custom spending categories for each month.
- Allocate the monthly budget between spending categories and Savings.
- Save an incomplete budget setup and finish it later.
- Update spending amounts by category.
- Monitor allocated, spent, and remaining amounts.
- Navigate between months.
- Copy a previous month's budget configuration without affecting the original month.
- Keep personal financial data separate from other users.

**The main goal is to provide a simple but useful application that helps users control their spending and manage their monthly budget effectively.**
