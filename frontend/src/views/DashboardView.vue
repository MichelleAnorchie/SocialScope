
<script setup lang="ts">
import { ref } from 'vue'
import {
  Users,
  Eye,
  Heart,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Instagram,
  Play,
  MessageCircle,
  MoreHorizontal,
  Sparkles,
  CalendarDays,
  ChevronDown,
  Plus,
} from 'lucide-vue-next'

import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
} from 'echarts/components'

use([
  CanvasRenderer,
  LineChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
])

const selectedPeriod = ref('Last 7 days')

const performanceCards = [
  {
    title: 'Total Followers',
    value: '24,850',
    change: '+12.8%',
    description: 'vs. previous period',
    positive: true,
    icon: Users,
    color: 'purple',
  },
  {
    title: 'Total Reach',
    value: '186.4K',
    change: '+18.6%',
    description: 'vs. previous period',
    positive: true,
    icon: Eye,
    color: 'blue',
  },
  {
    title: 'Engagement Rate',
    value: '6.42%',
    change: '+2.4%',
    description: 'vs. previous period',
    positive: true,
    icon: Heart,
    color: 'pink',
  },
  {
    title: 'Total Impressions',
    value: '342.8K',
    change: '-3.2%',
    description: 'vs. previous period',
    positive: false,
    icon: TrendingUp,
    color: 'orange',
  },
]

const chartOptions = {
  backgroundColor: 'transparent',

  tooltip: {
    trigger: 'axis',
    backgroundColor: '#202333',
    borderColor: '#34384d',
    textStyle: {
      color: '#f1f2f8',
    },
  },

  legend: {
    bottom: 0,
    textStyle: {
      color: '#9298ad',
    },
    itemWidth: 8,
    itemHeight: 8,
  },

  grid: {
    left: '2%',
    right: '3%',
    top: '8%',
    bottom: '18%',
    containLabel: true,
  },

  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],

    axisLine: {
      lineStyle: {
        color: '#aab8c8',
      },
    },

    axisTick: {
      show: false,
    },

    axisLabel: {
      color: '#718198',
    },
  },

  yAxis: {
    type: 'value',

    splitLine: {
      lineStyle: {
        color: '#d5dee8',
      },
    },

    axisLabel: {
      color: '#718198',
    },
  },

  series: [
    {
      name: 'Instagram',
      type: 'line',
      smooth: true,
      symbol: 'none',

      lineStyle: {
        width: 3,
        color: '#a78bfa',
      },

      areaStyle: {
        color: 'rgba(167, 139, 250, 0.10)',
      },

      data: [12000, 16000, 14000, 22000, 19000, 27000, 31000],
    },

    {
      name: 'TikTok',
      type: 'line',
      smooth: true,
      symbol: 'none',

      lineStyle: {
        width: 3,
        color: '#54c6e8',
      },

      areaStyle: {
        color: 'rgba(84, 198, 232, 0.06)',
      },

      data: [9000, 11000, 18000, 15000, 24000, 21000, 26000],
    },
  ],
}

const recentPosts = [
  {
    id: 1,
    title: 'A little behind the scenes ✨',
    platform: 'Instagram',
    type: 'Reel',
    views: '12.8K',
    likes: '1,240',
    comments: '86',
    time: '2 hours ago',
    icon: Instagram,
    color: 'instagram',
  },
  {
    id: 2,
    title: 'Things I wish I knew earlier...',
    platform: 'TikTok',
    type: 'Video',
    views: '28.4K',
    likes: '3,820',
    comments: '214',
    time: 'Yesterday',
    icon: Play,
    color: 'tiktok',
  },
  {
    id: 3,
    title: 'My current creative routine ☁️',
    platform: 'Instagram',
    type: 'Carousel',
    views: '8.6K',
    likes: '962',
    comments: '54',
    time: '2 days ago',
    icon: Instagram,
    color: 'instagram',
  },
]

const aiRecommendations = [
  'Your Tuesday and Thursday posts receive 32% more engagement. Consider scheduling more content on these days.',
  'Your behind-the-scenes videos are performing well. Try creating a weekly series around them.',
]
</script>

