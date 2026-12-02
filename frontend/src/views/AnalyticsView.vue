
<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Users,
  Eye,
  Heart,
  TrendingUp,
  MessageCircle,
  Share2,
  Bookmark,
  ArrowUpRight,
  ArrowDownRight,
  Camera,
  Play,
  CalendarDays,
  ChevronDown,
  MoreHorizontal,
  Activity,
  Target,
  Sparkles,
} from 'lucide-vue-next'

import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart, PieChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  DatasetComponent,
} from 'echarts/components'

use([
  CanvasRenderer,
  LineChart,
  BarChart,
  PieChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  DatasetComponent,
])

const selectedPeriod = ref('Last 30 days')
const selectedPlatform = ref('All platforms')

const periods = ['Last 7 days', 'Last 30 days', 'Last 90 days']


const metricsByPeriod = {
  'Last 7 days': [
    {
      title: 'Total Reach',
      value: '124.8K',
      change: '+8.4%',
      positive: true,
      icon: Eye,
      color: 'blue',
      detail: 'People who saw your content',
    },
    {
      title: 'Engagement Rate',
      value: '7.12%',
      change: '+1.2%',
      positive: true,
      icon: Heart,
      color: 'pink',
      detail: 'Average engagement per post',
    },
    {
      title: 'Follower Growth',
      value: '+640',
      change: '+5.8%',
      positive: true,
      icon: Users,
      color: 'purple',
      detail: 'New followers gained',
    },
    {
      title: 'Impressions',
      value: '218.4K',
      change: '+4.6%',
      positive: true,
      icon: TrendingUp,
      color: 'orange',
      detail: 'Total content impressions',
    },
  ],

  'Last 30 days': [
    {
      title: 'Total Reach',
      value: '486.2K',
      change: '+18.6%',
      positive: true,
      icon: Eye,
      color: 'blue',
      detail: 'People who saw your content',
    },
    {
      title: 'Engagement Rate',
      value: '6.84%',
      change: '+2.3%',
      positive: true,
      icon: Heart,
      color: 'pink',
      detail: 'Average engagement per post',
    },
    {
      title: 'Follower Growth',
      value: '+2,840',
      change: '+14.2%',
      positive: true,
      icon: Users,
      color: 'purple',
      detail: 'New followers gained',
    },
    {
      title: 'Impressions',
      value: '892.6K',
      change: '-3.1%',
      positive: false,
      icon: TrendingUp,
      color: 'orange',
      detail: 'Total content impressions',
    },
  ],

  'Last 90 days': [
    {
      title: 'Total Reach',
      value: '1.42M',
      change: '+32.8%',
      positive: true,
      icon: Eye,
      color: 'blue',
      detail: 'People who saw your content',
    },
    {
      title: 'Engagement Rate',
      value: '7.46%',
      change: '+4.1%',
      positive: true,
      icon: Heart,
      color: 'pink',
      detail: 'Average engagement per post',
    },
    {
      title: 'Follower Growth',
      value: '+8,620',
      change: '+28.5%',
      positive: true,
      icon: Users,
      color: 'purple',
      detail: 'New followers gained',
    },
    {
      title: 'Impressions',
      value: '2.86M',
      change: '+21.7%',
      positive: true,
      icon: TrendingUp,
      color: 'orange',
      detail: 'Total content impressions',
    },
  ],
}


const platformMetricFactors = {
  Instagram: {
    reach: 0.58,
    engagement: 1.08,
    followers: 0.55,
    impressions: 0.56,
  },
  TikTok: {
    reach: 0.42,
    engagement: 0.92,
    followers: 0.45,
    impressions: 0.44,
  },
}

