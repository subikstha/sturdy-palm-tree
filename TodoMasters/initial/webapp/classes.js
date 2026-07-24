import { observerMixin } from "./mixin.js";

class TodoItem {
  constructor(text) {
    this.text = text;
  }
  equals(other) {
    // Value object pattern
    return this.text == other.text;
  }
}

// Since we want only one TodoList this is a candidate for a Singleton
class TodoList {
  // Data
  #data = new Set(); // #data means it is private field that cannot be accessed from the outside
  get items() {
    return this.#data;
  }
  //   Singleton
  static instance = null; // instance is a class field not an instance field
  static {
    this.instance = new TodoList();
  } // The static code block will be executed when the class is parsed, even if we have not instantiated any objects
  static getInstance() {
    return this.instance;
  }
  constructor() {
    if (TodoList.instance) {
      throw new Error("Use TodoList.getInstance() to access the list"); // prevent const todoList3 = new TodoList()
    }
  }
}

Object.assign(TodoList.prototype, observerMixin);

// const items = (new TodoList).items; // we can use as a property
// const todoList1 = TodoList.getInstance();
// const todoList2 = TodoList.getInstance(); These two will only return the one instance