<template>
  <div class="dashboard-page">

    <!-- Welcome section -->
    <section class="welcome-section">
      <div>
        <div class="welcome-eyebrow">
          <span class="status-dot"></span>
          YOUR CREATOR OVERVIEW
        </div>

        <h1>Good morning, Michelle <span>✦</span></h1>

        <p>Here's what's happening with your content today.</p>
      </div>

      <div class="welcome-actions">
        <button class="period-button">
          <CalendarDays :size="16" />
          {{ selectedPeriod }}
          <ChevronDown :size="15" />
        </button>

        <button class="create-button">
          <Plus :size="17" />
          Create content
        </button>
      </div>
    </section>

    <!-- Performance cards -->
    <section class="metrics-grid">
      <article
        v-for="card in performanceCards"
        :key="card.title"
        class="metric-card glass-panel"
      >
        <div class="metric-top">
          <span class="metric-title">{{ card.title }}</span>

          <div class="metric-icon" :class="card.color">
            <component :is="card.icon" :size="19" />
          </div>
        </div>

        <div class="metric-value">
          {{ card.value }}
        </div>

        <div class="metric-footer">
          <span
            class="metric-change"
            :class="{ negative: !card.positive }"
          >
            <component
              :is="card.positive ? ArrowUpRight : ArrowDownRight"
              :size="14"
            />
            {{ card.change }}
          </span>

          <span class="metric-description">
            {{ card.description }}
          </span>
        </div>
      </article>
    </section>

    <!-- Main dashboard -->
    <section class="main-dashboard-grid">

      <!-- Performance chart -->
      <article class="chart-card glass-panel">
        <div class="section-heading">
          <div>
            <h2>Performance overview</h2>
            <p>Track how your content is reaching people.</p>
          </div>

          <button class="icon-button" aria-label="More options">
            <MoreHorizontal :size="21" />
          </button>
        </div>

        <div class="chart-summary">
          <div>
            <span class="chart-label">Total views</span>
            <div class="chart-total">186,420</div>
          </div>

          <span class="chart-growth">
            <ArrowUpRight :size="15" />
            18.6%
          </span>
        </div>

        <div class="chart-container">
          <VChart
            :option="chartOptions"
            autoresize
            style="height: 270px; width: 100%"
          />
        </div>
      </article>

      <!-- AI insights -->
      <article class="insights-card glass-panel">
        <div class="insights-heading">
          <div class="ai-icon">
            <Sparkles :size="19" />
          </div>

          <span>AI POWERED</span>
          <span class="insights-live">INSIGHTS</span>
        </div>

        <h2>Your content is gaining momentum.</h2>

        <p class="insights-intro">
          Here's what SocialScope AI noticed about your recent performance.
        </p>

        <div class="recommendations">
          <div
            v-for="(recommendation, index) in aiRecommendations"
            :key="index"
            class="recommendation"
          >
            <span class="recommendation-number">
              0{{ index + 1 }}
            </span>

            <p>{{ recommendation }}</p>
          </div>
        </div>

        <RouterLink to="/ai-insights" class="insights-link">
          Explore all insights
          <ArrowUpRight :size="16" />
        </RouterLink>
      </article>
    </section>

    <!-- Recent content -->
    <section class="recent-content glass-panel">
      <div class="section-heading">
        <div>
          <h2>Recent content</h2>
          <p>See how your latest posts are performing.</p>
        </div>

        <RouterLink to="/content" class="view-all-link">
          View all posts
          <ArrowUpRight :size="15" />
        </RouterLink>
      </div>

      <div class="posts-list">
        <div
          v-for="post in recentPosts"
          :key="post.id"
          class="post-row"
        >
          <div class="post-thumbnail" :class="post.color">
            <component :is="post.icon" :size="21" />
          </div>

          <div class="post-details">
            <strong>{{ post.title }}</strong>

            <span>
              {{ post.platform }} · {{ post.type }} · {{ post.time }}
            </span>
          </div>

          <div class="post-stat">
            <Eye :size="15" />
            {{ post.views }}
          </div>

          <div class="post-stat">
            <Heart :size="15" />
            {{ post.likes }}
          </div>

          <div class="post-stat">
            <MessageCircle :size="15" />
            {{ post.comments }}
          </div>

          <button class="icon-button" aria-label="Post options">
            <MoreHorizontal :size="19" />
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="dashboard-footer">
      <span>SocialScope · Your creative world, in focus.</span>
      <span>Data shown is sample dashboard data.</span>
    </footer>

  </div>
