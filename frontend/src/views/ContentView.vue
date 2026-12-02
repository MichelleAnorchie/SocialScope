
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

import {
  Search,
  Plus,
  Instagram,
  Play,
  Heart,
  MessageCircle,
  Eye,
  CalendarDays,
  MoreHorizontal,
  SlidersHorizontal,
  Image,
  Video,
  Clock,
  CheckCircle2,
  FileText,
  ArrowUpRight,
  X,
} from 'lucide-vue-next'

import {
  getContentPosts,
  getContentPost,
  createContentPost,
  updateContentPost,
  deleteContentPost,
  type ContentPost,
  type ContentStatus,
  type ContentPostCreate,
  type ContentPostUpdate,
} from '../services/api'

type Platform = string

interface Post {
  id: number
  title: string
  description: string
  platform: Platform
  status: ContentStatus
  type: string
  views: string
  likes: string
  comments: string
  date: string
  color: string
  icon: string
}

const searchQuery = ref('')
const selectedStatus = ref('All')
const selectedPlatform = ref('All')
const showCreateModal = ref(false)

// Edit and delete content
const showEditModal = ref(false)
const editingPostId = ref<number | null>(null)
const activePostMenu = ref<number | null>(null)
const isDeleting = ref(false)

// Create content form
const newPost = ref({
  title: '',
  description: '',
  platform: 'Instagram',
  content_type: 'Image',
  status: 'Draft' as ContentStatus,
  scheduled_at: '',
})

const isSaving = ref(false)
const createError = ref('')

const resetCreateForm = () => {
  newPost.value = {
    title: '',
    description: '',
    platform: 'Instagram',
    content_type: 'Image',
    status: 'Draft',
    scheduled_at: '',
  }

  createError.value = ''
}

const saveNewPost = async () => {
  createError.value = ''

  if (!newPost.value.title.trim()) {
    createError.value = 'Please enter a post title.'
    return
  }

  if (
    newPost.value.status === 'Scheduled' &&
    !newPost.value.scheduled_at
  ) {
    createError.value = 'Please choose a scheduling date and time.'
    return
  }

  isSaving.value = true

  try {
    const postData: ContentPostCreate = {
      title: newPost.value.title.trim(),
      description: newPost.value.description.trim() || null,
      platform: newPost.value.platform,
      content_type: newPost.value.content_type,
      status: newPost.value.status,
      scheduled_at:
        newPost.value.status === 'Scheduled'
          ? new Date(newPost.value.scheduled_at).toISOString()
          : null,
      published_at:
        newPost.value.status === 'Published'
          ? new Date().toISOString()
          : null,
    }

    await createContentPost(postData)

    await loadContentPosts()

    showCreateModal.value = false
    resetCreateForm()
  } catch (error) {
    createError.value =
      error instanceof Error
        ? error.message
        : 'Unable to save your content. Please try again.'
  } finally {
    isSaving.value = false
  }
}


const openEditModal = async (postId: number) => {
  activePostMenu.value = null
  createError.value = ''

  try {
    const post = await getContentPost(postId)

    editingPostId.value = post.id

    newPost.value = {
      title: post.title,
      description: post.description || '',
      platform: post.platform,
      content_type: post.content_type,
      status: post.status,
      scheduled_at: post.scheduled_at
        ? new Date(post.scheduled_at).toISOString().slice(0, 16)
        : '',
    }

    showEditModal.value = true
  } catch (error) {
    createError.value =
      error instanceof Error
        ? error.message
        : 'Unable to load this post for editing.'
  }
}

const saveEditedPost = async () => {
  if (!editingPostId.value) return

  createError.value = ''

  if (!newPost.value.title.trim()) {
    createError.value = 'Please enter a post title.'
    return
  }

  if (
    newPost.value.status === 'Scheduled' &&
    !newPost.value.scheduled_at
  ) {
    createError.value = 'Please choose a scheduling date and time.'
    return
  }

  isSaving.value = true

  try {
    const postData: ContentPostUpdate = {
      title: newPost.value.title.trim(),
      description: newPost.value.description.trim() || null,
      platform: newPost.value.platform,
      content_type: newPost.value.content_type,
      status: newPost.value.status,
      scheduled_at:
        newPost.value.status === 'Scheduled'
          ? new Date(newPost.value.scheduled_at).toISOString()
          : null,
      published_at:
        newPost.value.status === 'Published'
          ? new Date().toISOString()
          : null,
    }

    await updateContentPost(editingPostId.value, postData)

    await loadContentPosts()

    showEditModal.value = false
    editingPostId.value = null
    resetCreateForm()
  } catch (error) {
    createError.value =
      error instanceof Error
        ? error.message
        : 'Unable to update your content.'
  } finally {
    isSaving.value = false
  }
}

