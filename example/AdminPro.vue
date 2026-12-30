<template>
  <view class="hx-root ap" :class="{ 'hx-dark': dark, 'ap-compact': compact }">
    <view class="ap-shell">
      <view class="ap-side" role="complementary" aria-label="运营中台侧栏">
        <view class="ap-brand">
          <view class="ap-logo" aria-hidden="true" />
          <view>
            <view class="ap-brand-name">Vuno <text class="ap-brand-light">Admin</text></view>
            <view class="ap-brand-sub">运营中台 · PRO</view>
          </view>
        </view>
        <view class="ap-workspace">
          <view class="ap-ws-mark" aria-hidden="true">华</view>
          <view class="ap-ws-text">
            <view>华年工作室</view>
            <text class="ap-ws-sub">运营组 · 华东</text>
          </view>
          <HnIcon class="ap-ws-caret" name="chevron-down" :size="14" />
        </view>
        <HnMenu
          class="ap-menu"
          label="运营中台导航"
          :items="navItems"
          :model-value="section"
          @update:model-value="go"
        />
        <view class="ap-side-foot">
          <view class="ap-side-goal">
            <view class="ap-side-goal-line">
              <text>本月目标</text><text>{{ goalPercent }}%</text>
            </view>
            <view class="ap-progress"><view class="ap-progress-fill" :style="{ width: Math.min(100, goalPercent) + '%' }" /></view>
            <text class="ap-side-goal-note">已成交 ¥{{ money(goalAmount) }} / ¥150,000</text>
          </view>
          <view class="ap-side-user">
            <HnAvatar name="林晓" :size="34" />
            <view>
              <view class="ap-side-user-name">林晓</view>
              <text class="ap-side-user-role">运营管理员</text>
            </view>
          </view>
          <HnButton class="ap-back" label="返回项目首页" @click="home" />
        </view>
      </view>

      <view class="ap-body">
        <view class="ap-top">
          <button class="ap-burger" aria-label="打开运营导航" @click="navOpen = true">
            <HnIcon name="menu" :size="18" />
          </button>
          <HnBreadcrumb class="ap-crumb" :items="['运营中台', meta.title]" @select="go('dashboard')" />
          <view class="ap-top-space" />
          <button
            class="ap-cmd"
            aria-label="搜索页面、订单或操作 Ctrl K，打开命令面板"
            @click="paletteOpen = true"
          >
            <HnIcon name="search" :size="15" />
            <text class="ap-cmd-text">搜索页面、订单或操作</text>
            <text class="ap-kbd">Ctrl K</text>
          </button>
          <view class="ap-notice-badge">
            <button
              class="ap-icon-btn ap-notice-btn"
              :aria-label="unread ? '查看通知，' + unread + ' 条未读' : '查看通知'"
              @click="noticeOpen = true"
            >
              <HnIcon name="bell" :size="16" />
              <text v-if="unread" class="ap-notice-count" aria-hidden="true">{{
                unread > 9 ? "9+" : unread
              }}</text>
            </button>
          </view>
          <button
            class="ap-icon-btn ap-theme"
            :aria-label="dark ? '切换为浅色模式' : '切换为深色模式'"
            :aria-pressed="dark"
            @click="dark = !dark"
          >
            <HnIcon :name="dark ? 'sun' : 'moon'" :size="16" />
          </button>
          <HnDropdown class="ap-user" label="林晓" :items="userMenu" @select="onUserMenu" />
        </view>

        <view class="ap-content" role="main">
          <view class="ap-head">
            <view>
              <view class="ap-eyebrow">{{ meta.eyebrow }}</view>
              <view class="ap-title" role="heading" aria-level="1">{{ meta.title }}</view>
              <text class="ap-sub">{{ meta.subtitle }}</text>
            </view>
            <view class="ap-head-actions">
              <HnButton
                v-if="section === 'dashboard' || section === 'orders'"
                class="ap-new-order"
                label="新建订单"
                primary
                @click="openCreate()"
              />
              <HnButton
                v-if="section === 'dashboard'"
                class="ap-export"
                label="导出报表"
                @click="exportReport"
              />
              <HnButton
                v-if="section === 'customers'"
                class="ap-export-customers"
                label="导出客户"
                @click="exportCustomers"
              />
              <HnButton
                v-if="section === 'campaigns'"
                class="ap-new-campaign"
                label="新建活动"
                primary
                @click="openCampaign"
              />
              <HnButton
                v-if="section === 'team'"
                class="ap-invite"
                label="复制邀请链接"
                @click="copyInviteLink"
              />
              <HnButton
                v-if="section === 'settings'"
                class="ap-save"
                label="保存设置"
                primary
                @click="savePrefs"
              />
            </view>
          </view>

          <HnAlert
            v-if="storageNotice"
            class="ap-storage-alert"
            kind="error"
            closable
            title="已恢复初始演示数据"
            message="已保存的演示数据不可读，本次已载入初始样本；后续操作会重新写入当前浏览器。"
            @close="storageNotice = false"
          />
          <HnAlert
            v-if="inviteCopyFailed && section === 'team'"
            class="ap-invite-fallback"
            kind="info"
            title="未能写入剪贴板"
            :message="'请手动选择并复制本地演示链接：' + inviteLink"
            closable
            @close="inviteCopyFailed = false"
          />

          <!-- 工作台 -->
          <template v-if="section === 'dashboard'">
            <view class="ap-kpis">
              <button
                v-for="k in kpis"
                :key="k.key"
                class="ap-kpi"
                :class="'ap-kpi-' + k.key"
                @click="go(k.target, k.choice)"
              >
                <view class="ap-kpi-stat">
                  <HnStatistic
                    :label="k.label"
                    :value="k.value"
                    :trend="k.trend"
                    :description="k.note"
                  />
                </view>
                <view class="ap-kpi-glyph" aria-hidden="true"
                  ><HnIcon :name="k.icon" :size="18"
                /></view>
                <view class="ap-spark" aria-hidden="true">
                  <view
                    v-for="(v, i) in k.bars"
                    :key="i"
                    :style="{ height: v + '%' }"
                    :class="'ap-spark-bar ap-spark-' + k.key"
                  />
                </view>
              </button>
            </view>

            <view class="ap-grid ap-grid-main">
              <view class="hx-card ap-card ap-trend">
                <view class="ap-card-head">
                  <view>
                    <view class="ap-card-title">近 7 天成交趋势</view>
                    <text class="ap-muted">已支付订单，按日汇总</text>
                  </view>
                  <HnSegmented
                    class="ap-trend-mode"
                    label="趋势指标"
                    v-model="trendMode"
                    :options="['成交额', '订单量']"
                  />
                </view>
                <view class="ap-chart">
                  <view v-for="b in trendBars" :key="b.label" class="ap-column">
                    <text class="ap-column-value">{{ b.display }}</text>
                    <view class="ap-column-track">
                      <view class="ap-column-bar" :style="{ height: b.height + '%' }" />
                    </view>
                    <text class="ap-column-label">{{ b.label }}</text>
                  </view>
                </view>
                <view class="ap-trend-foot">
                  <text class="ap-muted">7 日合计 · 日均 {{ trendAverage }}</text>
                  <text class="ap-trend-sum">{{ trendSummary }}</text>
                </view>
              </view>

              <view class="hx-card ap-card ap-channels">
                <view class="ap-card-head">
                  <view class="ap-card-title">渠道贡献</view>
                  <text class="ap-muted">按成交金额</text>
                </view>
                <view class="ap-channel-list">
                  <view v-for="(c, i) in channelStats" :key="c.name" class="ap-channel">
                    <view class="ap-channel-line">
                      <text class="ap-channel-name">{{ c.name }}</text>
                      <text class="ap-channel-value">{{ c.share }}% · ¥{{ money(c.value) }}</text>
                    </view>
                    <view class="ap-channel-bar">
                      <view :style="{ width: c.share + '%' }" :class="'ap-channel-fill ap-channel-' + i" />
                    </view>
                  </view>
                </view>
                <view class="ap-goal">
                  <HnProgress circle label="月目标" :value="goalPercent" />
                  <view>
                    <view class="ap-goal-title">本月成交 ¥{{ money(goalAmount) }}</view>
                    <text class="ap-muted">目标 ¥150,000 · 还差 ¥{{ money(Math.max(0, 150000 - goalAmount)) }}</text>
                  </view>
                </view>
              </view>
            </view>

            <view class="ap-grid ap-grid-bottom">
              <view class="hx-card ap-card ap-recent">
                <view class="ap-card-head">
                  <view>
                    <view class="ap-card-title">最近订单</view>
                    <text class="ap-muted">最新 4 笔 · 点击查看详情</text>
                  </view>
                  <button class="hx-inline ap-all-orders" @click="go('orders')">全部订单 →</button>
                </view>
                <HnTable
                  label="最近订单"
                  :columns="recentColumns"
                  :rows="recentRows"
                  @select="openOrder"
                />
              </view>

              <view class="hx-card ap-card ap-sidecards">
                <view class="ap-card-title">今日待办</view>
                <HnCheckbox
                  class="ap-todo"
                  label="今日待办"
                  :options="todoOptions"
                  v-model="doneTodos"
                  :hint="'已完成 ' + doneTodos.length + '/' + todoOptions.length + ' 项'"
                />
                <view class="ap-rule" />
                <view class="ap-card-title">团队动态</view>
                <HnTimeline :items="activitySeed" />
              </view>
            </view>
          </template>

          <!-- 订单中心 -->
          <view v-if="section === 'orders'" class="ap-section ap-orders">
            <view class="hx-card ap-card ap-filters">
              <HnInput
                class="ap-order-search"
                label="搜索订单"
                v-model="orderQuery"
                placeholder="客户、订单号或商品"
              />
              <HnSelect
                class="ap-order-status"
                label="订单状态"
                v-model="orderStatus"
                :options="['全部', ...orderStatuses]"
              />
              <HnSelect
                class="ap-order-channel"
                label="渠道"
                v-model="orderChannel"
                :options="['全部', ...orderChannels]"
              />
              <HnButton class="ap-reset-orders" label="重置" :disabled="!orderFilterDirty" @click="resetOrderFilters" />
            </view>

            <view class="hx-card ap-card ap-order-table">
              <view class="ap-card-head">
                <view>
                  <view class="ap-card-title">
                    订单列表 <text class="ap-count">{{ filteredOrders.length }}</text>
                  </view>
                  <text class="ap-muted">本页 {{ pagedOrders.length }} 项 · 勾选后可以批量发货</text>
                </view>
                <view class="ap-batch">
                  <text v-if="selectedOrders.length" class="ap-selected">已选 {{ selectedOrders.length }} 单</text>
                  <HnButton
                    v-if="selectedOrders.length"
                    class="ap-clear-selection"
                    label="清空"
                    @click="clearSelection"
                  />
                  <HnButton
                    class="ap-batch-ship"
                    :label="selectedPending ? '批量发货（' + selectedPending + '）' : '批量发货'"
                    primary
                    :disabled="!selectedPending"
                    @click="batchShip"
                  />
                  <HnButton class="ap-export-orders" label="导出" @click="exportOrders" />
                </view>
              </view>
              <view v-if="!filteredOrders.length" class="ap-empty ap-order-empty">
                <view class="ap-empty-glyph"><HnIcon name="inbox" :size="24" /></view>
                <view class="ap-empty-title">没有匹配的订单</view>
                <text class="ap-muted">换一个关键词，或重置状态与渠道筛选后再试。</text>
                <view class="ap-empty-actions">
                  <HnButton label="重置筛选" @click="resetOrderFilters" />
                </view>
              </view>
              <HnTable
                v-else
                label="订单列表"
                :columns="orderColumns"
                :rows="pagedRows"
                selectable
                :checked-ids="selectedOrders"
                @update:checked-ids="chooseOrders"
                @select="openOrder"
              />
              <HnPagination
                v-if="filteredOrders.length"
                class="ap-order-pager"
                v-model="orderPage"
                v-model:page-size="orderPageSize"
                :total="filteredOrders.length"
                :sizes="[8, 12, 16]"
              />
            </view>
          </view>

          <!-- 客户管理 -->
          <view v-if="section === 'customers'" class="ap-section ap-customers">
            <view class="hx-card ap-card ap-filters">
              <HnInput
                class="ap-customer-search"
                label="搜索客户"
                v-model="customerQuery"
                placeholder="客户、联系人、城市或标签"
              />
              <HnSelect
                class="ap-customer-tier"
                label="客户等级"
                v-model="customerTier"
                :options="customerTiers"
              />
              <HnButton
                class="ap-reset-customers"
                label="重置"
                :disabled="!customerQuery && customerTier === '全部'"
                @click="resetCustomers"
              />
            </view>
            <view v-if="!filteredCustomers.length" class="ap-empty ap-customer-empty">
              <view class="ap-empty-glyph"><HnIcon name="users" :size="24" /></view>
              <view class="ap-empty-title">没有匹配的客户</view>
              <text class="ap-muted">试试更换客户名称、联系人、城市或标签，或重置等级筛选。</text>
              <view class="ap-empty-actions">
                <HnButton label="重置筛选" @click="resetCustomers" />
              </view>
            </view>
            <view v-else class="ap-customer-grid">
              <button
                v-for="c in pagedCustomers"
                :key="c.id"
                class="hx-card ap-cust"
                @click="openCustomer(c.id)"
              >
                <view class="ap-cust-head">
                  <HnAvatar :name="c.contact" :size="40" />
                  <view class="ap-cust-who">
                    <view class="ap-cust-name">{{ c.name }}</view>
                    <text class="ap-muted">{{ c.contact }} · {{ c.city }}</text>
                  </view>
                  <text class="ap-tier" :class="'ap-tier-' + tierTone(c.tier)">{{ c.tier }}</text>
                </view>
                <view class="ap-cust-stats">
                  <view>
                    <text class="ap-muted">累计消费</text>
                    <view class="ap-cust-num">¥{{ money(c.total) }}</view>
                  </view>
                  <view>
                    <text class="ap-muted">订单数</text>
                    <view class="ap-cust-num">{{ c.count }}</view>
                  </view>
                </view>
                <view class="ap-cust-foot">
                  <view class="ap-chips">
                    <text v-for="t in c.tags" :key="t" class="ap-chip">{{ t }}</text>
                  </view>
                  <text class="ap-muted">{{ c.lastActive }}</text>
                </view>
                <view class="ap-cust-health">
                  <HnProgress label="客户健康度" :value="c.health" />
                </view>
              </button>
            </view>
            <HnPagination
              v-if="filteredCustomers.length > customerPageSize"
              class="ap-customer-pager"
              v-model="customerPage"
              :total="filteredCustomers.length"
              :page-size="customerPageSize"
            />
          </view>

          <!-- 营销活动 -->
          <view v-if="section === 'campaigns'" class="ap-section ap-campaigns">
            <view class="ap-campaign-toolbar">
              <HnSegmented
                label="活动状态"
                v-model="campaignStatus"
                :options="['全部', '进行中', '待开始', '已结束']"
              />
              <text class="ap-muted">共 {{ filteredCampaigns.length }} 个活动</text>
            </view>
            <view v-if="!filteredCampaigns.length" class="ap-empty ap-campaign-empty">
              <view class="ap-empty-glyph"><HnIcon name="megaphone" :size="24" /></view>
              <view class="ap-empty-title">该状态下暂无活动</view>
              <text class="ap-muted">可以查看全部活动，或新建一个营销活动开始投放。</text>
              <view class="ap-empty-actions">
                <HnButton label="查看全部" @click="campaignStatus = '全部'" />
                <HnButton label="新建活动" primary @click="openCampaign" />
              </view>
            </view>
            <view v-else class="ap-campaign-grid">
              <view v-for="c in filteredCampaigns" :key="c.id" class="hx-card ap-card ap-campaign">
                <view class="ap-campaign-head">
                  <view>
                    <view class="ap-card-title">{{ c.name }}</view>
                    <text class="ap-muted">{{ c.id }} · {{ c.channel }} · {{ c.period }}</text>
                  </view>
                  <HnTag :label="c.status" :kind="campaignKind(c.status)" />
                </view>
                <HnProgress :label="'预算执行'" :value="budgetPercent(c)" />
                <view class="ap-campaign-stats">
                  <view><text class="ap-muted">预算</text><view class="ap-campaign-num">¥{{ money(c.budget) }}</view></view>
                  <view><text class="ap-muted">成交</text><view class="ap-campaign-num">¥{{ money(c.revenue) }}</view></view>
                  <view><text class="ap-muted">线索</text><view class="ap-campaign-num">{{ c.leads }}</view></view>
                  <view><text class="ap-muted">ROI</text><view class="ap-campaign-num">{{ roi(c) }}</view></view>
                </view>
                <view class="ap-campaign-foot">
                  <text class="ap-muted">已消耗 ¥{{ money(c.spent) }}</text>
                  <HnButton
                    class="ap-campaign-detail"
                    label="查看数据"
                    @click="say('「' + c.name + '」带来 ' + c.leads + ' 条线索（演示）')"
                  />
                </view>
              </view>
            </view>
          </view>

          <!-- 团队与权限 -->
          <view v-if="section === 'team'" class="ap-section ap-team">
            <view class="hx-card ap-card ap-dept">
              <view class="ap-card-title">组织架构</view>
              <HnTree
                label="部门"
                :nodes="deptNodes"
                :model-value="dept"
                single
                @update:model-value="chooseDept"
              />
              <text class="ap-muted">选择部门，右侧团队成员会同步筛选。</text>
            </view>
            <view class="hx-card ap-card ap-members">
              <view class="ap-card-head">
                <view>
                  <view class="ap-card-title">团队成员</view>
                  <text class="ap-muted">{{ visibleMembers.length }} 人 · {{ activeCount }} 人在岗</text>
                </view>
              </view>
              <view class="ap-member-list">
                <button
                  v-for="m in visibleMembers"
                  :key="m.key"
                  class="ap-member"
                  :class="{ 'ap-member-active': m.key === memberKey }"
                  :aria-pressed="m.key === memberKey"
                  @click="memberKey = m.key"
                >
                  <HnAvatar :name="m.name" :size="36" />
                  <view class="ap-member-text">
                    <view class="ap-member-name">
                      {{ m.name }}<text v-if="!m.active" class="ap-off">离线</text>
                    </view>
                    <text class="ap-muted">{{ m.role }} · {{ deptLabel[m.dept] }}</text>
                  </view>
                  <view class="ap-presence" :class="{ 'ap-on': m.active }" />
                </button>
              </view>
            </view>
            <view class="hx-card ap-card ap-perms">
              <view class="ap-card-head">
                <view>
                  <view class="ap-card-title">权限配置 · {{ activeMember.name }}</view>
                  <text class="ap-muted">{{ activeMember.role }}</text>
                </view>
                <HnSwitch label="在岗" v-model="activeMember.active" />
              </view>
              <HnCheckbox
                class="ap-perm-check"
                label="可用权限"
                :options="permissionOptions"
                v-model="activeMember.grants"
                hint="勾选后立即生效，并保存在当前浏览器。"
              />
              <HnAuth :grants="activeMember.grants" :requires="['系统设置']">
                <view class="ap-remove">
                  <HnButton
                    class="ap-remove-member"
                    label="移除成员"
                    @click="say('已移除 ' + activeMember.name + '（演示）', 'info')"
                  />
                </view>
              </HnAuth>
              <HnAlert
                v-if="!activeMember.grants.includes('系统设置')"
                kind="info"
                title="权限提示"
                message="移除成员需要「系统设置」权限；可在上方权限中勾选后重试。"
              />
            </view>
          </view>

          <!-- 系统设置 -->
          <view v-if="section === 'settings'" class="ap-section ap-settings">
            <view class="ap-settings-grid">
              <view class="hx-card ap-card ap-set-card">
                <view class="ap-set-head">
                  <view class="ap-card-title">外观</view>
                  <text class="ap-muted">深色模式同时影响整页、抽屉与弹层；紧凑模式会收紧卡片与表格间距。</text>
                </view>
                <view class="ap-set-rows">
                  <HnSwitch class="ap-dark-switch" label="深色模式" v-model="dark" />
                  <HnSwitch class="ap-compact-switch" label="紧凑模式" v-model="compact" />
                </view>
              </view>
              <view class="hx-card ap-card ap-set-card">
                <view class="ap-set-head">
                  <view class="ap-card-title">通知</view>
                  <text class="ap-muted">选择需要接收的运营提醒类型，设置保存在当前浏览器。</text>
                </view>
                <view class="ap-set-rows">
                  <HnSwitch class="ap-switch-order" label="订单提醒" v-model="notifyOrder" />
                  <HnSwitch class="ap-switch-weekly" label="每周运营摘要" v-model="notifyWeekly" />
                  <HnSwitch class="ap-switch-stock" label="库存预警" v-model="notifyStock" />
                </view>
              </view>
              <view class="hx-card ap-card ap-set-card">
                <view class="ap-set-head">
                  <view class="ap-card-title">数据与偏好</view>
                  <text class="ap-muted">设置工作台的默认指标，以及订单列表的每页条数。</text>
                </view>
                <HnSegmented
                  label="工作台默认指标"
                  v-model="trendMode"
                  :options="['成交额', '订单量']"
                />
                <HnSlider
                  class="ap-page-size"
                  label="订单每页条数"
                  :model-value="orderPageSize"
                  :min="4"
                  :max="16"
                  :step="4"
                  :ticks="[4, 8, 12, 16]"
                  @update:model-value="setOrderPageSize"
                />
                <view class="ap-setting-actions">
                  <HnButton class="ap-save-settings" label="保存设置" @click="savePrefs" />
                  <HnButton class="ap-reset-settings" label="恢复默认" @click="resetPrefs" />
                </view>
              </view>
              <view class="hx-card ap-card ap-set-card ap-set-danger">
                <view class="ap-set-head">
                  <view class="ap-card-title">本地演示数据</view>
                  <text class="ap-muted"
                    >订单、活动、团队权限、通知与待办只保存在当前浏览器，不会上传到账号或服务器。刷新后仍保留，可随时重置。</text
                  >
                </view>
                <view class="ap-setting-actions">
                  <HnButton
                    class="ap-reset-demo"
                    label="重置演示数据"
                    @click="resetDemoOpen = true"
                  />
                </view>
              </view>
            </view>
            <HnAlert
              class="ap-storage-note"
              kind="info"
              title="数据保存在当前浏览器"
              message="此页面为本地演示，不连接后端；重置演示数据会恢复初始 40 条订单与示例内容，且不可撤销。"
            />
          </view>

          <view class="ap-foot">
            <HnIcon name="info" :size="13" />
            <text>本地演示数据仅保存在当前浏览器，可在系统设置中重置。</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 移动导航 -->
    <HnDrawer v-model="navOpen" title="运营中台" side="left">
      <view class="ap-drawer-brand">
        <view class="ap-logo" aria-hidden="true" />
        <view class="ap-brand-name">Vuno <text class="ap-brand-light">Admin</text></view>
      </view>
      <HnMenu
        label="运营中台导航（移动）"
        :items="navItems"
        :model-value="section"
        @update:model-value="chooseSection"
      />
      <view class="ap-drawer-foot">
        <text class="ap-muted">本地演示 · 数据保存在此浏览器</text>
        <HnButton class="ap-back" label="返回项目首页" @click="home" />
      </view>
    </HnDrawer>

    <!-- 通知中心 -->
    <HnDrawer v-model="noticeOpen" title="通知中心" side="right">
      <view class="ap-notice-head">
        <text class="ap-muted">未读 {{ unread }} 条</text>
        <HnButton class="ap-read-all" label="全部标为已读" :disabled="!unread" @click="readAllNotices" />
      </view>
      <view
        v-for="n in notices"
        :key="n.key"
        class="ap-notice"
        :class="{ 'ap-notice-unread': !n.read }"
      >
        <view class="ap-notice-top">
          <view class="ap-notice-title">{{ n.title }}</view>
          <text class="ap-muted">{{ n.time }}</text>
        </view>
        <text class="ap-notice-detail">{{ n.detail }}</text>
        <HnButton class="ap-notice-go" label="查看" @click="openNotice(n)" />
      </view>
    </HnDrawer>

    <!-- 订单详情 -->
    <HnDrawer
      v-model="detailOpen"
      :title="detailOrder ? '订单 ' + detailOrder.id : '订单详情'"
      side="right"
    >
      <template v-if="detailOrder">
        <view class="ap-detail-head">
          <view>
            <view class="ap-detail-title">{{ detailOrder.customer }}</view>
            <text class="ap-muted">{{ detailOrder.contact }} · {{ detailOrder.product }}</text>
          </view>
          <text class="ap-status" :class="'ap-status-' + statusTone(detailOrder.status)">
            {{ detailOrder.status }}
          </text>
        </view>
        <HnSteps
          v-if="detailOrder.status !== '已退款'"
          :items="['待付款', '待发货', '已发货', '已完成']"
          :current="stepIndex(detailOrder.status)"
        />
        <HnAlert
          v-else
          kind="info"
          title="已退款"
          message="退款已完成，该订单不再进入履约流程。"
        />
        <HnDescriptions :items="detailFields(detailOrder)" :columns="2" />
        <view class="ap-detail-block">
          <view class="ap-card-title">订单动态</view>
          <HnTimeline :items="logFor(detailOrder)" />
        </view>
        <view class="ap-detail-actions">
          <HnButton
            v-if="nextStatus(detailOrder.status)"
            class="ap-advance"
            primary
            :label="'推进为「' + nextStatus(detailOrder.status) + '」'"
            @click="advanceCurrent"
          />
          <HnButton class="ap-close-detail" label="关闭" @click="detailOpen = false" />
        </view>
      </template>
    </HnDrawer>

    <!-- 客户详情 -->
    <HnDrawer
      v-model="customerOpen"
      :title="(customerActive?.name || '客户') + ' · 客户详情'"
      side="right"
    >
      <template v-if="customerActive">
        <view class="ap-detail-head">
          <view class="ap-detail-title">{{ customerActive.name }}</view>
          <text class="ap-tier" :class="'ap-tier-' + tierTone(customerActive.tier)">
            {{ customerActive.tier }}
          </text>
        </view>
        <text class="ap-muted">{{ customerActive.contact }} · {{ customerActive.city }} · {{ customerActive.lastActive }}</text>
        <HnDescriptions
          :items="[
            { label: '客户编号', value: customerActive.id },
            { label: '订单数', value: customerActive.count + ' 笔' },
            { label: '累计消费', value: '¥' + money(customerActive.total) },
            { label: '客户标签', value: customerActive.tags.join('、') },
          ]"
          :columns="2"
        />
        <view class="ap-detail-block">
          <view class="ap-card-title">客户健康度</view>
          <HnProgress label="健康度" :value="customerActive.health" />
        </view>
        <view class="ap-detail-block">
          <view class="ap-card-title">互动轨迹</view>
          <HnTimeline :items="customerEvents" />
        </view>
        <view class="ap-detail-actions">
          <HnButton
            class="ap-cust-order"
            primary
            label="为该客户新建订单"
            @click="newOrderForCustomer(customerActive.name)"
          />
          <HnButton label="关闭" @click="customerOpen = false" />
        </view>
      </template>
    </HnDrawer>

    <!-- 新建订单 -->
    <HnDialog
      v-model="createOpen"
      title="新建订单"
      :confirm-disabled="!canCreate"
      @confirm="submitCreate"
    >
      <view class="ap-form">
        <HnInput
          class="ap-new-customer"
          label="客户名称"
          v-model="draft.customer"
          placeholder="例如：山间工作室"
          required
        />
        <HnInput
          class="ap-new-product"
          label="商品"
          v-model="draft.product"
          placeholder="例如：山野手账礼盒"
          required
        />
        <HnSelect class="ap-new-channel" label="渠道" v-model="draft.channel" :options="orderChannels" />
        <HnInputNumber
          class="ap-new-amount"
          label="订单金额（元）"
          v-model="draft.amount"
          :min="1"
          :max="99999"
          :step="100"
        />
        <HnAlert kind="info" title="本地演示" message="订单会保存在当前浏览器；可在系统设置中重置演示数据。" />
      </view>
    </HnDialog>

    <!-- 新建活动 -->
    <HnDialog
      v-model="campaignDialogOpen"
      title="新建营销活动"
      :confirm-disabled="!canAddCampaign"
      @confirm="addCampaign"
    >
      <view class="ap-form">
        <HnInput
          class="ap-new-campaign-name"
          label="活动名称"
          v-model="campaignDraft.name"
          placeholder="例如：新年焕新季"
          required
        />
        <HnSelect
          class="ap-new-campaign-channel"
          label="投放渠道"
          v-model="campaignDraft.channel"
          :options="['官网', '小程序', '门店', '全渠道']"
        />
        <HnInputNumber
          class="ap-new-campaign-budget"
          label="预算（元）"
          v-model="campaignDraft.budget"
          :min="100"
          :max="100000"
          :step="500"
        />
        <HnAlert kind="info" title="本地演示" message="活动会保存在当前浏览器；可在系统设置中重置演示数据。" />
      </view>
    </HnDialog>

    <!-- 重置演示数据 -->
    <HnDialog v-model="resetDemoOpen" title="重置演示数据" @confirm="confirmResetDemo">
      <text>将恢复初始 40 条订单、4 个营销活动、团队权限、通知与待办，并清除当前浏览器保存的演示更改。此操作不可撤销。</text>
    </HnDialog>

    <HnCommandPalette
      v-model="paletteOpen"
      :items="paletteItems"
      placeholder="搜索页面、订单或操作…"
      empty-text="没有匹配的页面或操作"
      @select="runCommand"
    />
    <HnToast v-model="message" :kind="toastKind" />
  </view>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
