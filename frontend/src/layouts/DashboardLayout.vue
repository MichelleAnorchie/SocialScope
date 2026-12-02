

<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
} from 'vue'

import { useRouter } from 'vue-router'

import {
  LayoutDashboard,
  Images,
  ChartNoAxesCombined,
  Sparkles,
  WandSparkles,
  Link2,
  FileText,
  Settings,
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  Menu,
  X,
  LogOut,
} from 'lucide-vue-next'

import {
  getCurrentUser,
  logoutUser,
  type User,
} from '../services/api'

const router = useRouter()

const isDark = ref(true)
const mobileMenuOpen = ref(false)

const currentUser = ref<User | null>(null)

const themeLabel = computed(() =>
  isDark.value ? 'Switch to light mode' : 'Switch to dark mode'
)

const userInitials = computed(() => {
  if (!currentUser.value) return 'U'

  return currentUser.value.full_name
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
})

async function loadUser() {
  try {
    currentUser.value = await getCurrentUser()
  } catch {
    logoutUser()
    await router.push('/login')
  }
}

async function handleLogout() {
  logoutUser()
  await router.push('/login')
}

onMounted(() => {
  loadUser()
})

const navigation = [
  {
    label: 'WORKSPACE',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Content Library', path: '/content', icon: Images },
      { name: 'Analytics', path: '/analytics', icon: ChartNoAxesCombined },
    ],
  },
  {
    label: 'AI TOOLS',
    items: [
      { name: 'AI Insights', path: '/ai-insights', icon: Sparkles },
      { name: 'Content Studio', path: '/content-studio', icon: WandSparkles },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { name: 'Connected Accounts', path: '/accounts', icon: Link2 },
      { name: 'Reports', path: '/reports', icon: FileText },
      { name: 'Settings', path: '/settings', icon: Settings },
    ],
  },
]
</script>


<template>
  <div
    class="app-shell"
    :class="{ 'dark-theme': isDark, 'light-theme': !isDark }"
  >
    <div class="ambient ambient-one"></div>
    <div class="ambient ambient-two"></div>

    <aside class="sidebar" :class="{ 'sidebar-open': mobileMenuOpen }">
      <div class="brand">
        <div class="brand-icon">
          <span>S</span>
        </div>

        <div class="brand-text">
          <h1>SocialScope</h1>
          <p>CREATOR INTELLIGENCE</p>
        </div>

        <button
          class="mobile-close"
          aria-label="Close navigation"
          @click="mobileMenuOpen = false"
        >
          <X :size="20" />
        </button>
      </div>

      <div class="workspace-card glass-card">
        <div class="workspace-avatar">M</div>

        <div class="workspace-info">
          <span>Workspace</span>
          <strong>My Workspace</strong>
        </div>

        <span class="workspace-status"></span>
      </div>

      <nav class="sidebar-navigation">
        <div
          v-for="group in navigation"
          :key="group.label"
          class="nav-group"
        >
          <p class="nav-heading">{{ group.label }}</p>

          <RouterLink
            v-for="item in group.items"
            :key="item.path"
            :to="item.path"
            class="nav-link"
            active-class="nav-link-active"
            @click="mobileMenuOpen = false"
          >
            <component :is="item.icon" :size="19" />
            <span>{{ item.name }}</span>
          </RouterLink>
        </div>
      </nav>

      <div class="sidebar-bottom">
        <div class="upgrade-card">
          <div class="upgrade-icon">
            <Sparkles :size="18" />
          </div>

          <strong>More insights await</strong>
          <p>Unlock the full potential of your content.</p>

          <button class="upgrade-button">
            Explore features
            <Plus :size="15" />
          </button>
        </div>

        
<div class="profile-card">
  <div class="profile-avatar">
    {{ userInitials }}
  </div>

  <div class="profile-info">
    <strong>{{ currentUser?.full_name || 'Loading profile...' }}</strong>
    <span>{{ currentUser?.email || 'Creator account' }}</span>
  </div>

  <button
    class="logout-button"
    type="button"
    title="Sign out"
    aria-label="Sign out"
    @click="handleLogout"
  >
    <LogOut :size="18" />
  </button>