const closeEditModal = () => {
  showEditModal.value = false
  editingPostId.value = null
  createError.value = ''
  resetCreateForm()
}


const changePostStatus = async (
  postId: number,
  status: ContentStatus,
) => {
  activePostMenu.value = null
  createError.value = ''
  errorMessage.value = ''

  try {
    const post = await getContentPost(postId)

    // Scheduling needs a date and time, so use the existing edit form.
    if (status === 'Scheduled') {
      editingPostId.value = post.id
      newPost.value = {
        title: post.title,
        description: post.description || '',
        platform: post.platform,
        content_type: post.content_type,
        status: 'Scheduled',
        scheduled_at: post.scheduled_at
          ? new Date(post.scheduled_at).toISOString().slice(0, 16)
          : '',
      }
      showEditModal.value = true
      return
    }

    const postData: ContentPostUpdate = {
      title: post.title,
      description: post.description || null,
      platform: post.platform,
      content_type: post.content_type,
      status,
      scheduled_at: null,
      published_at: status === 'Published' ? new Date().toISOString() : null,
    }

    await updateContentPost(postId, postData)
    await loadContentPosts()
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Unable to change this post status.'
  }
}

const confirmDeletePost = async (postId: number) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this post? This action cannot be undone.',
  )

  if (!confirmed) return

  isDeleting.value = true
  activePostMenu.value = null

  try {
    await deleteContentPost(postId)
    await loadContentPosts()
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Unable to delete this post.'
  } finally {
    isDeleting.value = false
  }
}


const posts = ref<Post[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

const statusTabs = ['All', 'Published', 'Scheduled', 'Draft']

const platformFilters = computed(() => [
  'All',
  ...new Set(posts.value.map((post) => post.platform)),
])

const previewColors = [
  'peach',
  'lavender',
  'blue',
  'mint',
  'pink',
  'orange',
]

const formatPostDate = (post: ContentPost): string => {
  const dateValue =
    post.published_at ||
    post.scheduled_at ||
    post.created_at

  if (!dateValue) return 'Not scheduled'

  const date = new Date(dateValue)

  if (Number.isNaN(date.getTime())) return 'Not scheduled'

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const mapContentPost = (post: ContentPost, index: number): Post => ({
  id: post.id,
  title: post.title,
  description: post.description || 'No description provided.',
  platform: post.platform,
  status: post.status,
  type: post.content_type,
  views: '—',
  likes: '—',
  comments: '—',
  date: formatPostDate(post),
  color: previewColors[index % previewColors.length],
  icon: post.content_type.toLowerCase(),
})

const loadContentPosts = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const result = await getContentPosts()

    posts.value = result.map((post, index) =>
      mapContentPost(post, index),
    )
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Unable to load your content.'

    console.error('Content loading error:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadContentPosts()
})

const filteredPosts = computed(() => {
  return posts.value.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesStatus =
      selectedStatus.value === 'All' ||
      post.status === selectedStatus.value

    const matchesPlatform =
      selectedPlatform.value === 'All' ||
      post.platform === selectedPlatform.value

    return matchesSearch && matchesStatus && matchesPlatform
  })
})

const publishedCount = computed(
  () => posts.value.filter((post) => post.status === 'Published').length,
)

const scheduledCount = computed(
  () => posts.value.filter((post) => post.status === 'Scheduled').length,
)

const draftCount = computed(
  () => posts.value.filter((post) => post.status === 'Draft').length,
)

const statusCount = (status: string) => {
  if (status === 'All') return posts.value.length

  return posts.value.filter((post) => post.status === status).length
}