/* imports */
import { home } from "./navigation";
import { downloadCsv } from "./admin-pro-export";
import {
  activitySeed,
  customerTiers,
  deptNodes,
  money,
  compactMoney,
  navItems,
  nextStatus,
  orderChannels,
  orderStatuses,
  pageMeta,
  permissionOptions,
  today,
  todoOptions,
  useAdminPro,
  type Campaign,
  type Customer,
  type Order,
  type OrderStatus,
  type SectionKey,
} from "./admin-pro-model";

const {
  section,
  orders,
  selectedOrders,
  orderQuery,
  orderStatus,
  orderChannel,
  orderPage,
  orderPageSize,
  detailOpen,
  detailOrder,
  createOpen,
  draft,
  canCreate,
  message,
  toastKind,
  say,
  filteredOrders,
  pagedOrders,
  pagedRows,
  recentRows,
  orderColumns,
  selectedPending,
  resetOrderFilters,
  openOrder,
  advanceCurrent,
  batchShip,
  openCreate,
  submitCreate,
  customerQuery,
  customerTier,
  customerPage,
  customerPageSize,
  customerOpen,
  customerActive,
  filteredCustomers,
  pagedCustomers,
  openCustomer,
  customerEvents,
  campaigns,
  campaignStatus,
  filteredCampaigns,
  campaignDialogOpen,
  campaignDraft,
  canAddCampaign,
  openCampaign,
  addCampaign,
  budgetPercent,
  dept,
  team,
  memberKey,
  activeMember,
  visibleMembers,
  chooseDept,
  notices,
  noticeOpen,
  unread,
  openNotice,
  readAllNotices,
  dark,
  compact,
  notifyOrder,
  notifyWeekly,
  notifyStock,
  resetPrefs,
  savePrefs,
  resetDemoData,
  storageNotice,
  doneTodos,
  trendMode,
} = useAdminPro();
import { customers, channels } from "./admin-pro-model";

