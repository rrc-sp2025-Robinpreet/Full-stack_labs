# COMP-4002 Lab Starting Files
This repository hosts starting projects for the COMP-4002 labs.

To use a starting-branch, `checkout` the relevant branch according to this pattern:
`git checkout comp-4002-_lab-<number>-start`
## Lab 5.2 - Data Caching and Server State Management

### 1. Changes Made to the Application

For this lab, I decided to improve how the employee directory retrieves and manages data from the backend. Previously, the application used React useEffect and useState hooks to manually fetch employee information and manage loading and error states. I refactored this functionality using TanStack Query to introduce caching, automatic data fetching, and cache invalidation after adding new employees.

### 2. Tools Used

I used TanStack Query, an external React library designed for managing server state. I installed the library using npm and configured QueryClient and QueryClientProvider in the main application file. I used the useQuery hook to retrieve department information and the useQueryClient hook to invalidate cached data whenever a new employee is successfully added.

### 3. Impact on User Experience

This change is intended to improve the user experience by reducing unnecessary requests to the backend and allowing previously retrieved employee information to be reused. The application considers cached data fresh for sixty seconds. Loading and error states are also managed through TanStack Query. When an employee is successfully added, the department information is refreshed to display the updated data.

### 4. Impact on My Understanding

This integration helped me explore the difference between local component state and server state. I learned that external libraries can simplify data fetching and reduce the amount of repetitive code required in React components. I also gained an understanding of caching and query invalidation, which are important concepts when developing efficient and maintainable full-stack applications.