const metricCards = computed(() => {
  const baseMetrics =
    metricsByPeriod[
      selectedPeriod.value as keyof typeof metricsByPeriod
    ]

  if (selectedPlatform.value === 'All platforms') {
    return baseMetrics
  }

  const factors =
    platformMetricFactors[
      selectedPlatform.value as keyof typeof platformMetricFactors
    ]

  return baseMetrics.map((metric) => {
    const factor =
      metric.title === 'Total Reach'
        ? factors.reach
        : metric.title === 'Engagement Rate'
          ? factors.engagement
          : metric.title === 'Follower Growth'
            ? factors.followers
            : factors.impressions

    const rawValue = metric.value.replace(/[+,]/g, '')
const suffix = rawValue.slice(-1)

const numericValue =
  Number(rawValue.replace(/[KM%]/g, '')) *
  (suffix === 'M' ? 1000000 : suffix === 'K' ? 1000 : 1)

    const adjustedValue = numericValue * factor

    let formattedValue = ''

    if (metric.title === 'Engagement Rate') {
  formattedValue = `${adjustedValue.toFixed(2)}%`
} else if (metric.title === 'Follower Growth') {
  formattedValue = `+${Math.round(adjustedValue).toLocaleString()}`
} else if (adjustedValue >= 1000000) {
  formattedValue = `${(adjustedValue / 1000000).toFixed(2)}M`
} else if (adjustedValue >= 1000) {
  formattedValue = `${(adjustedValue / 1000).toFixed(1)}K`
} else {
  formattedValue = Math.round(adjustedValue).toLocaleString()
}

    return {
      ...metric,
      value: formattedValue,
    }
  })
})




const engagementDataByPeriod = {
  'Last 7 days': [
    { label: 'Likes', value: '4,820', percentage: 58, numericValue: 4820, icon: Heart, color: '#ec91bb' },
    { label: 'Comments', value: '1,840', percentage: 22, numericValue: 1840, icon: MessageCircle, color: '#9f8af0' },
    { label: 'Shares', value: '1,080', percentage: 13, numericValue: 1080, icon: Share2, color: '#67c9df' },
    { label: 'Saves', value: '580', percentage: 7, numericValue: 580, icon: Bookmark, color: '#e8b47f' },
  ],

  'Last 30 days': [
    { label: 'Likes', value: '18,420', percentage: 55, numericValue: 18420, icon: Heart, color: '#ec91bb' },
    { label: 'Comments', value: '4,280', percentage: 24, numericValue: 4280, icon: MessageCircle, color: '#9f8af0' },
    { label: 'Shares', value: '2,860', percentage: 13, numericValue: 2860, icon: Share2, color: '#67c9df' },
    { label: 'Saves', value: '1,420', percentage: 8, numericValue: 1420, icon: Bookmark, color: '#e8b47f' },
  ],

  'Last 90 days': [
    { label: 'Likes', value: '56,820', percentage: 56, numericValue: 56820, icon: Heart, color: '#ec91bb' },
    { label: 'Comments', value: '23,460', percentage: 23, numericValue: 23460, icon: MessageCircle, color: '#9f8af0' },
    { label: 'Shares', value: '13,260', percentage: 13, numericValue: 13260, icon: Share2, color: '#67c9df' },
    { label: 'Saves', value: '8,160', percentage: 8, numericValue: 8160, icon: Bookmark, color: '#e8b47f' },
  ],
}


const engagementPlatformFactors = {
  Instagram: [0.58, 0.62, 0.55, 0.60],
  TikTok: [0.42, 0.38, 0.45, 0.40],
}

const engagementBreakdown = computed(() => {
  const baseData =
    engagementDataByPeriod[
      selectedPeriod.value as keyof typeof engagementDataByPeriod
    ]

  if (selectedPlatform.value === 'All platforms') {
    return baseData
  }

  const factors =
    engagementPlatformFactors[
      selectedPlatform.value as keyof typeof engagementPlatformFactors
    ]

  const adjustedData = baseData.map((item, index) => {
    const numericValue = Math.round(item.numericValue * factors[index])

    return {
      ...item,
      numericValue,
      value: numericValue.toLocaleString(),
    }
  })

  const total = adjustedData.reduce(
    (sum, item) => sum + item.numericValue,
    0,
  )

  return adjustedData.map((item) => ({
    ...item,
    percentage: Math.round((item.numericValue / total) * 100),
  }))
})

const totalInteractions = computed(() => {
  return engagementBreakdown.value.reduce(
    (total, item) => total + item.numericValue,
    0,
  )
})

const formattedInteractions = computed(() => {
  return `${(totalInteractions.value / 1000).toFixed(1)}K`
})