</div>

      </div>
    </aside>

    <div
      v-if="mobileMenuOpen"
      class="mobile-overlay"
      @click="mobileMenuOpen = false"
    ></div>

    <main class="main-area">
      <header class="topbar glass-card">
        <div class="topbar-left">
          <button
            class="mobile-menu-button"
            aria-label="Open navigation"
            @click="mobileMenuOpen = true"
          >
            <Menu :size="21" />
          </button>

          <div class="breadcrumb">
            <span>SocialScope</span>
            <span class="breadcrumb-divider">/</span>
            <strong>{{ $route.name }}</strong>
          </div>
        </div>

        <div class="topbar-actions">
          <label class="search-box">
            <Search :size="17" />
            <input
              type="text"
              placeholder="Search anything..."
            />
            <kbd>⌘ K</kbd>
          </label>

          <button
            class="icon-button theme-button"
            :aria-label="themeLabel"
            :title="themeLabel"
            @click="isDark = !isDark"
          >
            <Sun v-if="isDark" :size="19" />
            <Moon v-else :size="19" />
          </button>

          <button
            class="icon-button notification-button"
            aria-label="Notifications"
          >
            <Bell :size="19" />
            <span class="notification-dot"></span>
          </button>

          <div class="topbar-avatar">
            {{ userInitials }}
          </div>
        </div>
      </header>

      <section class="page-content">
        <RouterView v-slot="{ Component }">
            <Transition name="page" mode="out-in">
                 <component :is="Component" />
             </Transition>
        </RouterView>
      </section>
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  --sidebar-width: 258px;
  --background: #10151d;
  --surface: rgba(255, 255, 255, 0.055);
  --surface-hover: rgba(255, 255, 255, 0.09);
  --border: rgba(255, 255, 255, 0.09);
  --text-primary: #edf2f8;
  --text-secondary: #929eae;
  --accent: #9bc9ef;
  --accent-soft: rgba(130, 190, 235, 0.14);

  position: relative;
  display: flex;
  min-height: 100vh;
  overflow: hidden;
  color: var(--text-primary);
  background:
    radial-gradient(ellipse at 75% 15%, rgba(57, 104, 143, 0.16), transparent 45%),
    radial-gradient(ellipse at 15% 85%, rgba(88, 113, 142, 0.10), transparent 40%),
    var(--background);
  isolation: isolate;
  transition: background 0.3s ease, color 0.3s ease;
}

.app-shell.light-theme {
  --background: #e9f0f5;
  --surface: rgba(255, 255, 255, 0.72);
  --surface-hover: rgba(255, 255, 255, 0.95);
  --border: rgba(75, 104, 130, 0.18);
  --text-primary: #263449;
  --text-secondary: #52647a;
  --text-muted: #718198;
  --accent: #397fae;
  --accent-soft: rgba(70, 139, 185, 0.13);

  background:
    radial-gradient(ellipse at 80% 15%, rgba(143, 195, 224, 0.45), transparent 45%),
    radial-gradient(ellipse at 10% 85%, rgba(175, 198, 213, 0.35), transparent 45%),
    var(--background);
}

.ambient {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
  filter: blur(80px);
}

.ambient-one {
  width: 400px;
  height: 400px;
  top: -180px;
  right: 15%;
  background: rgba(87, 156, 205, 0.13);
}

.ambient-two {
  width: 350px;
  height: 350px;
  bottom: -200px;
  left: 30%;
  background: rgba(107, 132, 167, 0.12);
}

.glass-card {
  background: var(--surface);
  border: 1px solid var(--border);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
}

.sidebar {
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: var(--sidebar-width);
  min-height: 100vh;
  padding: 27px 17px 18px;
  background: var(--surface);
  border-right: 1px solid var(--border);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 7px;
  margin-bottom: 34px;
}

.brand-icon {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: 13px;
  color: #12283b;
  font-size: 22px;
  font-weight: 800;
  background: linear-gradient(145deg, #d3eaff, #7faed2);
  box-shadow: 0 5px 20px rgba(91, 153, 198, 0.22);
}

.brand-text h1 {
  margin: 0;
  font-size: 17px;
  letter-spacing: -0.6px;
}

.brand-text p {
  margin: 4px 0 0;
  color: var(--text-secondary);
  font-size: 8px;
  letter-spacing: 1.6px;
  font-weight: 700;
}

.workspace-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  margin-bottom: 32px;
  border-radius: 13px;
}