const navOpen = ref(false);
const paletteOpen = ref(false);
const resetDemoOpen = ref(false);
const inviteLink = ref("");
const inviteCopyFailed = ref(false);
const meta = computed(() => pageMeta[section.value]);
const userMenu = [
  { key: "profile", label: "个人资料" },
  { key: "team", label: "团队与权限" },
  { key: "logout", label: "退出演示" },
];
const deptLabel: Record<string, string> = { ops: "运营组", design: "设计组", content: "内容组", tech: "技术组" };
const activeCount = computed(() => team.value.filter((m) => m.active).length);

const todayAmount = computed(() =>
  orders.value.filter((o) => o.date === today && o.status !== "已退款").reduce((n, o) => n + o.amount, 0),
);
const goalAmount = computed(() =>
  orders.value.filter((o) => o.status !== "已退款").reduce((n, o) => n + o.amount, 0),
);
const goalPercent = computed(() => Math.min(100, Math.round((goalAmount.value / 150000) * 100)));
const pendingShip = computed(() => orders.value.filter((o) => o.status === "待发货").length);
const activeCustomers = computed(() => customers.filter((c) => c.health >= 70).length);
const monthDeals = computed(
  () => orders.value.filter((o) => ["待发货", "已发货", "已完成"].includes(o.status)).length,
);
const kpis = computed(() => [
  { key: "revenue", label: "今日成交额（元）", value: todayAmount.value, trend: 12.4, note: "较昨日同期", target: "orders" as SectionKey, choice: "全部", icon: "wallet" as const, bars: [42, 58, 51, 70, 62, 84, 94] },
  { key: "pending", label: "待发货订单", value: pendingShip.value, note: "等待仓库处理", target: "orders" as SectionKey, choice: "待发货", icon: "truck" as const, bars: [82, 65, 72, 55, 60, 46, 38] },
  { key: "month", label: "本月成交订单", value: monthDeals.value, trend: 8.6, note: "较上月同期", target: "orders" as SectionKey, choice: "全部", icon: "receipt" as const, bars: [50, 58, 63, 67, 75, 83, 88] },
  { key: "customers", label: "活跃客户", value: activeCustomers.value, trend: 6.2, note: "近 30 天有成交", target: "customers" as SectionKey, choice: "全部", icon: "user-check" as const, bars: [41, 47, 54, 58, 66, 71, 78] },
]);

