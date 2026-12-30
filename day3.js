/*
you fetch a user's to-do list from your backend, filter down to completed items, and format them for the UI.
Your Task: Write an async arrow function getCompletedTodos(userId) that:
1. Fetches all todos for a user from: `${BASE_URL}/todos?userId=${userId}`
2. Checks if (!response.ok) and throws an Error if the request fails.
3. Parses the JSON array (const todos = await response.json();).
4. Uses .filter() (keep only completed === true) + .map() (format each item as `[DONE] ${title}` using destructuring and a template literal).
5. Logs the final array and always logs "Spinner hidden" inside a finally block.
*/
const BASE_URL = "https://jsonplaceholder." + "typicode.com";

const getCompletedTodos = async (userId) => {
  try {
    console.log("Spinner shown...");
    // 1. await fetch(...)
    const response = await fetch(`${BASE_URL}/todos?userId=${userId}`)
    // 2. if (!response.ok) throw new Error(...)
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    // 3. const todos = await response.json();
    const todos = await response.json();
    // 4. Filter completed === true and map to `[DONE] ${title}`
    const completedTodos = todos.filter(todo => todo.completed).map(todo => `[DONE] ${todo.title}`); console.log(completedTodos);
    // 5. console.log(...) the formatted list
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    // 6. Log "Spinner hidden"
