
# TaskFlow - To-Do Web Application

## About the Project

TaskFlow is a simple and responsive To-Do Web Application developed using Python Flask and SQLite.

It helps users organize their daily activities by adding tasks, viewing tasks, marking tasks as completed, and deleting tasks.

## Technologies Used

- Python 3
- Flask
- SQLite
- HTML5
- CSS3

## Features

- Add new tasks
- View all tasks
- Mark tasks as completed
- Change completed tasks back to pending
- Delete tasks
- Display total, completed and pending task counts
- Store tasks permanently using SQLite
- Responsive user interface

## Project Structure

```text
Task-7/
│
├── app.py
├── requirements.txt
├── README.md
├── tasks.db
│
├── templates/
│   └── index.html
│
└── static/
    └── style.css
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate into the project

```bash
cd Task-7
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

### 5. Open in browser

```text
http://127.0.0.1:5000
```

## Database

The application uses SQLite.

A database named `tasks.db` is automatically created when the application starts.

The tasks table contains:

| Column | Description |
|---|---|
| id | Unique task ID |
| title | Task description |
| completed | Completion status |
| created_at | Task creation timestamp |

## Application Routes

| Method | Route | Function |
|---|---|---|
| GET | / | Display all tasks |
| POST | /add | Add a task |
| POST | /complete/<id> | Toggle task completion |
| POST | /delete/<id> | Delete a task |

## Author

Developed as part of Workora Internship - Task 7.

## License

This project is developed for educational purposes.
```

Save and exit.

## Step 11: Create .gitignore

Run:

```bash
nano .gitignore
```

Add:

```text
__pycache__/
*.pyc
.venv/
venv/
.env
```

Save and exit.

## Step 12: Verify your project

Run:

```bash
ls -la
```

Expected structure:

```text
Task-7/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── tasks.db
├── templates/
│   └── index.html
└── static/
    └── style.css
```

## Step 13: Capture screenshots

Before submitting, capture these screenshots using your Android screenshot function:

1. Main page showing the To-Do application.
2. Tasks successfully added.
3. A completed task.
4. Task successfully deleted.

Store them in a folder named `screenshots`.

---

**Your next action:** Send me the output of:

```bash
ls -la
```

Then we'll verify the Flask application, test the database operations and push the completed project to your GitHub repository.