const getStatusClass = (status: ContentStatus) => {
  return status.toLowerCase()
}

const getPostIcon = (post: Post) => {
  if (
    post.type.toLowerCase() === 'reel' ||
    post.type.toLowerCase() === 'video'
  ) {
    return Video
  }

  return Image
}

const removeFilters = () => {
  searchQuery.value = ''
  selectedStatus.value = 'All'
  selectedPlatform.value = 'All'
}
</script>


<template>
  <div class="content-page">
    <!-- Page heading -->
    <section class="content-heading">
      <div>
        <div class="page-eyebrow">
          <span class="eyebrow-dot"></span>
          YOUR CREATIVE LIBRARY
        </div>

        <h1>Content Library</h1>
        <p>Everything you've created, organised in one place.</p>
      </div>

      <button class="create-content-button" @click="showCreateModal = true">
        <Plus :size="17" />
        Create content
      </button>
    </section>

    <!-- Content summary -->
    <section class="content-summary">
      <article class="summary-card glass-panel">
        <div class="summary-icon purple">
          <FileText :size="19" />
        </div>
        <div>
          <span>Total content</span>
          <strong>{{ posts.length }}</strong>
        </div>
      </article>

      <article class="summary-card glass-panel">
        <div class="summary-icon green">
          <CheckCircle2 :size="19" />
        </div>
        <div>
          <span>Published</span>
          <strong>{{ publishedCount }}</strong>
        </div>
      </article>

      <article class="summary-card glass-panel">
        <div class="summary-icon blue">
          <CalendarDays :size="19" />
        </div>
        <div>
          <span>Scheduled</span>
          <strong>{{ scheduledCount }}</strong>
        </div>
      </article>

      <article class="summary-card glass-panel">
        <div class="summary-icon orange">
          <FileText :size="19" />
        </div>
        <div>
          <span>Drafts</span>
          <strong>{{ draftCount }}</strong>
        </div>
      </article>
    </section>

    <!-- Filters -->
    <section class="library-section glass-panel">
      <div class="library-toolbar">
        <div class="toolbar-heading">
          <div>
            <h2>All content</h2>
            <p>Browse and manage your social media posts.</p>
          </div>
        </div>

        <div class="search-box">
          <Search :size="17" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search your content..."
          />
          <button
            v-if="searchQuery"
            class="clear-search"
            @click="searchQuery = ''"
            aria-label="Clear search"
          >
            <X :size="15" />
          </button>
        </div>
      </div>

      <div class="filter-toolbar">
        <div class="status-tabs">
          <button
            v-for="tab in statusTabs"
            :key="tab"
            class="status-tab"
            :class="{ active: selectedStatus === tab }"
            @click="selectedStatus = tab"
          >
            {{ tab }}
            <span class="tab-count">{{ statusCount(tab) }}</span>
          </button>
        </div>

        <div class="platform-filter">
          <SlidersHorizontal :size="15" />
          <select v-model="selectedPlatform" aria-label="Filter by platform">
            <option
              v-for="platform in platformFilters"
              :key="platform"
              :value="platform"
            >
              {{ platform === 'All' ? 'All platforms' : platform }}
            </option>
          </select>
        </div>
      </div>

