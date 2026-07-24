import { TodoItem, TodoList } from "./classes";

class Command {
  name;
  args; // typically are Arrays
  constructor(name, args) {
    this.name = name;
    this.args = args;
  }
}

const Commands = {
  ADD: "add",
  DELETE: "delete",
};

const CommandExecutor = {
  execute(command) {
    const todoList = TodoList.getInstance();
    switch (command.name) {
      case Commands.ADD:
        const todoInput = globalThis.DOM.todoInput;
        const todoText = todoInput.value.trim();
        const itemInList = todoList.find(todoText);

        if (todoText != "" && itemInList == undefined) {
          todoInput.value = "";
          todoList.add(new TodoItem(todoText));
        }
        break;
      case Commands.DELETE:
        const [textToDelete] = command.args;
        todoList.delete(textToDelete);
        break;
    }
  },
};