const trendDays = ["2026-12-18", "2026-12-19", "2026-12-20", "2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24"];
const trendBars = computed(() => {
  const amounts = trendDays.map((d) =>
    orders.value.filter((o) => o.date === d && o.status !== "已退款").reduce((n, o) => n + o.amount, 0),
  );
  const counts = trendDays.map((d) => orders.value.filter((o) => o.date === d).length);
  const values = trendMode.value === "成交额" ? amounts : counts;
  const max = Math.max(1, ...values);
  return trendDays.map((d, i) => ({
    label: d.slice(5),
    raw: values[i],
    display: trendMode.value === "成交额" ? compactMoney(values[i]) : values[i] + " 单",
    height: Math.max(8, Math.round((values[i] / max) * 100)),
  }));
});
const trendSummary = computed(() => {
  const total = trendBars.value.reduce((n, b) => n + b.raw, 0);
  return trendMode.value === "成交额" ? "¥" + money(total) : total + " 单";
});
const trendAverage = computed(() => {
  const total = trendBars.value.reduce((n, b) => n + b.raw, 0);
  return trendMode.value === "成交额"
    ? "¥" + money(Math.round(total / 7))
    : (total / 7).toFixed(1) + " 单";
});
const channelStats = computed(() => {
  const rows = channels.map((name) => ({
    name,
    value: orders.value.filter((o) => o.channel === name && o.status !== "已退款").reduce((n, o) => n + o.amount, 0),
  }));
  const total = rows.reduce((n, r) => n + r.value, 0) || 1;
  return rows.map((r) => ({ ...r, share: Math.round((r.value / total) * 100) }));
});
const recentColumns = [
  { key: "customer", label: "客户" },
  { key: "number", label: "订单号" },
  { key: "amount", label: "金额" },
  { key: "status", label: "状态" },
];
const orderFilterDirty = computed(
  () => !!orderQuery.value || orderStatus.value !== "全部" || orderChannel.value !== "全部",
);

