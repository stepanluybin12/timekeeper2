<template>
  <!-- Если не авторизован — показываем форму входа -->
  <div v-if="!isAuthenticated" class="login-page">
    <div class="card login-card">
      <h2>Вход в TimeKeeper</h2>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Email (любой)</label>
          <input type="email" v-model="loginEmail" class="form-control" required />
        </div>
        <div class="form-group">
          <label>Пароль (любой)</label>
          <input type="password" v-model="loginPassword" class="form-control" required />
        </div>
        <button type="submit" class="btn btn--primary" style="width: 100%">Войти</button>
      </form>
    </div>
  </div>

  <!-- Если авторизован — показываем основной интерфейс -->
  <div v-else>
    <TheHeader 
      :activePage="currentPage" 
      @change-page="currentPage = $event"
      @logout="handleLogout"
    />
    <main class="main-content">
      <div class="container">
        <Dashboard v-if="currentPage === 'dashboard'" />
        <Attendance v-else-if="currentPage === 'attendance'" />
        <WorkingTime v-else-if="currentPage === 'working-time'" />
        <Support v-else-if="currentPage === 'support'" />
      </div>
    </main>
    <footer class="app-footer">
      <div class="container">© 2024 TimeKeeper. Личный кабинет</div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TheHeader from './components/TheHeader.vue'
import Dashboard from './views/Dashboard.vue'
import Attendance from './views/Attendance.vue'
import WorkingTime from './views/WorkingTime.vue'
import Support from './views/Support.vue'

// Авторизация
const isAuthenticated = ref(localStorage.getItem('auth_token') ? true : false)
const loginEmail = ref('')
const loginPassword = ref('')

// Текущая страница
const currentPage = ref('dashboard')

// Вход
const handleLogin = () => {
  localStorage.setItem('auth_token', 'fake-token')
  isAuthenticated.value = true
}

// Выход
const handleLogout = () => {
  localStorage.removeItem('auth_token')
  isAuthenticated.value = false
  currentPage.value = 'dashboard'
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f4f6f9;
}
.login-card {
  width: 100%;
  max-width: 400px;
  padding: 2rem;
}
.form-group {
  margin-bottom: 1rem;
}
.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}
.form-control {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #ced4da;
  border-radius: 0.5rem;
  font-family: inherit;
}
.btn--primary {
  background-color: #0d6efd;
  color: white;
  border: none;
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
}
.main-content {
  padding: 2rem 0;
  min-height: calc(100vh - 70px - 80px);
}
.app-footer {
  background-color: #212529;
  color: rgba(255,255,255,0.6);
  padding: 1.5rem 0;
  text-align: center;
  font-size: 0.85rem;
}
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

@media (max-width: 768px) {
  .main-content {
    padding: 1rem 0;
    min-height: calc(100vh - 60px - 60px);
  }
  .login-card {
    padding: 1.5rem;
    margin: 0 16px;
  }
  .login-card h2 {
    font-size: 1.4rem;
  }
  .app-footer {
    padding: 1rem 0;
    font-size: 0.75rem;
  }
}
</style>