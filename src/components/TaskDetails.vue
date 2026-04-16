<template>
    <div class="task-item">
        <div class="task-content">
            <span class="task-title">{{ task.title }}</span>
        </div>
        <div class="task-actions">
            <button class="icon-btn favorite-btn" :class="{ 'is-favorite': task.wishlist }" title="Toggle favorite" @click="taskStore.toggleFavorite(task.id)">
                <span class="material-symbols-outlined favorite-icon">favorite</span>
            </button>
            <button class="icon-btn delete-btn" title="Delete task" @click="taskStore.deleteTask(task.id)">
                <span @click="taskStore.deleteTask(task.id)" class="material-symbols-outlined delete-icon">delete</span>
            </button>
        </div>
    </div>
</template>


<script>
import { useTaskStore } from '../stores/TaskStore'

export default {
    name: 'TaskDetails',
    props: [
        'task'
    ],
    setup() {
        const taskStore = useTaskStore()
        return {
            taskStore
        }
    }
}
</script>