const statusTone = (status: OrderStatus) =>
  ({ 待付款: "warn", 待发货: "info", 已发货: "accent", 已完成: "success", 已退款: "muted" })[status];
const tierTone = (tier: string) => ({ 黑金: "black", 金卡: "gold", 银卡: "silver", 普通: "plain" })[tier] || "plain";
const campaignKind = (status: Campaign["status"]) => (status === "进行中" ? "success" : status === "已结束" ? "info" : undefined);
const stepIndex = (status: OrderStatus) => Math.max(0, ["待付款", "待发货", "已发货", "已完成"].indexOf(status));
function detailFields(o: Order) {
  return [
    { label: "订单编号", value: o.id },
    { label: "客户", value: o.customer },
    { label: "联系人", value: o.contact },
    { label: "商品", value: o.product },
    { label: "数量", value: o.qty + " 件" },
    { label: "渠道", value: o.channel },
    { label: "下单时间", value: o.date + " " + o.time },
    { label: "实付金额", value: "¥" + money(o.amount) },
  ];
}
function logFor(o: Order) {
  const logs = [{ key: "created", title: "订单已创建", time: o.date.slice(5) + " " + o.time }];
  if (o.status !== "待付款") logs.push({ key: "paid", title: "买家已付款", time: "支付成功" });
  if (o.status === "已发货" || o.status === "已完成") logs.push({ key: "ship", title: "仓库已发货", time: "已出库" });
  if (o.status === "已完成") logs.push({ key: "done", title: "买家已确认收货", time: "交易完成" });
  if (o.status === "已退款") logs.push({ key: "refund", title: "退款已完成", time: "已退回原支付渠道" });
  return logs.reverse();
}
function roi(c: Campaign) {
  return c.spent ? (c.revenue / c.spent).toFixed(1) : "—";
}

