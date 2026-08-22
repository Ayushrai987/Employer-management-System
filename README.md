# 🏢 Employee Management System (EMS)

A React-based Employee Management System where an **Admin** can assign tasks to employees, and **Employees** can view and manage their own task workflow — all stored in the browser's localStorage (no backend required).

---

## ✨ Features

- 🔐 **Role-based Login** — Separate login flows for Admin and Employees
- 📝 **Task Assignment** — Admin can create and assign tasks to specific employees by name
- 📊 **Task Overview** — Admin sees a live table of all employees' task counts (New / Active / Completed / Failed)
- ✅ **Task Management** — Employees can Accept, Complete, or Mark tasks as Failed
- 🏷️ **Visual Task Cards** — Color-coded cards for New (blue), Active (yellow), Completed (green), and Failed (red) tasks
- 📈 **Stats Dashboard** — Employees see their task count summary at a glance
- 💾 **Persistent Storage** — All data is saved to localStorage and survives page refresh
- 🌑 **Dark UI** — Sleek dark-themed interface with glassmorphism-style cards
- 📱 **Responsive Design** — Works on mobile, tablet, and desktop
- ⚡ **Inline Error Feedback** — Login errors shown inline without browser alerts

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool and dev server |
| Tailwind CSS v4 | Utility-first styling |
| React Context API | Global state management |
| localStorage | Client-side data persistence |
| ESLint | Code linting |

---

## 📁 Project Structure

```
ems/
├── public/
│   └── favicon.svg                  # App favicon
├── src/
│   ├── components/
│   │   └── Auth/
│   │       ├── Login.jsx               # Login page (Admin & Employee)
│   │       ├── DashBoard/
│   │       │   ├── AdminDashboard.jsx     # Admin view (Create tasks, overview table)
│   │       │   └── EmployeeDashboard.jsx  # Employee view (Stats + Task cards)
│   │       ├── TaskList/
│   │       │   ├── TaskList.jsx        # Task card container + action handlers
│   │       │   ├── NewTask.jsx         # Card: newly assigned task (blue)
│   │       │   ├── AcceptTask.jsx      # Card: active/in-progress task (yellow)
│   │       │   ├── CompleteTask.jsx    # Card: completed task (green)
│   │       │   └── FailedTask.jsx      # Card: failed task (red)
│   │       └── other/
│   │           ├── Header.jsx          # Top bar with greeting + logout button
│   │           ├── CreateTask.jsx      # Admin task creation form
│   │           ├── AllTask.jsx         # Admin employee task overview table
│   │           └── TaskListNumber.jsx  # Employee stat cards (counts)
│   ├── context/
│   │   └── AuthProvider.jsx        # React Context for employee data (global state)
│   ├── utils/
│   │   └── localStorage.jsx        # localStorage helpers: get / set / update
│   ├── App.jsx                     # Root component with login/session/routing logic
│   ├── App.css                     # Custom scrollbar styles
│   ├── index.css                   # Global styles + Tailwind import
│   └── main.jsx                    # React entry point
├── index.html                      # HTML shell
├── vite.config.js                  # Vite + Tailwind plugin config
├── eslint.config.js                # ESLint rules
├── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** v18 or higher
- **npm** (comes with Node.js)

### Steps

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd ems

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at **http://localhost:5173**

> **First-run note:** On first load, the app automatically seeds 5 employees and their tasks into localStorage. No manual setup needed.

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | 123 |
| Employee (Arjun) | e@e.com | 123 |
| Employee (Sneha) | employee2@example.com | 123 |
| Employee (Ravi) | employee3@example.com | 123 |
| Employee (Priya) | employee4@example.com | 123 |
| Employee (Karan) | employee5@example.com | 123 |

---

## ⚙️ Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint for code quality checks |

---

## 🌍 Environment Variables

This project uses **no environment variables** — all data is managed via localStorage. No `.env` file is required.

---

## ⚙️ How Key Features Work

### 🔐 Authentication
- Login is handled in `App.jsx` via `handleLogin()`, which returns `true` on success or `false` on failure.
- **Admin** credentials are hardcoded (`admin@example.com / 123`).
- **Employee** credentials are verified against the `employees` array in localStorage.
- On success, the role and user data are stored in `localStorage.loggedInUser`.
- On page refresh, `useState` lazy initializers in `App.jsx` and `AuthProvider.jsx` read from localStorage synchronously — restoring the session without any flash or delay.
- Login errors display as an **inline message** inside the card (no browser `alert()`).
- Logout calls `handleLogout()` which removes `loggedInUser` from localStorage and resets state.

### 📝 Task Creation (Admin)
- The `CreateTask` component lets the Admin fill a form with: title, description, date, category, and employee name.
- On submit, it matches the employee by first name (case-insensitive), creates the task object directly as a `const`, and appends it to the matched employee's `tasks` array.
- `taskCounts.newTask` is incremented and the updated data is saved to both React Context and localStorage.
- Success and error messages are shown inline below the form heading.

### ✅ Task Management (Employee)
- `TaskList.jsx` maps over the employee's tasks and renders the correct card per status:
  - `newTask: true` → `NewTask` card (blue) with **Accept Task** button
  - `active: true` → `AcceptTask` card (yellow) with **Completed** and **Failed** buttons
  - `completed: true` → `CompleteTask` card (green, read-only)
  - `failed: true` → `FailedTask` card (red, read-only)
- On every action, `taskCounts` are **recalculated from the tasks array** (not incremented/decremented) for guaranteed accuracy.
- All changes persist to localStorage immediately via `updateLocalStorage()`.

### 🌐 State Management
- `AuthContext` holds the full employees array globally.
- Both `CreateTask` (admin) and `TaskList` (employee) consume the same context via `useContext(AuthContext)`.
- `useState` lazy initializers are used (instead of `useEffect + setState`) to avoid cascading renders — fully ESLint `react-hooks/set-state-in-effect` compliant.

---

## 📸 Screenshots

> _Add screenshots here once the app is running._

| Login Page | Admin Dashboard | Employee Dashboard |
|---|---|---|
| _screenshot_ | _screenshot_ | _screenshot_ |

---

## 🔮 Future Improvements

- [ ] Add a real backend (Node.js + Express or Firebase) to replace localStorage
- [ ] Add admin ability to delete or edit tasks
- [ ] Replace the "Assign To" text input with a dropdown of employee names
- [ ] Add employee-specific task filtering and search
- [ ] Add authentication with JWT tokens
- [ ] Add email notifications when tasks are assigned
- [ ] Add React Router for deep linking and browser history support
- [ ] Add TypeScript for type safety across the codebase
- [ ] Add unit tests with Vitest and React Testing Library
- [ ] Add pagination or infinite scroll for large task lists
- [ ] Support multiple admins
- [ ] Add task priority levels (Low, Medium, High)
- [ ] Add a task deadline countdown indicator

---

## 👤 Author

**Umesh**

- GitHub: [@umesh](https://github.com)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
# Employer-management-System
