# Playwright POM Scaffold (JavaScript)

A minimal, clean Playwright framework scaffold using the Page Object Model (POM) pattern. This repository intentionally ships with no pre-created pages or tests so you can add your own quickly and keep only what you need.

## 🚀 Features

- **Data-Driven Testing**: Run tests with different user data sets
- **Page Object Model**: Clean and maintainable code structure
- **Cross-Browser Testing**: Support for Chrome, Firefox, and Safari
- **Parallel Execution**: Run tests in parallel for faster execution
- **Rich Reporting**: HTML and JSON reports with screenshots and videos
- **Utility Functions**: Helper functions for data management and test operations

## 📁 Project Structure

```
playwright-data-driven-framework/
├── data/
│   └── users.json              # Test data for 5 different users
├── pages/
│   ├── BasePage.js            # Base page class with common methods
│   └── TodoPage.js            # TodoMVC page object
├── tests/
│   ├── smoke.spec.js          # Basic smoke tests
│   └── todo.data-driven.spec.js # Data-driven tests for all users
├── utils/
│   ├── dataHelper.js          # Data loading and management utilities
│   └── testHelper.js          # Test execution utilities
├── package.json               # Dependencies and scripts
├── playwright.config.js       # Playwright configuration
└── README.md                  # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npm run install:browsers
   ```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View test reports
```bash
npm run test:report
```

### Run specific test file
```bash
npx playwright test tests/smoke.spec.js
```

### Run tests for specific browser
```bash
npx playwright test --project=chromium
```

## 📊 Test Data

The framework includes test data for 5 different users in `data/users.json`:

1. **John Doe** - john_doe@example.com
2. **Jane Smith** - jane.smith@example.com  
3. **Mike Johnson** - mike.johnson@example.com
4. **Sarah Wilson** - sarah.wilson@example.com
5. **David Brown** - david.brown@example.com

Each user has:
- Personal information (name, email, username)
- Password for authentication
- Set of todo items for testing

## 🎯 Test Scenarios

### Data-Driven Tests (`todo.data-driven.spec.js`)
For each of the 5 users, the framework runs:

1. **Add Todos Test**: Adds all todos for the user and verifies they're created
2. **Complete Todos Test**: Marks todos as completed and verifies the status
3. **Delete Todos Test**: Removes todos and verifies they're deleted
4. **Filter Todos Test**: Tests filtering by active/completed/all todos
5. **Edit Todos Test**: Modifies todo text and verifies changes
6. **Clear Completed Test**: Removes all completed todos
7. **Mixed Operations Test**: Combines multiple operations in one test

### Smoke Tests (`smoke.spec.js`)
Basic functionality tests:
- Application loading verification
- Single todo creation
- Data helper functionality
- Basic CRUD operations

## 🔧 Configuration

### Playwright Configuration (`playwright.config.js`)
- **Base URL**: https://demo.playwright.dev/todomvc
- **Browsers**: Chrome, Firefox, Safari
- **Parallel Execution**: Enabled
- **Screenshots**: On failure
- **Videos**: On failure
- **Traces**: On first retry

### Customizing Test Data
Edit `data/users.json` to modify user information or add more users:

```json
{
  "id": 6,
  "username": "new_user",
  "email": "new.user@example.com",
  "password": "NewPassword123!",
  "firstName": "New",
  "lastName": "User",
  "todos": [
    "New todo item 1",
    "New todo item 2"
  ]
}
```

## 📝 Page Object Model

### BasePage (`pages/BasePage.js`)
Common methods for all pages:
- `navigateTo(url)` - Navigate to URL
- `clickElement(selector)` - Click element
- `fillInput(selector, text)` - Fill input field
- `waitForElement(selector)` - Wait for element visibility
- `takeScreenshot(name)` - Capture screenshot

### TodoPage (`pages/TodoPage.js`)
TodoMVC-specific methods:
- `addTodo(text)` - Add new todo
- `toggleTodo(index)` - Toggle todo completion
- `deleteTodo(index)` - Delete todo
- `filterTodos(filter)` - Filter todos by status
- `editTodo(index, newText)` - Edit todo text

## 🛠️ Utilities

### DataHelper (`utils/dataHelper.js`)
- `getAllUsers()` - Get all user data
- `getUserById(id)` - Get user by ID
- `getUserByUsername(username)` - Get user by username
- `generateRandomString(length)` - Generate random string
- `getCurrentTimestamp()` - Get formatted timestamp

### TestHelper (`utils/testHelper.js`)
- `logTestInfo()` - Log test information
- `waitForCondition()` - Wait for custom condition
- `retryOperation()` - Retry failed operations
- `validateTestEnvironment()` - Validate test setup

## 📊 Reports and Results

After running tests, you'll find:
- **HTML Report**: Interactive report with test results
- **Screenshots**: Captured on test failures
- **Videos**: Recorded for failed tests
- **Traces**: Detailed execution traces for debugging

## 🚀 Extending the Framework

### Adding New Page Objects
1. Create new page class extending `BasePage`
2. Define page-specific selectors and methods
3. Import and use in test files

### Adding New Test Data
1. Create new JSON files in `data/` directory
2. Update `DataHelper` to load new data
3. Use in test files with data-driven approach

### Adding New Tests
1. Create new `.spec.js` files in `tests/` directory
2. Import required page objects and utilities
3. Follow existing patterns for consistency

## 🐛 Troubleshooting

### Common Issues

1. **Browser not found**: Run `npm run install:browsers`
2. **Tests failing**: Check if TodoMVC demo site is accessible
3. **Slow tests**: Reduce parallel workers in config
4. **Memory issues**: Increase Node.js memory limit

### Debug Mode
Use debug mode to step through tests:
```bash
npm run test:debug
```

## 📈 Best Practices

1. **Keep tests independent**: Each test should be able to run standalone
2. **Use meaningful test names**: Describe what the test validates
3. **Handle async operations**: Always await async operations
4. **Clean test data**: Use fresh data for each test run
5. **Regular maintenance**: Update selectors and test data as needed

## 🤝 Contributing

1. Follow the existing code structure
2. Add tests for new functionality
3. Update documentation for changes
4. Ensure all tests pass before submitting

## 📄 License

This project is licensed under the ISC License.