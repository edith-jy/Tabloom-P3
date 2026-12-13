# Tabloom

Tabloom is a shared expense tracker that helps groups keep track of expenses and who still owes money. Users can add expenses, divide costs between participants, and track each person's payment status.

The application uses a native HTML, CSS, and JavaScript frontend, Vercel API routes, MongoDB with Mongoose, and Auth0 for authentication. Each Auth0 account has its own private expense list, allowing different groups to manage their expenses independently.

## Features

- Add, view, edit, and delete expenses.
- Authenticate users through Auth0.
- Keep expense records private to each Auth0 account.
- Select a payer and participants for each expense.
- Include or exclude the payer from the expense split.
- Divide expenses between participants, including handling remaining cents.
- Track each participant's share and payment status separately.
- Mark individual participant shares as paid or unpaid.
- View personal and individual balances.
- Store expense data persistently in MongoDB.

Participants within an expense group do not need individual accounts. Each authenticated account manages its own group of participants and associated expenses.

## Technologies

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Vercel API routes
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **Authentication:** Auth0
- **Token verification:** jose
- **Deployment:** Vercel
- **Version control:** Git and GitHub

## Prerequisites

- Node.js and npm.
- Vercel CLI.
- A MongoDB Atlas cluster and database user with read and write permissions.
- An Auth0 application configured for Single Page Applications.
- An Auth0 API configured with the identifier `https://tabloom-api`.
- A MongoDB connection string.

## Run locally

1. Clone the repository and open the project directory.

2. Create a `.env.local` file in the project root.

3. Add the required environment variables:

   - `MONGODB_URI`
   - `AUTH0_DOMAIN`
   - `AUTH0_CLIENT_ID`

4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the local development server:

   ```bash
   vercel dev
   ```

6. Open `http://localhost:3000` in your browser.

7. Log in using Auth0.

The Auth0 application must include the local development URL in its Allowed Callback URLs, Allowed Logout URLs, and Allowed Web Origins.

Environment variables and credentials should never be committed to GitHub or shared publicly.

## Authentication and data privacy

Tabloom uses Auth0 to authenticate users before allowing access to expense data.

Each authenticated account receives a unique owner identifier. This identifier is associated with every expense created by that account.

The API verifies access tokens before processing requests and checks expense ownership when retrieving, editing, updating payment statuses, or deleting records.

This keeps expenses belonging to separate Auth0 accounts isolated from one another, even though they are stored in the same MongoDB collection.

## API

The API routes are located in the `api` directory and connect the frontend to MongoDB through Mongoose.

- `GET /api/expenses` retrieves expenses belonging to the authenticated account.
- `POST /api/expenses` creates an expense associated with the authenticated account.
- `PUT /api/expenses/[id]` updates an existing expense.
- `PATCH /api/expenses/[id]` updates participant payment statuses.
- `DELETE /api/expenses/[id]` deletes an existing expense.
- `GET /api/auth-config` provides the Auth0 configuration required by the frontend.

Expense records contain information such as their description, payer, amount, date, participants, individual shares, and payment statuses. Each record also contains an owner identifier used to enforce account-specific access.

## Deploy on Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the following environment variables in Vercel project settings:
   - `MONGODB_URI`
   - `AUTH0_DOMAIN`
   - `AUTH0_CLIENT_ID`
4. Make sure the environment variables are enabled for the appropriate deployment environments.
5. Add the deployed Vercel URL to the Auth0 application's Allowed Callback URLs, Allowed Logout URLs, and Allowed Web Origins.
6. Redeploy the project after configuring the environment variables.

After deployment, log in and test creating, editing, and deleting expenses to confirm that the application and database are communicating correctly.

## Limitations

- Participants do not have individual login accounts. Authentication and expense ownership are managed at the Auth0 account level.
- All expenses are stored in one MongoDB collection, with ownership enforced through the API.
- Automated testing is outside the current scope of the project.
