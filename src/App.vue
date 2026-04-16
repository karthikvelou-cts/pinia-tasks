<template>
  <main>
    <header class="main-header">Pinia Tasks</header>
    <h1 class="app-title">{{ taskStore.name }}</h1>
    <div class="add-tasks">
        <input type="text" v-model="taskStore.newTaskTitle" placeholder="Enter new task title" class="task-input" @keyup.enter="taskStore.addTask" />
        <button class="add-btn" @click="taskStore.addTask">Add Task</button>
    </div>
    <div class="tabs">
      <button :class="['tab-btn', { active: activeTab === 'all' }]" @click="activeTab = 'all'">All Tasks</button>
      <button :class="['tab-btn', { active: activeTab === 'fav' }]" @click="activeTab = 'fav'">Favorite Tasks</button>
    </div>
    <div v-if="activeTab === 'all'" class="tasks-list tab-content">
      <div v-if="taskStore.tasks.length === 0" class="empty-msg">No tasks found.</div>
      <div v-else class="tasks-count">Total Tasks: {{ taskStore.totalCount }}</div>
      <div v-for="task in taskStore.tasks" :key="task.id">
        <TaskDetails :task="task" />
      </div>
    </div>
    <div v-if="activeTab === 'fav'" class="fav-tasks-list tab-content">
      <div v-if="taskStore.favs.length === 0" class="empty-msg">No favorite tasks.</div>
      <div v-else class="tasks-count">Total Favorite Tasks: {{ taskStore.favCount }}</div>
      <div v-for="task in taskStore.favs" :key="task.id">
        <TaskDetails :task="task" />
      </div>
    </div>
  </main>
</template>

<script>

import './assets/main.css'
import { useTaskStore} from './stores/TaskStore'
import TaskDetails from './components/TaskDetails.vue';

import { ref } from 'vue'

export default {
  name: 'App',
  components: {
    TaskDetails
  },
  setup() {
    const taskStore = useTaskStore()
    const activeTab = ref('all')
    return { taskStore, activeTab }
  }
}
</script>