const topPosts = [
  {
    id: 1,
    title: 'Things I wish I knew earlier...',
    platform: 'TikTok',
    views: '28.4K',
    engagement: '12.8%',
    likes: '3,820',
    rank: '01',
    color: 'lavender',
  },
  {
    id: 2,
    title: 'A little behind the scenes ✨',
    platform: 'Instagram',
    views: '12.8K',
    engagement: '9.6%',
    likes: '1,240',
    rank: '02',
    color: 'peach',
  },
  {
    id: 3,
    title: 'My current creative routine ☁️',
    platform: 'Instagram',
    views: '8.6K',
    engagement: '8.4%',
    likes: '962',
    rank: '03',
    color: 'blue',
  },
]

// Filter top posts using the selected platform.
const filteredTopPosts = computed(() => {
  if (selectedPlatform.value === 'All platforms') {
    return topPosts
  }

  return topPosts.filter(
    (post) => post.platform === selectedPlatform.value,
  )
})


// Sample analytics data for each date range.
const chartDataByPeriod = {
  'Last 7 days': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    growth: {
      instagram: [12000, 16000, 14000, 22000, 19000, 27000, 31000],
      tiktok: [9000, 11000, 18000, 15000, 24000, 21000, 26000],
    },
    comparison: {
      instagram: [58, 65, 48, 72],
      tiktok: [82, 88, 69, 76],
    },
  },

  'Last 30 days': {
    labels: ['Nov 1', 'Nov 5', 'Nov 10', 'Nov 15', 'Nov 20', 'Nov 25', 'Nov 30'],
    growth: {
      instagram: [12000, 16000, 14000, 22000, 19000, 27000, 31000],
      tiktok: [9000, 11000, 18000, 15000, 24000, 21000, 26000],
    },
    comparison: {
      instagram: [68, 74, 52, 82],
      tiktok: [88, 91, 73, 69],
    },
  },

  'Last 90 days': {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
    growth: {
      instagram: [8000, 13000, 17000, 21000, 25000, 29000, 36000],
      tiktok: [7000, 12000, 15000, 19000, 23000, 28000, 34000],
    },
    comparison: {
      instagram: [76, 81, 67, 88],
      tiktok: [92, 95, 84, 86],
    },
  },
}

// Get the data for the currently selected period.
const selectedChartData = computed(() => {
  return chartDataByPeriod[
    selectedPeriod.value as keyof typeof chartDataByPeriod
  ]
})


const audienceSummary = computed(() => {
  if (selectedPlatform.value === 'Instagram') {
    return {
      total: '14,413',
      growth: '12.8%',
    }
  }

  if (selectedPlatform.value === 'TikTok') {
    return {
      total: '10,437',
      growth: '16.3%',
    }
  }

  return {
    total: '24,850',
    growth: '14.2%',
  }
})


// Audience growth chart.
const growthChartOptions = computed(() => ({
  backgroundColor: 'transparent',
  animationDuration: 1000,

  tooltip: {
    trigger: 'axis',
    backgroundColor: '#202333',
    borderColor: '#34384d',
    textStyle: { color: '#f1f2f8' },
  },

  legend: {
    bottom: 0,
    textStyle: { color: '#9298ad' },
    itemWidth: 9,
    itemHeight: 9,
  },

  grid: {
    left: '2%',
    right: '3%',
    top: '8%',
    bottom: '17%',
    containLabel: true,
  },

  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: selectedChartData.value.labels,

    axisLine: {
      lineStyle: { color: '#303447' },
    },

    axisTick: { show: false },

    axisLabel: {
      color: '#858ba0',
    },
  },

  yAxis: {
    type: 'value',

    splitLine: {
      lineStyle: { color: '#252a3a' },
    },

    axisLabel: {
      color: '#858ba0',
    },
  },

  series: [
    {
      name: 'Instagram',
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,

      lineStyle: {
        width: 3,
        color: '#a78bfa',
      },

      itemStyle: {
        color: '#a78bfa',
      },

      areaStyle: {
        color: 'rgba(167, 139, 250, 0.10)',
      },

      data: selectedChartData.value.growth.instagram,
    },

    {
      name: 'TikTok',
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,

      lineStyle: {
        width: 3,
        color: '#54c6e8',
      },

      itemStyle: {
        color: '#54c6e8',
      },

      areaStyle: {
        color: 'rgba(84, 198, 232, 0.06)',
      },

      data: selectedChartData.value.growth.tiktok,
    },
  ].filter(
    (series) =>
      selectedPlatform.value === 'All platforms' ||
      series.name === selectedPlatform.value,
  ),
}))

