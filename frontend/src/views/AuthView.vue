
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginUser, registerUser } from '../services/api'

const router = useRouter()

const isRegistering = ref(false)
const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

async function handleSubmit() {
  errorMessage.value = ''
  successMessage.value = ''

  if (isRegistering.value && password.value !== confirmPassword.value) {
    errorMessage.value = 'Your passwords do not match.'
    return
  }

  loading.value = true

  try {
    if (isRegistering.value) {
      await registerUser(
        fullName.value,
        email.value,
        password.value,
      )
    } else {
      await loginUser(email.value, password.value)
    }

    await router.push('/dashboard')
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}

function toggleMode() {
  isRegistering.value = !isRegistering.value
  errorMessage.value = ''
  successMessage.value = ''
}
</script>

<template>
  <main class="auth-page">
    <div class="ambient ambient-one"></div>
    <div class="ambient ambient-two"></div>

    <section class="auth-container">
      <div class="brand">
        <div class="brand-icon">S</div>

        <div>
          <h1>SocialScope</h1>
          <p>CREATOR INTELLIGENCE</p>
        </div>
      </div>

      <div class="auth-card">
        <div class="auth-heading">
          <span class="eyebrow">
            {{ isRegistering ? 'GET STARTED' : 'WELCOME BACK' }}
          </span>

          <h2>
            {{ isRegistering ? 'Create your account' : 'Welcome back.' }}
          </h2>

          <p>
            {{
              isRegistering
                ? 'Start managing your content and understanding your audience.'
                : 'Sign in to continue to your creator workspace.'
            }}
          </p>
        </div>

        <form @submit.prevent="handleSubmit">
          <div v-if="isRegistering" class="form-group">
            <label for="fullName">Full name</label>
            <input
              id="fullName"
              v-model="fullName"
              type="text"
              placeholder="Enter your full name"
              minlength="2"
              maxlength="150"
              required
            />
          </div>

          <div class="form-group">
            <label for="email">Email address</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              autocomplete="email"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Enter your password"
              :autocomplete="isRegistering ? 'new-password' : 'current-password'"
              :minlength="isRegistering ? 8 : undefined"
              maxlength="128"
              required
            />
          </div>

          <div v-if="isRegistering" class="form-group">
            <label for="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              autocomplete="new-password"
              minlength="8"
              maxlength="128"
              required
            />
          </div>

          <div v-if="errorMessage" class="message error-message">
            {{ errorMessage }}
          </div>

          <div v-if="successMessage" class="message success-message">
            {{ successMessage }}
          </div>

          <button
            type="submit"
            class="submit-button"
            :disabled="loading"
          >
            {{
              loading
                ? 'Please wait...'
                : isRegistering
                  ? 'Create account'
                  : 'Sign in'
            }}
          </button>
        </form>

        <div class="auth-switch">
          <span>
            {{
              isRegistering
                ? 'Already have an account?'
                : "Don't have an account?"
            }}
          </span>

          <button type="button" @click="toggleMode">
            {{ isRegistering ? 'Sign in' : 'Create an account' }}
          </button>
        </div>
      </div>

      <p class="auth-footer">
        Your content. Your audience. Your insights.
      </p>
    </section>
  </main>
</template>

<style scoped>
.auth-page {
  --text-primary: #edf2f8;
  --text-secondary: #929eae;

  position: relative;
  display: grid;
  min-height: 100vh;
  overflow: hidden;
  place-items: center;
  padding: 35px 20px;
  color: var(--text-primary);
  background:
    radial-gradient(ellipse at 75% 15%, rgba(57, 104, 143, 0.2), transparent 45%),
    radial-gradient(ellipse at 15% 85%, rgba(88, 113, 142, 0.14), transparent 40%),
    #10151d;
  isolation: isolate;
}

.ambient {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
  filter: blur(90px);
}

.ambient-one {
  width: 350px;
  height: 350px;
  top: -130px;
  right: 10%;
  background: rgba(87, 156, 205, 0.17);
}

.ambient-two {
  width: 350px;
  height: 350px;
  bottom: -150px;
  left: 5%;
  background: rgba(107, 132, 167, 0.15);
}

.auth-container {
  width: 100%;
  max-width: 440px;
  animation: fade-up 0.7s ease both;
}

.brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 32px;
}

.brand-icon {
  display: grid;
  width: 45px;
  height: 45px;
  place-items: center;
  border-radius: 14px;
  color: #12283b;
  font-size: 24px;
  font-weight: 800;
  background: linear-gradient(145deg, #d3eaff, #7faed2);
  box-shadow: 0 5px 25px rgba(91, 153, 198, 0.25);
}

.brand h1 {
  margin: 0;
  font-size: 20px;
  letter-spacing: -0.7px;
}

.brand p {
  margin: 4px 0 0;
  color: var(--text-secondary);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.7px;
}

.auth-card {
  padding: 38px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.055);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.2);
}

.eyebrow {
  color: #9bc9ef;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.8px;
}

.auth-heading h2 {
  margin: 13px 0 9px;
  font-size: 27px;
  letter-spacing: -1px;
}

.auth-heading p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

form {
  display: flex;
  flex-direction: column;
  gap: 19px;
  margin-top: 30px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.form-group label {
  font-size: 12px;
  font-weight: 600;
}

.form-group input {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 10px;
  outline: none;
  color: #edf2f8;
  background: rgba(255, 255, 255, 0.045);
  font: inherit;
  font-size: 12px;
  transition: 0.2s ease;
}

.form-group input::placeholder {
  color: #758397;
}

.form-group input:focus {
  border-color: #82b9e2;
  box-shadow: 0 0 0 3px rgba(130, 185, 226, 0.12);
}

.submit-button {
  width: 100%;
  padding: 14px;
  margin-top: 5px;
  border: 0;
  border-radius: 10px;
  color: #18334a;
  background: linear-gradient(135deg, #c5e3fa, #83b6dc);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s ease;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(107, 171, 216, 0.2);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.message {
  padding: 11px 13px;
  border-radius: 9px;
  font-size: 12px;
  line-height: 1.5;
}

.error-message {
  color: #ffc1c9;
  background: rgba(220, 75, 100, 0.12);
  border: 1px solid rgba(220, 75, 100, 0.2);
}

.success-message {
  color: #a5e7c4;
  background: rgba(70, 180, 120, 0.12);
}

.auth-switch {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 5px;
  margin-top: 25px;
  color: var(--text-secondary);
  font-size: 12px;
}

.auth-switch button {
  padding: 0;
  border: 0;
  color: #9bc9ef;
  background: transparent;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.auth-footer {
  margin-top: 25px;
  color: #758397;
  font-size: 11px;
  text-align: center;
  letter-spacing: 0.4px;
}

@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(15px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 500px) {
  .auth-card {
    padding: 27px 22px;
  }

  .auth-heading h2 {
    font-size: 24px;
  }
}
</style>