.workspace-avatar,
.profile-avatar,
.topbar-avatar {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  border-radius: 11px;
  font-weight: 700;
  color: #d9edff;
  background: linear-gradient(145deg, #597f9f, #304b65);
}

.workspace-avatar {
  width: 35px;
  height: 35px;
}

.workspace-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
}

.workspace-info span,
.profile-info span {
  color: var(--text-secondary);
  font-size: 10px;
}

.workspace-info strong,
.profile-info strong {
  font-size: 12px;
}

.workspace-status {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #80d6a9;
}

.sidebar-navigation {
  flex: 1;
}

.nav-group {
  margin-bottom: 29px;
}

.nav-heading {
  padding: 0 10px;
  margin: 0 0 12px;
  color: var(--text-secondary);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  margin-bottom: 4px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: 0.2s ease;
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--surface-hover);
}

.nav-link-active {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: var(--border);
}

.sidebar-bottom {
  margin-top: 20px;
}

.upgrade-card {
  padding: 16px;
  margin-bottom: 20px;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--accent-soft);
}

.upgrade-icon {
  margin-bottom: 12px;
  color: var(--accent);
}

.upgrade-card strong {
  font-size: 12px;
}

.upgrade-card p {
  margin: 7px 0 13px;
  color: var(--text-secondary);
  font-size: 10px;
  line-height: 1.6;
}

.upgrade-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 9px 11px;
  border: 0;
  border-radius: 8px;
  color: #18334a;
  background: #b5d8f2;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
}

.profile-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 5px 0;
  border-top: 1px solid var(--border);
}

.profile-avatar,
.topbar-avatar {
  width: 34px;
  height: 34px;
}

.profile-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
}

.profile-settings {
  color: var(--text-secondary);
}

.main-area {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: 20px 25px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 66px;
  padding: 0 20px;
  border-radius: 15px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}

.breadcrumb > span:first-child,
.breadcrumb-divider {
  color: var(--text-secondary);
}

.breadcrumb strong {
  font-weight: 600;
  text-transform: capitalize;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 230px;
  padding: 9px 11px;
  border: 1px solid var(--border);
  border-radius: 9px;
  color: var(--text-secondary);
  background: var(--surface);
}

.search-box input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  color: var(--text-primary);
  background: transparent;
  font: inherit;
  font-size: 10px;
}

.search-box input::placeholder {
  color: var(--text-secondary);
}

.search-box kbd {
  white-space: nowrap;
  font-size: 9px;
}

.icon-button {
  position: relative;
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text-secondary);
  background: var(--surface);
  cursor: pointer;
}

.icon-button:hover {
  color: var(--text-primary);
  background: var(--surface-hover);
}

.notification-dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 6px;
  height: 6px;
  border: 1px solid var(--background);
  border-radius: 50%;
  background: #8cbce2;
}

.page-content {
  flex: 1;
  padding: 28px 3px;
}

.mobile-menu-button,
.mobile-close,
.mobile-overlay {
  display: none;
}

@media (max-width: 900px) {
  .sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    width: 270px;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar-open {
    transform: translateX(0);
  }

  .mobile-overlay {
    position: fixed;
    inset: 0;
    z-index: 4;
    display: block;
    background: rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(4px);
  }

  .mobile-menu-button,
  .mobile-close {
    display: grid;
    place-items: center;
    border: 0;
    color: var(--text-primary);
    background: transparent;
    cursor: pointer;
  }

  .mobile-close {
    margin-left: auto;
  }

  .main-area {
    padding: 15px;
  }
}

@media (max-width: 600px) {
  .main-area {
    padding: 10px;
  }

  .topbar {
    padding: 0 12px;
  }

  .topbar-actions {
    gap: 8px;
  }

  .search-box {
    width: 38px;
    padding: 9px;
  }

  .search-box input,
  .search-box kbd {
    display: none;
  }

  .breadcrumb {
    gap: 6px;
    font-size: 10px;
  }

  .page-content {
    padding-top: 20px;
  }
}
</style>