<!-- Loading state -->
      <div v-if="isLoading" class="empty-state">
        <div class="empty-icon">
          <Clock :size="25" />
        </div>
        <h3>Loading your content...</h3>
        <p>Please wait while we retrieve your posts.</p>
      </div>

      <!-- Error state -->
      <div v-else-if="errorMessage" class="empty-state">
        <div class="empty-icon">
          <X :size="25" />
        </div>
        <h3>Couldn't load your content</h3>
        <p>{{ errorMessage }}</p>

        <button class="reset-filters-button" @click="loadContentPosts">
          Try again
        </button>
      </div>

      <!-- Content cards -->
      <TransitionGroup
        v-else-if="filteredPosts.length > 0"
        name="content-list"
        tag="div"
        class="content-grid"
      >
        <article
          v-for="post in filteredPosts"
          :key="post.id"
          class="content-card"
        >
          <div class="post-preview" :class="post.color">
            <div class="preview-decoration">
              <component :is="getPostIcon(post)" :size="48" />
            </div>

            <div class="preview-platform" :class="post.platform.toLowerCase()">
              <Instagram v-if="post.platform === 'Instagram'" :size="14" />
              <Play v-else :size="14" />
              {{ post.platform }}
            </div>

            <div class="preview-type">
              {{ post.type }}
            </div>

            <div class="preview-status" :class="getStatusClass(post.status)">
              {{ post.status }}
            </div>

            <div class="post-menu-wrapper">
  <button
    class="post-menu-button"
    @click.stop="activePostMenu = activePostMenu === post.id ? null : post.id"
    aria-label="Post options"
  >
    <MoreHorizontal :size="18" />
  </button>

  <div
    v-if="activePostMenu === post.id"
    class="post-dropdown"
  >
    <button
      class="post-dropdown-item"
      @click.stop="openEditModal(post.id)"
    >
      <FileText :size="15" />
      Edit post
    </button>

    <div class="dropdown-divider"></div>

    <button
      v-if="post.status !== 'Published'"
      class="post-dropdown-item"
      @click.stop="changePostStatus(post.id, 'Published')"
    >
      <CheckCircle2 :size="15" />
      Mark as published
    </button>

    <button
      v-if="post.status !== 'Scheduled'"
      class="post-dropdown-item"
      @click.stop="changePostStatus(post.id, 'Scheduled')"
    >
      <CalendarDays :size="15" />
      Schedule post
    </button>

    <button
      v-if="post.status !== 'Draft'"
      class="post-dropdown-item"
      @click.stop="changePostStatus(post.id, 'Draft')"
    >
      <FileText :size="15" />
      Move to draft
    </button>

    <div class="dropdown-divider"></div>

    <button
      class="post-dropdown-item delete-option"
      @click.stop="confirmDeletePost(post.id)"
      :disabled="isDeleting"
    >
      <X :size="15" />
      Delete post
    </button>
  </div>
</div>
          </div>

          <div class="post-card-content">
            <div class="post-title-row">
              <h3>{{ post.title }}</h3>
            </div>

            <p class="post-description">{{ post.description }}</p>

            <div class="post-date">
              <CalendarDays :size="14" />
              {{ post.date }}
            </div>

            <div class="post-engagement">
              <span>
                <Eye :size="14" />
                {{ post.views }}
              </span>
              <span>
                <Heart :size="14" />
                {{ post.likes }}
              </span>
              <span>
                <MessageCircle :size="14" />
                {{ post.comments }}
              </span>
            </div>
          </div>
        </article>
      </TransitionGroup>

      <!-- Empty state -->
      <div v-else class="empty-state">
        <div class="empty-icon">
          <Search :size="25" />
        </div>
        <h3>No content found</h3>
        <p>Try changing your search or filters.</p>
        <button class="reset-filters-button" @click="removeFilters">
          Clear filters
        </button>
      </div>

      <div class="library-footer">
        Showing {{ filteredPosts.length }} of {{ posts.length }} posts
      </div>
    </section>

    