// VUNO-UX-222：本地演示链接只指向当前文档的运营中台示例，不携带邀请参数，也不发送任何请求或邀请。
function demoInviteLink() {
  if (typeof location === "undefined") return "";
  return location.origin + location.pathname + "#/admin-pro";
}
// #ifdef H5
function copyInviteViaSelection(text: string) {
  if (typeof document === "undefined" || typeof document.execCommand !== "function") return false;
  const previous = document.activeElement as HTMLElement | null;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "-1000px";
  area.style.opacity = "0";
  document.body.appendChild(area);
  try {
    area.select();
    area.setSelectionRange(0, text.length);
    return document.execCommand("copy") === true;
  } catch {
    return false;
  } finally {
    area.remove();
    previous?.focus?.();
  }
}
// #endif
async function copyInviteLink() {
  const link = demoInviteLink();
  inviteLink.value = link;
  inviteCopyFailed.value = false;
  if (!link) {
    inviteCopyFailed.value = true;
    say("当前环境无法生成演示链接，请在浏览器中打开运营中台", "error");
    return;
  }
  // #ifdef H5
  if (typeof navigator !== "undefined" && typeof navigator.clipboard?.writeText === "function") {
    try {
      await navigator.clipboard.writeText(link);
      say("已复制本地演示链接（仅本机演示，不会发送邀请）");
      return;
    } catch {
      /* 剪贴板权限被拒绝或不可用：继续尝试选区复制；仍失败则给出可手选的链接。 */
    }
  }
  if (copyInviteViaSelection(link)) {
    say("已复制本地演示链接（仅本机演示，不会发送邀请）");
    return;
  }
  // #endif
  inviteCopyFailed.value = true;
  say("复制失败：请手动复制下方显示的本地演示链接", "error");
}