// Platform comparison chart.
const platformChartOptions = computed(() => ({
  backgroundColor: 'transparent',
  animationDuration: 1000,

  tooltip: {
    trigger: 'axis',
    backgroundColor: '#202333',
    borderColor: '#34384d',
    textStyle: { color: '#f1f2f8' },
  },

  grid: {
    left: '3%',
    right: '4%',
    top: '12%',
    bottom: '8%',
    containLabel: true,
  },

  xAxis: {
    type: 'category',
    data: ['Reach', 'Engagement', 'Followers', 'Impressions'],

    axisLine: {
      lineStyle: { color: '#303447' },
    },

    axisTick: { show: false },

    axisLabel: {
      color: '#9298ad',
      fontSize: 10,
      interval: 0,
    },
  },

  yAxis: {
    type: 'value',

    splitLine: {
      lineStyle: { color: '#252a3a' },
    },

    axisLabel: {
      color: '#858ba0',
    },
  },

  series: [
    {
      name: 'Instagram',
      type: 'bar',
      barMaxWidth: 14,

      itemStyle: {
        color: '#a78bfa',
        borderRadius: [5, 5, 0, 0],
      },

      data: selectedChartData.value.comparison.instagram,
    },

    {
      name: 'TikTok',
      type: 'bar',
      barMaxWidth: 14,

      itemStyle: {
        color: '#54c6e8',
        borderRadius: [5, 5, 0, 0],
      },

      data: selectedChartData.value.comparison.tiktok,
    },
  ].filter(
    (series) =>
      selectedPlatform.value === 'All platforms' ||
      series.name === selectedPlatform.value,
  ),
}))


// Engagement donut chart.

const engagementChartOptions = computed(() => ({
  backgroundColor: 'transparent',
  animationDuration: 1000,

  tooltip: {
    trigger: 'item',
    backgroundColor: '#202333',
    borderColor: '#34384d',
    textStyle: { color: '#f1f2f8' },
    formatter: '{b}: {c} ({d}%)',
  },

  legend: {
    show: false,
  },

  series: [
    {
      name: 'Engagement',
      type: 'pie',
      radius: ['58%', '78%'],
      center: ['50%', '50%'],
      avoidLabelOverlap: true,

      label: {
        show: false,
      },

      itemStyle: {
        borderColor: '#171a29',
        borderWidth: 4,
        borderRadius: 5,
      },

      data: engagementBreakdown.value.map((item) => ({
        value: item.numericValue,
        name: item.label,
        itemStyle: {
          color: item.color,
        },
      })),
    },
  ],
}))

</script>