</template>

<style scoped>
/* =========================================
   DASHBOARD LAYOUT
========================================= */

.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 25px;
  max-width: 1600px;
  margin: 0 auto;
  padding: 34px 38px 28px;
  color: #e8eaf2;
}

/* =========================================
   WELCOME SECTION
========================================= */

.welcome-section,
.welcome-actions,
.metric-top,
.metric-footer,
.section-heading,
.chart-summary,
.insights-heading,
.post-row,
.post-stat {
  display: flex;
  align-items: center;
}

.welcome-section,
.section-heading {
  justify-content: space-between;
  gap: 20px;
}

.welcome-eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #969bb1;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.7px;
  margin-bottom: 12px;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #8bdbbd;
  box-shadow: 0 0 12px #8bdbbd80;
}

.welcome-section h1 {
  color: #f1f0fa;
  font-size: clamp(23px, 3vw, 31px);
  font-weight: 650;
  letter-spacing: -1px;
  margin: 0 0 8px;
}

.welcome-section h1 span {
  color: #b69aff;
}

.welcome-section p,
.section-heading p,
.insights-intro {
  color: #969bb1;
  font-size: 13px;
  margin: 0;
}

.welcome-actions {
  gap: 11px;
}

/* =========================================
   BUTTONS
========================================= */

.period-button,
.create-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 11px 14px;
  border-radius: 11px;
  font-size: 12px;
  font-weight: 600;
  transition: 0.2s ease;
}

.period-button {
  color: #c4c7d5;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.create-button {
  color: #fff;
  background: linear-gradient(135deg, #9272ed, #7457ce);
  border: 1px solid #a18af1;
  box-shadow: 0 5px 18px #8a6be333;
}

.create-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px #8a6be355;
}

.icon-button {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  color: #9da3b8;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 9px;
  transition: 0.2s ease;
}

.icon-button:hover {
  transform: translateY(-2px);
}

/* =========================================
   GLASS CARDS
========================================= */

.glass-panel {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.055),
    rgba(255, 255, 255, 0.018)
  );
  border: 1px solid rgba(255, 255, 255, 0.075);
  border-radius: 17px;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.10);
  backdrop-filter: blur(18px);
}

/* =========================================
   PERFORMANCE CARDS
========================================= */

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.metric-card {
  padding: 20px;
  min-width: 0;
}

.metric-top {
  justify-content: space-between;
  margin-bottom: 20px;
}

.metric-title,
.chart-label {
  color: #a0a5b9;
  font-size: 12px;
}

.metric-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
}

.metric-icon.purple {
  color: #b99cff;
  background: rgba(166, 130, 255, 0.14);
}

.metric-icon.blue {
  color: #78c8f4;
  background: rgba(88, 180, 240, 0.13);
}

.metric-icon.pink {
  color: #f29fcb;
  background: rgba(237, 124, 186, 0.13);
}

.metric-icon.orange {
  color: #efb47e;
  background: rgba(238, 163, 103, 0.13);
}

.metric-value {
  color: #f1f0fa;
  font-size: clamp(23px, 2.4vw, 29px);
  font-weight: 650;
  letter-spacing: -1px;
  margin-bottom: 13px;
}

.metric-footer {
  flex-wrap: wrap;
  gap: 7px;
}

.metric-change,
.chart-growth {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: #85d9b6;
  font-size: 11px;
  font-weight: 700;
}

.metric-change.negative {
  color: #ef9aab;
}

.metric-description {
  color: #777e96;
  font-size: 10px;
}

/* =========================================
   MAIN DASHBOARD GRID
========================================= */

.main-dashboard-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(280px, 1fr);
  gap: 17px;
}

.chart-card,
.insights-card,
.recent-content {
  padding: 23px;
  min-width: 0;
}

