

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
let todos: Todo[] = [];

//Add a new todo item
function addTodo(title: string): void {
  const newTodo: Todo = {
    id: Date.now(),
    title: title,
    completed: false,
  };
  todos.push(newTodo);
  console.log("task add successfully");
}
// Mark a todo item as completed
function ShowTodo(): void {
 console.log("Todo List:");
 todos.forEach((todo) => {
   console.log(`- ${todo.id} - ${todo.title} ${todo.completed ? "Completed" : "Pending"}`);
 });
}

// Mark a todo item as completed
function completeTodo(id: number): void {
  const todo = todos.find((item) => item.id === id);
    if (todo) {
        todo.completed = true;
        console.log(`Todo with id ${id} marked as completed.`);
    } else {
        console.log(`Todo with id ${id} not found.`);
    }   
}
// test the functions
addTodo("Learn TypeScript");
addTodo("Build a Todo App");
addTodo("Write unit tests");

ShowTodo();
completeTodo(todos[0].id);
ShowTodo();