<template>
  <div class="analytics-page">

    <!-- Header -->
    <section class="analytics-heading">
      <div>
        <div class="page-eyebrow">
          <span class="eyebrow-dot"></span>
          PERFORMANCE CENTRE
        </div>

        <h1>Analytics</h1>

        <p>
          Understand your audience. Measure your growth. Make smarter decisions.
        </p>
      </div>

      <div class="analytics-controls">
        <div class="period-select">
          <CalendarDays :size="15" />

          <select v-model="selectedPeriod">
            <option v-for="period in periods" :key="period">
              {{ period }}
            </option>
          </select>

          <ChevronDown :size="14" />
        </div>

        <div class="period-select">
          <Activity :size="15" />

          <select v-model="selectedPlatform">
            <option>All platforms</option>
            <option>Instagram</option>
            <option>TikTok</option>
          </select>

          <ChevronDown :size="14" />
        </div>
      </div>
    </section>

    <!-- Metrics -->
    <section class="analytics-metrics">
      <article
        v-for="metric in metricCards"
        :key="metric.title"
        class="metric-card glass-panel"
      >
        <div class="metric-header">
          <span>{{ metric.title }}</span>

          <div class="metric-icon" :class="metric.color">
            <component :is="metric.icon" :size="18" />
          </div>
        </div>

        <strong class="metric-value">
          {{ metric.value }}
        </strong>

        <div class="metric-bottom">
          <span
            class="metric-change"
            :class="{ negative: !metric.positive }"
          >
            <component
              :is="metric.positive ? ArrowUpRight : ArrowDownRight"
              :size="14"
            />

            {{ metric.change }}
          </span>

          <span>vs. previous period</span>
        </div>

        <p class="metric-detail">
          {{ metric.detail }}
        </p>
      </article>
    </section>

    <!-- Audience growth -->
    <section class="growth-card glass-panel">
      <div class="section-heading">
        <div>
          <h2>Audience growth</h2>
          <p>Compare how your platforms are growing over time.</p>
        </div>

        <button class="icon-button" aria-label="More options">
          <MoreHorizontal :size="20" />
        </button>
      </div>

      <div class="growth-summary">
        <div>
          <span>Total audience</span>
          <strong>{{ audienceSummary.total }}</strong>
        </div>

        <div class="growth-badge">
          <TrendingUp :size="15" />
          {{ audienceSummary.growth }} growth
        </div>
      </div>

      <VChart
        :option="growthChartOptions"
        autoresize
        class="growth-chart"
      />
    </section>

    <!-- Platform comparison and engagement -->
    <section class="analytics-secondary-grid">

      <!-- Platform comparison -->
      <article class="comparison-card glass-panel">
        <div class="section-heading">
          <div>
            <h2>Platform comparison</h2>
            <p>
              {{ selectedPlatform === 'All platforms'
             ? 'See how Instagram and TikTok compare.'
              : `Explore your ${selectedPlatform} performance.` }}
            </p>
          </div>

          <Target :size="19" class="heading-icon" />
        </div>

        <div class="platform-legend">
          <span v-if="selectedPlatform !== 'TikTok'">
            <i class="legend-dot instagram-dot"></i>
            Instagram
          </span>

          <span v-if="selectedPlatform !== 'Instagram'">
            <i class="legend-dot tiktok-dot"></i>
            TikTok
          </span>
        </div>

        <VChart
          :option="platformChartOptions"
          autoresize
          class="comparison-chart"
        />
      </article>

      <!-- Engagement breakdown -->
      <article class="engagement-card glass-panel">
        <div class="section-heading">
          <div>
            <h2>Engagement breakdown</h2>
            <p>How people interact with your content.</p>
          </div>

          <Heart :size="18" class="heading-icon" />
        </div>

        <div class="engagement-content">
          <div class="donut-container">
            <VChart
              :option="engagementChartOptions"
              autoresize
              class="donut-chart"
            />

            <div class="donut-center">
              <strong>{{ formattedInteractions }}</strong>
              <span>Interactions</span>
            </div>
          </div>

          <div class="engagement-legend">
            <div
              v-for="item in engagementBreakdown"
              :key="item.label"
              class="engagement-item"
            >
              <div class="engagement-label">
                <span
                  class="legend-dot"
                  :style="{ background: item.color }"
                ></span>

                {{ item.label }}
              </div>

              <strong>{{ item.value }}</strong>
            </div>
          </div>
        </div>
      </article>
    </section>

    <!-- Top-performing content -->
    <section class="top-posts-card glass-panel">
      <div class="section-heading">
        <div>
          <h2>Top-performing content</h2>
          <p>Your most engaging posts during this period.</p>
        </div>

        <button class="view-all-button">
          View all
          <ArrowUpRight :size="15" />
        </button>
      </div>

      <div class="top-post-list">
        <div
          v-for="post in filteredTopPosts"
          :key="post.id"
          class="top-post-row"
        >
          <span class="post-rank">
            {{ post.rank }}
          </span>

          <div class="post-artwork" :class="post.color">
            <Camera
              v-if="post.platform === 'Instagram'"
              :size="19"
            />

            <Play v-else :size="19" />
          </div>

          <div class="top-post-details">
            <strong>{{ post.title }}</strong>
            <span>{{ post.platform }}</span>
          </div>

          <div class="top-post-stat">
            <span>Views</span>
            <strong>{{ post.views }}</strong>
          </div>

          <div class="top-post-stat">
            <span>Likes</span>
            <strong>{{ post.likes }}</strong>
          </div>

          <div class="top-post-stat">
            <span>Engagement</span>
            <strong class="engagement-rate">
              {{ post.engagement }}
            </strong>
          </div>

          <ArrowUpRight :size="17" class="post-arrow" />
        </div>

        <div
          v-if="filteredTopPosts.length === 0"
          class="empty-posts"
        >
          No posts available for this platform.
        </div>
      </div>
    </section>

    <!-- AI analytics suggestion -->
    <section class="analytics-insight glass-panel">
      <div class="insight-icon">
        <Sparkles :size="21" />
      </div>

      <div class="insight-copy">
        <span>ANALYTICS HIGHLIGHT</span>

        <h3>
          TikTok is currently driving your strongest reach.
        </h3>

        <p>
          Your TikTok content is reaching more people than Instagram.
          Consider experimenting with more short-form video content.
        </p>
      </div>

      <div class="insight-decoration">
        <TrendingUp :size="48" />
      </div>
    </section>

    <!-- Footer -->
    <footer class="analytics-footer">
      <span>SocialScope Analytics</span>
      <span>All figures are sample demonstration data.</span>
    </footer>

  </div>