.section-heading {
  margin-bottom: 22px;
}

.section-heading h2,
.insights-card h2 {
  color: #eeedf7;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.3px;
  margin: 0 0 7px;
}

.section-heading p {
  font-size: 11px;
}

/* =========================================
   PERFORMANCE CHART
========================================= */

.chart-summary {
  gap: 13px;
  margin: 25px 0 0;
}

.chart-summary > div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.chart-total {
  color: #f0eff8;
  font-size: 25px;
  font-weight: 650;
  letter-spacing: -0.8px;
}

.chart-container {
  margin-top: 8px;
}

/* =========================================
   AI INSIGHTS
========================================= */

.insights-card {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      ellipse at 100% 0%,
      rgba(151, 115, 239, 0.15),
      transparent 58%
    ),
    linear-gradient(
      145deg,
      rgba(255, 255, 255, 0.055),
      rgba(255, 255, 255, 0.018)
    );
}

.insights-heading {
  gap: 9px;
  margin-bottom: 23px;
  color: #bda9f8;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.1px;
}

.ai-icon {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  color: #c3aaff;
  background: rgba(174, 140, 255, 0.15);
  border-radius: 11px;
}

.insights-live {
  color: #8bdbbd;
  font-size: 9px;
}

.insights-card h2 {
  max-width: 260px;
  font-size: 19px;
  line-height: 1.4;
}

.insights-intro {
  line-height: 1.7;
  font-size: 11px;
}

.recommendations {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin: 23px 0;
}

.recommendation {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.recommendation-number {
  color: #b89cf5;
  font-size: 10px;
  font-weight: 700;
  padding-top: 2px;
}

.recommendation p {
  color: #b5b9ca;
  font-size: 11px;
  line-height: 1.65;
  margin: 0;
}

.insights-link,
.view-all-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #bba3fa;
  font-size: 11px;
  font-weight: 650;
}

/* =========================================
   RECENT CONTENT
========================================= */

.recent-content {
  padding-bottom: 8px;
}

.view-all-link {
  white-space: nowrap;
}

.posts-list {
  display: flex;
  flex-direction: column;
}

.post-row {
  gap: 16px;
  min-height: 77px;
  border-top: 1px solid rgba(255, 255, 255, 0.055);
}

.post-thumbnail {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 43px;
  height: 43px;
  border-radius: 12px;
}

.post-thumbnail.instagram {
  color: #e9a3c8;
  background: rgba(217, 111, 177, 0.12);
}

.post-thumbnail.tiktok {
  color: #81d8e4;
  background: rgba(93, 198, 213, 0.12);
}