function reportExport(ok: boolean, success: string) {
  say(ok ? success : "当前端不支持文件下载，请在浏览器端导出", ok ? "success" : "info");
}
function exportOrders() {
  const rows = filteredOrders.value.map((o) => [
    o.id,
    o.customer,
    o.contact,
    o.product,
    o.qty,
    o.amount,
    o.status,
    o.channel,
    o.date,
    o.time,
  ]);
  const ok = downloadCsv(
    `vunojs-orders-${today}.csv`,
    ["订单号", "客户", "联系人", "商品", "数量", "金额（元）", "状态", "渠道", "下单日期", "下单时间"],
    rows,
  );
  reportExport(ok, `已导出 ${rows.length} 条订单（CSV）`);
}
function exportCustomers() {
  const rows = filteredCustomers.value.map((c) => [
    c.id,
    c.name,
    c.contact,
    c.city,
    c.tier,
    c.total,
    c.count,
    c.lastActive,
    c.health,
    c.tags.join("、"),
  ]);
  const ok = downloadCsv(
    `vunojs-customers-${today}.csv`,
    ["客户编号", "客户名称", "联系人", "城市", "等级", "累计消费（元）", "订单数", "最近活跃", "健康度", "标签"],
    rows,
  );
  reportExport(ok, `已导出 ${rows.length} 位客户（CSV）`);
}
function exportReport() {
  const rows = trendDays.map((date) => {
    const day = orders.value.filter((o) => o.date === date);
    return [
      date,
      day.filter((o) => o.status !== "已退款").reduce((n, o) => n + o.amount, 0),
      day.length,
      day.filter((o) => o.status === "已完成").length,
      day.filter((o) => o.status === "待发货").length,
    ];
  });
  const ok = downloadCsv(
    `vunojs-operation-report-${today}.csv`,
    ["日期", "成交额（元）", "订单量", "已完成", "待发货"],
    rows,
  );
  reportExport(ok, "已导出近 7 天运营报表（CSV）");
}