</template>

<style scoped>
.analytics-page {
  max-width: 1600px;
  margin: 0 auto;
  padding: 34px 38px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  color: #e8eaf2;
}

.analytics-heading,
.analytics-controls,
.section-heading,
.metric-header,
.metric-bottom,
.growth-summary,
.platform-legend,
.engagement-item,
.top-post-row {
  display: flex;
  align-items: center;
}

.analytics-heading,
.section-heading,
.growth-summary {
  justify-content: space-between;
  gap: 15px;
}

.page-eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #969bb1;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.6px;
  margin-bottom: 11px;
}

.eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #a78bfa;
  box-shadow: 0 0 12px #a78bfa88;
}

.analytics-heading h1 {
  color: #f1f0fa;
  font-size: 29px;
  font-weight: 650;
  letter-spacing: -1px;
  margin: 0 0 8px;
}

.analytics-heading p,
.section-heading p {
  color: #969bb1;
  font-size: 12px;
  margin: 0;
}

.analytics-controls {
  gap: 10px;
}

.period-select {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  color: #a5abc0;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
}

.period-select select {
  max-width: 115px;
  color: #c9cbda;
  background: transparent;
  border: none;
  outline: none;
  font-size: 11px;
  cursor: pointer;
}

.period-select option {
  color: #e8eaf2;
  background: #202333;
}

.analytics-metrics {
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

.metric-card {
  padding: 19px;
}

.metric-header {
  justify-content: space-between;
  margin-bottom: 19px;
  color: #a0a5b9;
  font-size: 11px;
}

.metric-icon {
  display: grid;
  place-items: center;
  width: 37px;
  height: 37px;
  border-radius: 11px;
}

.metric-icon.blue {
  color: #78c8f4;
  background: rgba(88, 180, 240, 0.13);
}

.metric-icon.pink {
  color: #f29fcb;
  background: rgba(237, 124, 186, 0.13);
}

.metric-icon.purple {
  color: #b99cff;
  background: rgba(166, 130, 255, 0.14);
}

.metric-icon.orange {
  color: #efb47e;
  background: rgba(238, 163, 103, 0.13);
}

.metric-value {
  display: block;
  color: #f1f0fa;
  font-size: 26px;
  font-weight: 650;
  letter-spacing: -0.8px;
  margin-bottom: 12px;
}

.metric-bottom {
  flex-wrap: wrap;
  gap: 7px;
}

.metric-change,
.growth-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: #85d9b6;
  font-size: 10px;
  font-weight: 700;
}

.metric-change.negative {
  color: #ef9aab;
}

.metric-bottom > span:last-child {
  color: #777e96;
  font-size: 9px;
}

.metric-detail {
  color: #858ba0;
  font-size: 10px;
  margin: 12px 0 0;
}

.growth-card,
.comparison-card,
.engagement-card,
.top-posts-card {
  padding: 23px;
  min-width: 0;
}

.section-heading {
  margin-bottom: 20px;
}

.section-heading h2 {
  color: #eeedf7;
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 7px;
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
  cursor: pointer;
  transition: background 0.25s ease, transform 0.25s ease;
}

.icon-button:hover {
  transform: translateY(-2px);
}