.post-details {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.post-details strong {
  overflow: hidden;
  color: #e3e4ee;
  font-size: 12px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.post-details span {
  color: #858ba1;
  font-size: 10px;
}

.post-stat {
  gap: 6px;
  color: #a4a9bb;
  font-size: 11px;
  white-space: nowrap;
}

.post-stat svg {
  color: #858ba1;
}

/* =========================================
   FOOTER
========================================= */

.dashboard-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #71778d;
  font-size: 10px;
  padding: 0 3px;
}

/* =========================================
   LIGHT MODE — ALL DASHBOARD TEXT
========================================= */

/* Main page */
:global(.app-shell.light-theme) .dashboard-page {
  color: #263449 !important;
}

/* All main headings */
:global(.app-shell.light-theme) .dashboard-page h1,
:global(.app-shell.light-theme) .dashboard-page h2 {
  color: #263449 !important;
}

/* Main numbers */
:global(.app-shell.light-theme .dashboard-page .metric-value),
:global(.app-shell.light-theme .dashboard-page .chart-total) {
  color: #263449 !important;
}

/* Secondary headings and labels */
:global(.app-shell.light-theme) .dashboard-page .metric-title,
:global(.app-shell.light-theme) .dashboard-page .metric-description,
:global(.app-shell.light-theme) .dashboard-page .welcome-section p,
:global(.app-shell.light-theme) .dashboard-page .section-heading p,
:global(.app-shell.light-theme) .dashboard-page .chart-label,
:global(.app-shell.light-theme) .dashboard-page .insights-intro,
:global(.app-shell.light-theme) .dashboard-page .post-details span {
  color: #52647a !important;
}

/* AI recommendations */
:global(.app-shell.light-theme) .dashboard-page .recommendation p {
  color: #52647a !important;
}

:global(.app-shell.light-theme) .dashboard-page .recommendation-number {
  color: #8060cf !important;
}

/* Recent content */
:global(.app-shell.light-theme) .dashboard-page .post-details strong {
  color: #263449 !important;
}

:global(.app-shell.light-theme) .dashboard-page .post-stat {
  color: #52647a !important;
}

:global(.app-shell.light-theme) .dashboard-page .post-stat svg {
  color: #64748b !important;
}

/* Eyebrow and footer */
:global(.app-shell.light-theme) .dashboard-page .welcome-eyebrow,
:global(.app-shell.light-theme) .dashboard-page .dashboard-footer {
  color: #64748b !important;
}

/* Accent colours */
:global(.app-shell.light-theme) .dashboard-page .welcome-section h1 span {
  color: #8060cf !important;
}

:global(.app-shell.light-theme) .dashboard-page .insights-heading {
  color: #8060cf !important;
}

:global(.app-shell.light-theme) .dashboard-page .insights-live {
  color: #16865d !important;
}

:global(.app-shell.light-theme) .dashboard-page .insights-link,
:global(.app-shell.light-theme) .dashboard-page .view-all-link {
  color: #8060cf !important;
}

/* Performance indicators */
:global(.app-shell.light-theme) .dashboard-page .metric-change {
  color: #16865d !important;
}

:global(.app-shell.light-theme) .dashboard-page .metric-change.negative {
  color: #d64f69 !important;
}

:global(.app-shell.light-theme) .dashboard-page .chart-growth {
  color: #16865d !important;
}

/* Period button */
:global(.app-shell.light-theme) .dashboard-page .period-button {
  color: #263449 !important;
  background: rgba(255, 255, 255, 0.78);
  border-color: rgba(75, 104, 130, 0.18);
}

/* Small icon buttons */
:global(.app-shell.light-theme) .dashboard-page .icon-button {
  color: #52647a !important;
  background: rgba(255, 255, 255, 0.65);
  border-color: rgba(75, 104, 130, 0.16);
}

/* Glass cards */
:global(.app-shell.light-theme) .dashboard-page .glass-panel {
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid rgba(75, 104, 130, 0.16);
  box-shadow: 0 12px 35px rgba(65, 93, 119, 0.08);
}

/* AI panel */
:global(.app-shell.light-theme) .dashboard-page .insights-card {
  background:
    radial-gradient(
      ellipse at 100% 0%,
      rgba(151, 115, 239, 0.12),
      transparent 58%
    ),
    rgba(255, 255, 255, 0.76);
}

/* Keep Create Content button text white */
:global(.app-shell.light-theme) .dashboard-page .create-button {
  color: #ffffff !important;
}

/* =========================================
   RESPONSIVE DESIGN
========================================= */

@media (max-width: 1100px) {
  .metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .main-dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .dashboard-page {
    padding: 25px 17px;
    gap: 19px;
  }

  .welcome-section {
    align-items: flex-start;
    flex-direction: column;
  }

  .welcome-actions {
    width: 100%;
  }

  .period-button,
  .create-button {
    flex: 1;
  }

  .metrics-grid {
    gap: 10px;
  }

  .metric-card {
    padding: 15px;
  }

  .metric-title {
    font-size: 10px;
  }

  .metric-value {
    font-size: 23px;
  }

  .chart-card,
  .insights-card,
  .recent-content {
    padding: 17px;
  }

  .post-row {
    gap: 9px;
  }

  .post-stat {
    font-size: 10px;
  }

  .post-stat svg {
    display: none;
  }

  .dashboard-footer {
    flex-direction: column;
  }
}

@media (max-width: 420px) {
  .metrics-grid {
    grid-template-columns: 1fr;
  }

  .post-stat:nth-of-type(4) {
    display: none;
  }
}



</style>