const paletteItems = computed(() => [
  ...navItems.map((n) => ({
    key: "go:" + n.key,
    label: "打开" + n.label,
    group: "页面",
    hint: n.group,
    keywords: n.key + " " + n.label,
  })),
  { key: "new-order", label: "新建订单", group: "操作", hint: "N", keywords: "create order xinjian dingdan" },
  { key: "new-campaign", label: "新建营销活动", group: "操作", hint: "C", keywords: "campaign huodong" },
  { key: "toggle-theme", label: "切换深浅色主题", group: "操作", hint: "T", keywords: "theme dark light zhuti" },
  { key: "open-notices", label: "打开通知中心", group: "操作", hint: "! ", keywords: "notice tongzhi" },
]);
function go(key: string, choice = "全部") {
  section.value = key as SectionKey;
  navOpen.value = false;
  if (key === "orders") {
    orderStatus.value = choice;
    orderChannel.value = "全部";
    orderQuery.value = "";
    orderPage.value = 1;
  }
}
function chooseSection(key: string) {
  go(key);
}
function runCommand(key: string) {
  paletteOpen.value = false;
  if (key.startsWith("go:")) return go(key.slice(3));
  if (key === "new-order") return openCreate();
  if (key === "new-campaign") {
    go("campaigns");
    return openCampaign();
  }
  if (key === "toggle-theme") return (dark.value = !dark.value);
  if (key === "open-notices") noticeOpen.value = true;
}
function onUserMenu(key: string) {
  if (key === "team") return go("team");
  if (key === "profile") {
    go("settings");
    return say("个人资料为本地演示", "info");
  }
  say("已退出演示账号（本地演示）", "info");
}
function chooseOrders(ids: string[]) {
  selectedOrders.value = ids;
}
function clearSelection() {
  selectedOrders.value = [];
}
function resetCustomers() {
  customerQuery.value = "";
  customerTier.value = "全部";
  customerPage.value = 1;
}
function setOrderPageSize(value: number | number[]) {
  const size = Array.isArray(value) ? value[0] : value;
  if (Number.isFinite(size)) orderPageSize.value = size;
}
function newOrderForCustomer(name: string) {
  customerOpen.value = false;
  openCreate(name);
}
function confirmResetDemo() {
  resetDemoOpen.value = false;
  resetDemoData();
}
function onKey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    paletteOpen.value = true;
  }
}
watch(section, () => {
  navOpen.value = false;
  inviteCopyFailed.value = false;
});
onMounted(() => {
  if (typeof window !== "undefined") window.addEventListener("keydown", onKey);
});
onBeforeUnmount(() => {
  if (typeof window !== "undefined") window.removeEventListener("keydown", onKey);
});
</script>
<style>
@import "./admin-pro.css";
</style>