<!-- Create content modal -->
<Transition name="modal">
  <div
    v-if="showCreateModal"
    class="modal-overlay"
    @click.self="showCreateModal = false"
  >
    <div class="create-modal glass-panel">
      <div class="modal-heading">
        <div>
          <span class="page-eyebrow">NEW CREATION</span>
          <h2>Create content</h2>
        </div>

        <button
          type="button"
          class="modal-close"
          @click="showCreateModal = false"
          aria-label="Close modal"
        >
          <X :size="20" />
        </button>
      </div>

      <form class="create-form" @submit.prevent="saveNewPost">
        <div class="form-group">
          <label for="post-title">Post title</label>
          <input
            id="post-title"
            v-model="newPost.title"
            type="text"
            placeholder="Give your post a title"
            required
          />
        </div>

        <div class="form-group">
          <label for="post-description">Description</label>
          <textarea
            id="post-description"
            v-model="newPost.description"
            placeholder="Write something about your content..."
            rows="4"
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="post-platform">Platform</label>
            <select id="post-platform" v-model="newPost.platform">
              <option value="Instagram">Instagram</option>
              <option value="TikTok">TikTok</option>
            </select>
          </div>

          <div class="form-group">
            <label for="post-type">Content type</label>
            <select id="post-type" v-model="newPost.content_type">
              <option value="Image">Image</option>
              <option value="Carousel">Carousel</option>
              <option value="Reel">Reel</option>
              <option value="Video">Video</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="post-status">Status</label>
          <select id="post-status" v-model="newPost.status">
            <option value="Draft">Draft</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <div
          v-if="newPost.status === 'Scheduled'"
          class="form-group"
        >
          <label for="scheduled-date">Schedule date and time</label>
          <input
            id="scheduled-date"
            v-model="newPost.scheduled_at"
            type="datetime-local"
            :min="new Date().toISOString().slice(0, 16)"
            required
          />
        </div>

        <p v-if="createError" class="form-error">
          {{ createError }}
        </p>

        <div class="modal-actions">
          <button
            type="button"
            class="cancel-button"
            @click="showCreateModal = false"
          >
            Cancel
          </button>

          <button
            type="submit"
            class="create-content-button"
            :disabled="isSaving"
          >
            {{ isSaving ? 'Saving...' : 'Save content' }}
            <Plus v-if="!isSaving" :size="16" />
          </button>
        </div>
      </form>
    </div>
  </div>
</Transition>


<!-- Edit content modal -->
<Transition name="modal">
  <div
    v-if="showEditModal"
    class="modal-overlay"
    @click.self="closeEditModal"
  >
    <div class="create-modal glass-panel">
      <div class="modal-heading">
        <div>
          <span class="page-eyebrow">UPDATE YOUR CREATION</span>
          <h2>Edit content</h2>
        </div>

        <button
          type="button"
          class="modal-close"
          @click="closeEditModal"
          aria-label="Close modal"
        >
          <X :size="20" />
        </button>
      </div>

      <form class="create-form" @submit.prevent="saveEditedPost">
        <div class="form-group">
          <label for="edit-post-title">Post title</label>
          <input
            id="edit-post-title"
            v-model="newPost.title"
            type="text"
            placeholder="Give your post a title"
            required
          />
        </div>

        <div class="form-group">
          <label for="edit-post-description">Description</label>
          <textarea
            id="edit-post-description"
            v-model="newPost.description"
            placeholder="Write something about your content..."
            rows="4"
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="edit-post-platform">Platform</label>
            <select
              id="edit-post-platform"
              v-model="newPost.platform"
            >
              <option value="Instagram">Instagram</option>
              <option value="TikTok">TikTok</option>
            </select>
          </div>

          <div class="form-group">
            <label for="edit-post-type">Content type</label>
            <select
              id="edit-post-type"
              v-model="newPost.content_type"
            >
              <option value="Image">Image</option>
              <option value="Carousel">Carousel</option>
              <option value="Reel">Reel</option>
              <option value="Video">Video</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="edit-post-status">Status</label>
          <select
            id="edit-post-status"
            v-model="newPost.status"
          >
            <option value="Draft">Draft</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <div
          v-if="newPost.status === 'Scheduled'"
          class="form-group"
        >
          <label for="edit-scheduled-date">Schedule date and time</label>
          <input
            id="edit-scheduled-date"
            v-model="newPost.scheduled_at"
            type="datetime-local"
            :min="new Date().toISOString().slice(0, 16)"
            required
          />
        </div>

        <p v-if="createError" class="form-error">
          {{ createError }}
        </p>

        <div class="modal-actions">
          <button
            type="button"
            class="cancel-button"
            @click="closeEditModal"
          >
            Cancel
          </button>

          <button
            type="submit"
            class="create-content-button"
            :disabled="isSaving"
          >
            {{ isSaving ? 'Saving changes...' : 'Save changes' }}
            <FileText v-if="!isSaving" :size="16" />
          </button>
        </div>
      </form>
    </div>
  </div>
</Transition>


  </div>
</template>

<style scoped>
.content-page {
  max-width: 1600px;
  margin: 0 auto;
  padding: 34px 38px;
  display: flex;
  flex-direction: column;
  gap: 25px;
  color: #e8eaf2;
}

.content-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.page-eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.6px;
  color: #989db1;
  margin-bottom: 11px;
}

.eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #a78bfa;
  box-shadow: 0 0 12px #a78bfa88;
}

.content-heading h1 {
  color: #f1f0fa;
  font-size: 29px;
  font-weight: 650;
  letter-spacing: -1px;
  margin: 0 0 8px;
}

.content-heading p,
.toolbar-heading p {
  color: #969bb1;
  font-size: 12px;
  margin: 0;
}

.create-content-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 17px;
  color: white;
  background: linear-gradient(135deg, #9272ed, #7457ce);
  border: 1px solid #a18af1;
  border-radius: 11px;
  font-size: 12px;
  font-weight: 650;
  box-shadow: 0 5px 18px #8a6be333;
}

.content-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 15px;
}

.glass-panel {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.055),
    rgba(255, 255, 255, 0.018)
  );
  border: 1px solid rgba(255, 255, 255, 0.075);
  border-radius: 16px;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.10);
  backdrop-filter: blur(18px);
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
}

.summary-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
}

.summary-icon.purple {
  color: #b99cff;
  background: rgba(166, 130, 255, 0.14);
}

.summary-icon.green {
  color: #8bdcb8;
  background: rgba(105, 210, 161, 0.13);
}

.summary-icon.blue {
  color: #78c8f4;
  background: rgba(88, 180, 240, 0.13);
}

.summary-icon.orange {
  color: #efb47e;
  background: rgba(238, 163, 103, 0.13);
}

.summary-card div:last-child {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.summary-card span {
  color: #969bb1;
  font-size: 11px;
}

.summary-card strong {
  color: #f1f0fa;
  font-size: 22px;
  font-weight: 650;
}

.library-section {
  padding: 23px;
}

.library-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  margin-bottom: 24px;
}

.toolbar-heading h2 {
  color: #eeedf7;
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 7px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 9px;
  width: min(310px, 100%);
  padding: 10px 12px;
  color: #8c92a7;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 10px;
}

.search-box:focus-within {
  border-color: #a78bfa88;
  box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.08);
}

.search-box input {
  width: 100%;
  min-width: 0;
  color: #e8eaf2;
  background: transparent;
  border: none;
  outline: none;
  font-size: 11px;
}

.search-box input::placeholder {
  color: #747b91;
}

.clear-search {
  display: grid;
  place-items: center;
  color: #a4a9bb;
  background: transparent;
  border: none;
}

.filter-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.065);
}

.status-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.status-tab {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 11px;
  color: #9298ad;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 9px;
  font-size: 11px;
}

.status-tab.active {
  color: #c4b1ff;
  background: rgba(167, 139, 250, 0.12);
  border-color: rgba(167, 139, 250, 0.17);
}

.tab-count {
  font-size: 9px;
  color: #858ba0;
  background: rgba(255, 255, 255, 0.06);
  padding: 3px 6px;
  border-radius: 5px;
}

.platform-filter {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 11px;
  color: #999fb3;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 9px;
}

.platform-filter select {
  color: #c4c7d5;
  background: transparent;
  border: none;
  outline: none;
  font-size: 11px;
  cursor: pointer;
}

.platform-filter option {
  color: #e8eaf2;
  background: #202333;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
  padding-top: 22px;
}

.content-card {
  min-width: 0;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.075);
  border-radius: 14px;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.content-card:hover {
  transform: translateY(-5px);
  border-color: rgba(174, 145, 255, 0.3);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.post-preview {
  position: relative;
  display: grid;
  place-items: center;
  height: 165px;
  overflow: hidden;
}

.post-preview::before,
.post-preview::after {
  content: '';
  position: absolute;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.19);
}

.post-preview::after {
  width: 230px;
  height: 230px;
}

