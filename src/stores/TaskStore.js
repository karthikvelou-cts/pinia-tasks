import { defineStore } from "pinia";

export const useTaskStore = defineStore("taskStore", {
    state: () => ({
        tasks: [
            {
                id: 1,
                title: "Buy groceries",
                description: "Description for Task 1",
                wishlist: false,
            },
            {
                id: 2,
                title: "Make Coffee",
                description: "Description for Task 2",
                wishlist: false,
            },
            {
                id: 3,
                title: "Prepare a breakfast",
                description: "Description for Task 3",
                wishlist: true,
            },
        ],
        name: "Karthik",
        newTaskTitle:""
    }),
    getters: {
        favs() {
            return this.tasks.filter(task => task.wishlist)
        },
        totalCount(){
            return this.tasks.length
        },
        favCount(){
            return this.favs.length
        }
    },
    actions: {
        addTask() {
            if (this.newTaskTitle.trim() === "") return;
            const newTask = {
                id: this.tasks.length + 1,
                title: this.newTaskTitle,
                description: "",
                wishlist: false,
            };
            this.tasks.push(newTask);
            this.newTaskTitle = "";
        },
        deleteTask(id) {
            this.tasks = this.tasks.filter(task => task.id !== id);
        },
        toggleFavorite(id) {
            const task = this.tasks.find(task => task.id === id);
            if (task) {
                task.wishlist = !task.wishlist;
            }
        }
    }
});