.growth-summary {
  justify-content: flex-start;
  margin-bottom: 5px;
}

.growth-summary > div:first-child {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.growth-summary span {
  color: #9298ad;
  font-size: 10px;
}

.growth-summary strong {
  color: #f1f0fa;
  font-size: 24px;
  font-weight: 650;
}

.growth-badge {
  padding: 6px 9px;
  background: rgba(105, 210, 161, 0.1);
  border-radius: 7px;
}

.growth-chart {
  height: 300px;
  width: 100%;
}

.analytics-secondary-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 17px;
}

.heading-icon {
  color: #a996e7;
}

.platform-legend {
  gap: 18px;
  margin-bottom: 3px;
}

.platform-legend span,
.engagement-label {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #a4a9bb;
  font-size: 10px;
}

.legend-dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
}

.instagram-dot {
  background: #a78bfa;
}

.tiktok-dot {
  background: #54c6e8;
}

.comparison-chart {
  height: 255px;
  width: 100%;
}

.engagement-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.donut-container {
  position: relative;
  flex: 1;
  min-width: 140px;
}

.donut-chart {
  width: 100%;
  height: 220px;
}

.donut-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.donut-center strong {
  color: #f1f0fa;
  font-size: 22px;
}

.donut-center span {
  color: #9298ad;
  font-size: 9px;
}

.engagement-legend {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 17px;
  min-width: 110px;
}

.engagement-item {
  justify-content: space-between;
  gap: 8px;
}

.engagement-item strong {
  color: #e4e4ee;
  font-size: 10px;
  font-weight: 600;
}

.top-post-list {
  display: flex;
  flex-direction: column;
}

.top-post-row {
  gap: 15px;
  min-height: 77px;
  border-top: 1px solid rgba(255, 255, 255, 0.055);
  transition: background 0.25s ease, padding 0.25s ease;
}

.top-post-row:hover {
  padding-left: 7px;
  background: rgba(255, 255, 255, 0.025);
}

.empty-posts {
  padding: 28px 12px;
  text-align: center;
  color: #9298ad;
  font-size: 12px;
}

.post-rank {
  color: #8b91a7;
  font-size: 11px;
  font-weight: 700;
}

.post-artwork {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 11px;
}

.post-artwork.lavender {
  color: #9e8bd1;
  background: #c7b8e8;
}

.post-artwork.peach {
  color: #a76e60;
  background: #e8b8a9;
}

.post-artwork.blue {
  color: #527f9e;
  background: #b7d9e9;
}

.top-post-details {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.top-post-details strong {
  overflow: hidden;
  color: #e3e4ee;
  font-size: 11px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.top-post-details span,
.top-post-stat span {
  color: #858ba0;
  font-size: 9px;
}

.top-post-stat {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 65px;
}

.top-post-stat strong {
  color: #e2e3ed;
  font-size: 11px;
}

.top-post-stat .engagement-rate {
  color: #85d9b6;
}

.post-arrow {
  color: #9298ad;
}

.view-all-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #bba3fa;
  background: transparent;
  border: none;
  font-size: 10px;
  font-weight: 650;
  cursor: pointer;
  transition: transform 0.25s ease;
}

.view-all-button:hover {
  transform: translateX(3px);
}

.analytics-insight {
  display: flex;
  align-items: center;
  gap: 17px;
  padding: 21px 23px;
  overflow: hidden;
  background:
    radial-gradient(
      ellipse at 100% 50%,
      rgba(151, 115, 239, 0.15),
      transparent 55%
    ),
    linear-gradient(
      145deg,
      rgba(255, 255, 255, 0.055),
      rgba(255, 255, 255, 0.018)
    );
}

.insight-icon {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  flex-shrink: 0;
  color: #c3aaff;
  background: rgba(174, 140, 255, 0.15);
  border-radius: 13px;
}

.insight-copy {
  flex: 1;
}

.insight-copy > span {
  color: #bda9f8;
  font-size: 9px;
  font-weight: 750;
  letter-spacing: 1.2px;
}

.insight-copy h3 {
  color: #eeeef7;
  font-size: 14px;
  margin: 6px 0;
}

.insight-copy p {
  color: #969bb1;
  font-size: 10px;
  line-height: 1.6;
  margin: 0;
}

.insight-decoration {
  color: rgba(174, 140, 255, 0.2);
  padding: 10px;
}

.analytics-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #71778d;
  font-size: 10px;
  padding: 0 3px;
}