.post-preview.peach {
  color: #a76e60;
  background: linear-gradient(135deg, #f3c8b9, #dfaa9c);
}

.post-preview.lavender {
  color: #7866a7;
  background: linear-gradient(135deg, #d4c7f2, #b6a5df);
}

.post-preview.blue {
  color: #527f9e;
  background: linear-gradient(135deg, #c4e2ef, #a4ccdf);
}

.post-preview.mint {
  color: #4d947c;
  background: linear-gradient(135deg, #bce6d7, #98cfbc);
}

.post-preview.pink {
  color: #aa6f91;
  background: linear-gradient(135deg, #f0c5db, #dca6c5);
}

.post-preview.orange {
  color: #a87748;
  background: linear-gradient(135deg, #f2d3b3, #e4b88b);
}

.preview-decoration {
  display: grid;
  place-items: center;
  width: 85px;
  height: 85px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: rgba(255, 255, 255, 0.15);
  border-radius: 26px;
  backdrop-filter: blur(8px);
  transition: transform 0.35s ease;
}

.content-card:hover .preview-decoration {
  transform: scale(1.12) rotate(-6deg);
}

.preview-platform,
.preview-type,
.preview-status,
.post-menu {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 9px;
  border-radius: 7px;
  font-size: 9px;
  font-weight: 650;
}

.preview-platform {
  top: 11px;
  left: 11px;
  color: #fff;
  background: rgba(25, 25, 35, 0.58);
  backdrop-filter: blur(8px);
}

.preview-type {
  bottom: 11px;
  left: 11px;
  color: #fff;
  background: rgba(25, 25, 35, 0.5);
}

.preview-status {
  top: 11px;
  right: 42px;
}

.preview-status.published {
  color: #b1f1d0;
  background: rgba(29, 105, 73, 0.8);
}

.preview-status.scheduled {
  color: #c7c1ff;
  background: rgba(79, 66, 143, 0.85);
}

.preview-status.draft {
  color: #f2d2a7;
  background: rgba(133, 92, 42, 0.85);
}

.post-menu {
  top: 9px;
  right: 9px;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  color: white;
  background: rgba(25, 25, 35, 0.55);
  border: none;
}

.post-card-content {
  padding: 15px;
}

.post-card-content h3 {
  overflow: hidden;
  color: #e9e9f2;
  font-size: 12px;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0;
}

.post-description {
  overflow: hidden;
  color: #9298ad;
  font-size: 10px;
  line-height: 1.6;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 9px 0 13px;
}

.post-date {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #9298ad;
  font-size: 10px;
  padding-bottom: 13px;
}

.post-engagement {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.065);
}

.post-engagement span {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #a5a9bb;
  font-size: 10px;
}

.post-engagement span:nth-child(2) svg {
  color: #ed9fc5;
}

.post-engagement span svg {
  color: #9298ad;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 15px;
  text-align: center;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 55px;
  height: 55px;
  color: #b99cff;
  background: rgba(166, 130, 255, 0.13);
  border-radius: 16px;
  margin-bottom: 15px;
}

.empty-state h3 {
  color: #eeeef6;
  font-size: 15px;
  margin: 0 0 8px;
}

.empty-state p {
  color: #969bb1;
  font-size: 11px;
  margin: 0 0 18px;
}

.reset-filters-button {
  padding: 9px 14px;
  color: #c4b1ff;
  background: rgba(167, 139, 250, 0.12);
  border: 1px solid rgba(167, 139, 250, 0.2);
  border-radius: 9px;
  font-size: 11px;
}

.library-footer {
  padding-top: 17px;
  border-top: 1px solid rgba(255, 255, 255, 0.065);
  color: #858ba0;
  font-size: 10px;
}

.content-list-enter-active,
.content-list-leave-active,
.content-list-move {
  transition: all 0.3s ease;
}

.content-list-enter-from,
.content-list-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.98);
}

.content-list-leave-active {
  position: absolute;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(5, 7, 14, 0.72);
  backdrop-filter: blur(10px);
}

.create-modal {
  width: min(440px, 100%);
  padding: 25px;
  background: #171a29;
  border-color: rgba(174, 145, 255, 0.2);
}

.modal-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-heading h2 {
  color: #f1f0fa;
  font-size: 20px;
  margin: 0;
}

.modal-close {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  color: #aeb2c4;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 9px;
}

.modal-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 40px 15px 15px;
}

.modal-placeholder-icon {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  color: #c2aaff;
  background: rgba(167, 139, 250, 0.14);
  border-radius: 18px;
  margin-bottom: 18px;
}

.modal-placeholder h3 {
  color: #f1f0fa;
  font-size: 16px;
  margin: 0 0 9px;
}

.modal-placeholder p {
  max-width: 290px;
  color: #969bb1;
  font-size: 11px;
  line-height: 1.7;
  margin-bottom: 22px;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}

.modal-enter-active .create-modal,
.modal-leave-active .create-modal {
  transition: transform 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .create-modal,
.modal-leave-to .create-modal {
  transform: translateY(15px) scale(0.97);
}

@media (max-width: 1100px) {
  .content-summary {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .content-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .content-page {
    padding: 25px 17px;
    gap: 19px;
  }

  .content-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .content-heading h1 {
    font-size: 25px;
  }

  .content-summary {
    gap: 10px;
  }

  .summary-card {
    padding: 13px;
    gap: 10px;
  }

  .summary-icon {
    width: 34px;
    height: 34px;
  }

  .summary-card strong {
    font-size: 19px;
  }

  .library-section {
    padding: 15px;
  }

  .library-toolbar,
  .filter-toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .search-box {
    width: 100%;
  }

  .platform-filter {
    align-self: flex-start;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .content-card,
  .preview-decoration,
  .content-list-enter-active,
  .content-list-leave-active,
  .modal-enter-active,
  .modal-leave-active {
    transition: none;
  }
}


/* ========================================
   CREATE CONTENT FORM
======================================== */

.create-modal {
  width: min(560px, calc(100vw - 32px));
  max-height: 90vh;
  overflow-y: auto;
  padding: 30px;
}

.create-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 26px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
}

.form-group label {
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.2px;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 13px 15px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  outline: none;
  background: var(--surface-color);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 13px;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    background 0.25s ease;
}

.form-group input,
.form-group select {
  min-height: 46px;
}

.form-group textarea {
  min-height: 105px;
  resize: vertical;
  line-height: 1.6;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-secondary);
  opacity: 0.7;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent);
}

.form-group select {
  cursor: pointer;
}

.form-group select option {
  background: var(--surface-color);
  color: var(--text-primary);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.form-error {
  margin: -5px 0 0;
  padding: 11px 13px;
  border: 1px solid rgba(239, 91, 91, 0.25);
  border-radius: 10px;
  background: rgba(239, 91, 91, 0.08);
  color: #ef7777;
  font-size: 12px;
  line-height: 1.5;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--border-color);
}

.cancel-button {
  min-height: 43px;
  padding: 0 18px;
  border: 1px solid var(--border-color);
  border-radius: 11px;
  background: transparent;
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
}

.cancel-button:hover {
  background: var(--surface-color);
  color: var(--text-primary);
}

.create-content-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

@media (max-width: 520px) {
  .create-modal {
    padding: 22px 18px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .modal-actions {
    flex-direction: column-reverse;
  }

  .modal-actions button {
    width: 100%;
    justify-content: center;
  }
}



/* ========================================
   POST ACTION DROPDOWN
======================================== */

.post-menu-wrapper {
  position: absolute;
  top: 9px;
  right: 9px;
  z-index: 10;
}

.post-menu-button {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 0;
  color: #fff;
  background: rgba(25, 25, 35, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 9px;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: all 0.2s ease;
}

.post-menu-button:hover {
  background: rgba(120, 95, 190, 0.85);
  transform: scale(1.05);
}

.post-dropdown {
  position: absolute;
  top: 37px;
  right: 0;
  width: 155px;
  padding: 6px;
  background: #202437;
  border: 1px solid rgba(174, 145, 255, 0.2);
  border-radius: 11px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(16px);
  animation: dropdown-appear 0.18s ease;
}

.dropdown-divider {
  height: 1px;
  margin: 5px 4px;
  background: rgba(255, 255, 255, 0.09);
}

.post-dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px;
  color: #d9d9e8;
  background: transparent;
  border: none;
  border-radius: 7px;
  font-family: inherit;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s ease;
}

.post-dropdown-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.post-dropdown-item.delete-option {
  color: #f18b91;
}

.post-dropdown-item.delete-option:hover {
  background: rgba(239, 91, 91, 0.1);
}

.post-dropdown-item:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@keyframes dropdown-appear {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}


</style>