/* =========================================
   LIGHT MODE
========================================= */

:global(.app-shell.light-theme) .analytics-page {
  color: #172b4d;
}

:global(.app-shell.light-theme) .analytics-page h1,
:global(.app-shell.light-theme) .analytics-page h2,
:global(.app-shell.light-theme) .analytics-page h3,
:global(.app-shell.light-theme) .analytics-page strong {
  color: #172b4d;
}

:global(.app-shell.light-theme) .analytics-heading p,
:global(.app-shell.light-theme) .section-heading p,
:global(.app-shell.light-theme) .metric-detail,
:global(.app-shell.light-theme) .metric-header,
:global(.app-shell.light-theme) .metric-bottom > span:last-child,
:global(.app-shell.light-theme) .growth-summary span,
:global(.app-shell.light-theme) .platform-legend span,
:global(.app-shell.light-theme) .engagement-label,
:global(.app-shell.light-theme) .donut-center span,
:global(.app-shell.light-theme) .top-post-details span,
:global(.app-shell.light-theme) .top-post-stat span,
:global(.app-shell.light-theme) .analytics-footer,
:global(.app-shell.light-theme) .post-rank,
:global(.app-shell.light-theme) .page-eyebrow,
:global(.app-shell.light-theme) .empty-posts {
  color: #52647a;
}

:global(.app-shell.light-theme) .glass-panel {
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(102, 132, 158, 0.16);
  box-shadow: 0 12px 35px rgba(65, 93, 119, 0.08);
}

:global(.app-shell.light-theme) .analytics-insight {
  background:
    radial-gradient(
      ellipse at 100% 50%,
      rgba(151, 115, 239, 0.12),
      transparent 55%
    ),
    rgba(255, 255, 255, 0.82);
}

:global(.app-shell.light-theme) .period-select {
  color: #52647a;
  background: rgba(255, 255, 255, 0.8);
  border-color: rgba(75, 104, 130, 0.18);
}

:global(.app-shell.light-theme) .period-select select {
  color: #172b4d;
}

:global(.app-shell.light-theme) .period-select option {
  color: #172b4d;
  background: #ffffff;
}

:global(.app-shell.light-theme) .icon-button {
  color: #52647a;
  background: rgba(255, 255, 255, 0.7);
  border-color: rgba(75, 104, 130, 0.16);
}

:global(.app-shell.light-theme) .icon-button:hover {
  color: #172b4d;
  background: #ffffff;
}

:global(.app-shell.light-theme) .top-post-row {
  border-top-color: rgba(75, 104, 130, 0.13);
}

:global(.app-shell.light-theme) .top-post-row:hover {
  background: rgba(75, 104, 130, 0.04);
}

:global(.app-shell.light-theme) .view-all-button {
  color: #397fae;
}

/* =========================================
   RESPONSIVE DESIGN
========================================= */

@media (max-width: 1100px) {
  .analytics-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .analytics-secondary-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .analytics-page {
    padding: 25px 17px;
    gap: 18px;
  }

  .analytics-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .analytics-controls {
    width: 100%;
    flex-wrap: wrap;
  }

  .period-select {
    flex: 1;
    min-width: 0;
  }

  .period-select select {
    flex: 1;
    min-width: 0;
  }

  .analytics-metrics {
    gap: 10px;
  }

  .metric-card {
    padding: 14px;
  }

  .metric-value {
    font-size: 22px;
  }

  .growth-card,
  .comparison-card,
  .engagement-card,
  .top-posts-card {
    padding: 16px;
  }

  .engagement-content {
    flex-direction: column;
  }

  .donut-container {
    width: 100%;
  }

  .engagement-legend {
    width: 100%;
  }

  .top-post-row {
    gap: 9px;
  }

  .top-post-stat {
    min-width: 45px;
  }

  .top-post-stat span {
    font-size: 8px;
  }

  .top-post-stat strong {
    font-size: 9px;
  }

  .post-rank {
    display: none;
  }

  .insight-decoration {
    display: none;
  }

  .analytics-footer {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .analytics-page * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
