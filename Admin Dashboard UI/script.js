/* ============================================
   NexAdmin Dashboard — Main Script
   ============================================
   Table of Contents:
   1. Mock Data
   2. SVG Icon Library
   3. Reusable Component Functions
   4. Chart Initialization & Theme Updates
   5. Theme Toggle (Dark / Light)
   6. Responsive Sidebar / Hamburger Menu
   7. 3D Animated Background (scroll-based parallax)
   8. Initialization
   ============================================ */


/* ============================================
   1. MOCK DATA
   Static JSON data powering cards & charts
   ============================================ */

const MOCK_DATA = {
    /** Summary statistics for the 4 cards */
    stats: [
        {
            id: 'total-users',
            title: 'Total Users',
            value: '24,521',
            change: '+12.5%',
            trend: 'up',
            icon: 'users'
        },
        {
            id: 'revenue',
            title: 'Revenue',
            value: '$48,290',
            change: '+8.2%',
            trend: 'up',
            icon: 'revenue'
        },
        {
            id: 'orders',
            title: 'Orders',
            value: '1,832',
            change: '+23.1%',
            trend: 'up',
            icon: 'orders'
        },
        {
            id: 'growth',
            title: 'Growth',
            value: '67.8%',
            change: '-2.4%',
            trend: 'down',
            icon: 'growth'
        }
    ],

    /** Line chart: Monthly revenue trend */
    lineChart: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Revenue',
                data: [3200, 4100, 3800, 5200, 4800, 6100, 7200, 6800, 7500, 8200, 7900, 9100]
            },
            {
                label: 'Expenses',
                data: [2100, 2400, 2800, 3100, 2900, 3400, 3800, 3600, 4000, 4200, 3900, 4500]
            }
        ]
    },

    /** Bar chart: Daily active users */
    barChart: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [1420, 1890, 1650, 2210, 1980, 2530, 1870]
    },

    /** Doughnut chart: Traffic sources */
    doughnutChart: {
        labels: ['Direct', 'Referral', 'Social', 'Organic'],
        data: [35, 25, 20, 20]
    },

    /** Mock Users Table */
    users: [
        { id: 1, name: 'Zamin Ahmed', email: 'zamin@nexadmin.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'Sarah Connor', email: 'sarah@example.com', role: 'Editor', status: 'Active' },
        { id: 3, name: 'John Doe', email: 'john@example.com', role: 'Viewer', status: 'Inactive' },
        { id: 4, name: 'Emma Smith', email: 'emma@example.com', role: 'Editor', status: 'Active' }
    ],

    /** Sidebar navigation items */
    navItems: [
        { label: 'Dashboard', icon: 'dashboard', active: true },
        { label: 'Analytics', icon: 'analytics', active: false },
        { label: 'Users',     icon: 'users',     active: false },
        { label: 'Settings',  icon: 'settings',  active: false }
    ]
};


/* ============================================
   2. SVG ICON LIBRARY
   Reusable inline SVG strings for sidebar & cards
   ============================================ */

const ICONS = {
    dashboard: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,

    analytics: `<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,

    users: `<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,

    settings: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,

    revenue: `<svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,

    orders: `<svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,

    growth: `<svg viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,

    arrowUp: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,

    arrowDown: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`
};


/* ============================================
   3. REUSABLE COMPONENT FUNCTIONS
   Each returns an HTML string that can be
   injected via innerHTML — avoids hardcoding
   repeated markup.
   ============================================ */

/**
 * Creates a sidebar navigation item.
 * @param {Object} item - { label, icon, active }
 * @returns {string} HTML string
 */
function createSidebarItem({ label, icon, active = false }) {
    return `
        <a href="#" class="sidebar-item ${active ? 'active' : ''}" data-nav="${label.toLowerCase()}">
            <span class="sidebar-icon">${ICONS[icon] || ''}</span>
            <span class="sidebar-label">${label}</span>
        </a>
    `;
}

/**
 * Creates a summary stat card.
 * @param {Object} stat - { id, title, value, change, trend, icon }
 * @returns {string} HTML string
 */
function createStatCard({ id, title, value, change, trend, icon }) {
    const trendArrow = trend === 'up' ? ICONS.arrowUp : ICONS.arrowDown;
    return `
        <div class="stat-card" id="${id}">
            <div class="stat-card-header">
                <div class="stat-icon-wrap">
                    ${ICONS[icon] || ''}
                </div>
                <span class="stat-change ${trend}">
                    ${trendArrow} ${change}
                </span>
            </div>
            <div class="stat-value">${value}</div>
            <div class="stat-title">${title}</div>
        </div>
    `;
}

/**
 * Creates a chart wrapper card with a canvas element.
 * @param {Object} config - { id, title, canvasId, badge, chartType }
 * @returns {string} HTML string
 */
function createChartWrapper({ id, title, canvasId, badge = '', chartType = '' }) {
    return `
        <div class="chart-card chart-card--${chartType}" id="${id}">
            <div class="chart-header">
                <h3 class="chart-title">${title}</h3>
                ${badge ? `<span class="chart-badge">${badge}</span>` : ''}
            </div>
            <div class="chart-container">
                <canvas id="${canvasId}"></canvas>
            </div>
        </div>
    `;
}


/* ============================================
   4. CHART INITIALIZATION & THEME UPDATES
   Uses Chart.js with mock data.
   ============================================ */

/** Store chart instances for later updates */
let chartInstances = {};

/**
 * Returns Chart.js color config based on current theme.
 * @returns {Object} color tokens for charts
 */
function getChartColors() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    return {
        primary:     isDark ? '#00b4d8' : '#0096c7',
        secondary:   isDark ? '#2ec4b6' : '#219e91',
        primaryFade: isDark ? 'rgba(0, 180, 216, 0.15)' : 'rgba(0, 150, 199, 0.12)',
        secondaryFade: isDark ? 'rgba(46, 196, 182, 0.15)' : 'rgba(33, 158, 145, 0.12)',
        gridColor:   isDark ? 'rgba(65, 90, 119, 0.2)' : 'rgba(27, 38, 59, 0.08)',
        tickColor:   isDark ? '#5a6a85' : '#778da9',
        tooltipBg:   isDark ? '#1b263b' : '#ffffff',
        tooltipText: isDark ? '#e0e1dd' : '#1b263b',
        tooltipBorder: isDark ? 'rgba(65, 90, 119, 0.3)' : 'rgba(27, 38, 59, 0.12)',
        doughnutColors: isDark
            ? ['#00b4d8', '#2ec4b6', '#415a77', '#778da9']
            : ['#0096c7', '#219e91', '#415a77', '#a8b2c1']
    };
}

/**
 * Shared Chart.js defaults (tooltip, font, interactions).
 */
function getChartDefaults() {
    const colors = getChartColors();
    return {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            intersect: false,
            mode: 'index'
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: colors.tooltipBg,
                titleColor: colors.tooltipText,
                bodyColor: colors.tooltipText,
                borderColor: colors.tooltipBorder,
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
                titleFont: { family: 'Inter', weight: '600', size: 13 },
                bodyFont: { family: 'Inter', size: 12 },
                displayColors: true,
                boxPadding: 4
            }
        }
    };
}

/**
 * Initialize all charts — called once on page load.
 */
function initCharts() {
    const colors = getChartColors();
    const defaults = getChartDefaults();

    // ── Line Chart: Revenue vs Expenses ──
    const lineCtx = document.getElementById('lineChartCanvas');
    if (lineCtx) {
        chartInstances.line = new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: MOCK_DATA.lineChart.labels,
                datasets: [
                    {
                        label: 'Revenue',
                        data: MOCK_DATA.lineChart.datasets[0].data,
                        borderColor: colors.primary,
                        backgroundColor: colors.primaryFade,
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        pointHoverBackgroundColor: colors.primary,
                        pointHoverBorderColor: '#fff',
                        pointHoverBorderWidth: 2
                    },
                    {
                        label: 'Expenses',
                        data: MOCK_DATA.lineChart.datasets[1].data,
                        borderColor: colors.secondary,
                        backgroundColor: colors.secondaryFade,
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        pointHoverBackgroundColor: colors.secondary,
                        pointHoverBorderColor: '#fff',
                        pointHoverBorderWidth: 2
                    }
                ]
            },
            options: {
                ...defaults,
                plugins: {
                    ...defaults.plugins,
                    legend: {
                        display: true,
                        position: 'top',
                        align: 'end',
                        labels: {
                            color: colors.tickColor,
                            font: { family: 'Inter', size: 12, weight: '500' },
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            padding: 20
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: colors.gridColor, drawBorder: false },
                        ticks: {
                            color: colors.tickColor,
                            font: { family: 'Inter', size: 11 }
                        }
                    },
                    y: {
                        grid: { color: colors.gridColor, drawBorder: false },
                        ticks: {
                            color: colors.tickColor,
                            font: { family: 'Inter', size: 11 },
                            callback: (val) => '$' + (val / 1000).toFixed(0) + 'k'
                        },
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // ── Bar Chart: Daily Active Users ──
    const barCtx = document.getElementById('barChartCanvas');
    if (barCtx) {
        chartInstances.bar = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: MOCK_DATA.barChart.labels,
                datasets: [{
                    label: 'Active Users',
                    data: MOCK_DATA.barChart.data,
                    backgroundColor: MOCK_DATA.barChart.data.map((_, i) =>
                        i % 2 === 0 ? colors.primary : colors.secondary
                    ),
                    borderRadius: 8,
                    borderSkipped: false,
                    maxBarThickness: 48
                }]
            },
            options: {
                ...defaults,
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: {
                            color: colors.tickColor,
                            font: { family: 'Inter', size: 11 }
                        }
                    },
                    y: {
                        grid: { color: colors.gridColor, drawBorder: false },
                        ticks: {
                            color: colors.tickColor,
                            font: { family: 'Inter', size: 11 }
                        },
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // ── Doughnut Chart: Traffic Sources ──
    const doughnutCtx = document.getElementById('doughnutChartCanvas');
    if (doughnutCtx) {
        chartInstances.doughnut = new Chart(doughnutCtx, {
            type: 'doughnut',
            data: {
                labels: MOCK_DATA.doughnutChart.labels,
                datasets: [{
                    data: MOCK_DATA.doughnutChart.data,
                    backgroundColor: colors.doughnutColors,
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                ...defaults,
                cutout: '68%',
                plugins: {
                    ...defaults.plugins,
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            color: colors.tickColor,
                            font: { family: 'Inter', size: 12, weight: '500' },
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            padding: 16
                        }
                    }
                }
            }
        });
    }
}

/**
 * Update all chart colors when theme changes.
 * Destroys existing charts and re-creates them
 * with the new color palette.
 */
function updateChartsTheme() {
    // Destroy existing chart instances
    Object.values(chartInstances).forEach(chart => {
        if (chart) chart.destroy();
    });
    chartInstances = {};

    // Re-initialize with new theme colors
    initCharts();
}


/* ============================================
   5. THEME TOGGLE (Dark / Light)
   Saves preference to localStorage.
   ============================================ */

const THEME_KEY = 'nexadmin-theme';

/**
 * Apply a theme to the document.
 * @param {'dark'|'light'} theme
 */
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
}

/**
 * Toggle between dark and light themes.
 */
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    updateChartsTheme();
}

/**
 * Load saved theme from localStorage on page load.
 */
function loadSavedTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
        applyTheme(saved);
    } else {
        applyTheme('dark'); // default
    }
}


/* ============================================
   6. RESPONSIVE SIDEBAR / HAMBURGER MENU
   ============================================ */

const sidebar        = document.getElementById('sidebar');
const hamburger      = document.getElementById('hamburger');
const sidebarOverlay = document.getElementById('sidebarOverlay');

/**
 * Open the mobile sidebar.
 */
function openSidebar() {
    sidebar.classList.add('open');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent scroll behind overlay
}

/**
 * Close the mobile sidebar.
 */
function closeSidebar() {
    sidebar.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

/**
 * Toggle sidebar open/close.
 */
function toggleSidebar() {
    if (sidebar.classList.contains('open')) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

// Event listeners
hamburger.addEventListener('click', toggleSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

// Close sidebar on window resize to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});


/* ============================================
   7. SPA DYNAMIC LOGIC & LIVE SIMULATOR
   ============================================ */

/**
 * Handle SPA View Switching
 */
function switchView(viewId) {
    // Hide all views
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active-view');
    });
    
    // Show selected view
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.classList.add('active-view');
    }

    // Update Top Bar Header
    const pageTitle = document.getElementById('mainPageTitle');
    const pageSubtitle = document.getElementById('mainPageSubtitle');
    const filterWrap = document.getElementById('topbarFilterWrap');
    
    if (viewId === 'dashboard') {
        pageTitle.textContent = 'Dashboard';
        pageSubtitle.textContent = "Welcome back — here's your overview";
        filterWrap.style.display = 'block';
    } else if (viewId === 'analytics') {
        pageTitle.textContent = 'Analytics';
        pageSubtitle.textContent = 'Detailed metrics and performance data';
        filterWrap.style.display = 'block';
        
        // Move charts grid to analytics view
        const analyticsGrid = document.getElementById('analyticsChartsGrid');
        const chartsGrid = document.getElementById('chartsGrid');
        if (analyticsGrid && chartsGrid && chartsGrid.children.length > 0) {
            analyticsGrid.innerHTML = chartsGrid.innerHTML;
            chartsGrid.innerHTML = '';
            initCharts(); // Re-init canvas
        }
    } else if (viewId === 'users') {
        pageTitle.textContent = 'User Management';
        pageSubtitle.textContent = 'Manage access and user roles';
        filterWrap.style.display = 'none';
        renderUsersTable();
    } else if (viewId === 'settings') {
        pageTitle.textContent = 'Settings';
        pageSubtitle.textContent = 'Configure your dashboard preferences';
        filterWrap.style.display = 'none';
    }

    // If leaving Analytics, move charts back to Dashboard
    if (viewId !== 'analytics') {
        const analyticsGrid = document.getElementById('analyticsChartsGrid');
        const chartsGrid = document.getElementById('chartsGrid');
        if (analyticsGrid && chartsGrid && analyticsGrid.children.length > 0) {
            chartsGrid.innerHTML = analyticsGrid.innerHTML;
            analyticsGrid.innerHTML = '';
            initCharts(); // Re-init canvas
        }
    }
}

/**
 * Render Users Table
 */
function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    tbody.innerHTML = MOCK_DATA.users.map((user, index) => {
        const statusClass = user.status === 'Active' ? 'status-badge--active' : 'status-badge--inactive';
        return `
            <tr>
                <td style="font-weight: 500; color: var(--text-heading);">${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td><span class="status-badge ${statusClass}">${user.status}</span></td>
                <td>
                    <button class="btn-delete" onclick="deleteUser(${index})">Delete</button>
                </td>
            </tr>
        `;
    }).join('');
}

window.deleteUser = function(index) {
    MOCK_DATA.users.splice(index, 1);
    renderUsersTable();
};

/**
 * Live Simulator
 */
let liveInterval;
function toggleLiveSimulator(isActive) {
    const indicator = document.getElementById('liveIndicator');
    
    if (isActive) {
        indicator.style.display = 'flex';
        liveInterval = setInterval(() => {
            // Randomly update stats
            if (chartInstances.line) {
                const data = chartInstances.line.data.datasets[0].data;
                const lastVal = data[data.length - 1];
                data[data.length - 1] = lastVal + Math.floor(Math.random() * 500 - 150);
                chartInstances.line.update();
            }
        }, 4000);
    } else {
        indicator.style.display = 'none';
        clearInterval(liveInterval);
    }
}

/* ============================================
   8. INITIALIZATION
   Wire everything together on DOM load.
   ============================================ */

(function init() {
    // ── Load saved theme ──
    loadSavedTheme();

    // ── Render sidebar navigation ──
    const sidebarNav = document.getElementById('sidebarNav');
    if (sidebarNav) {
        sidebarNav.innerHTML = MOCK_DATA.navItems
            .map(item => createSidebarItem(item))
            .join('');

        // Add click handlers for active state
        sidebarNav.addEventListener('click', (e) => {
            const item = e.target.closest('.sidebar-item');
            if (!item) return;
            e.preventDefault();

            // Update active state
            sidebarNav.querySelectorAll('.sidebar-item').forEach(el =>
                el.classList.remove('active')
            );
            item.classList.add('active');
            
            // Switch view based on nav item
            const viewId = item.getAttribute('data-nav');
            switchView(viewId);

            // Close sidebar on mobile after selection
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    }

    // ── Render stat cards ──
    const statsGrid = document.getElementById('statsGrid');
    if (statsGrid) {
        statsGrid.innerHTML = MOCK_DATA.stats
            .map(stat => createStatCard(stat))
            .join('');
    }

    // ── Render chart wrappers ──
    const chartsGrid = document.getElementById('chartsGrid');
    if (chartsGrid) {
        chartsGrid.innerHTML = [
            createChartWrapper({
                id: 'lineChartCard',
                title: 'Revenue Overview',
                canvasId: 'lineChartCanvas',
                badge: 'Monthly',
                chartType: 'line'
            }),
            createChartWrapper({
                id: 'barChartCard',
                title: 'Active Users',
                canvasId: 'barChartCanvas',
                badge: 'This Week',
                chartType: 'bar'
            }),
            createChartWrapper({
                id: 'doughnutChartCard',
                title: 'Traffic Sources',
                canvasId: 'doughnutChartCanvas',
                badge: 'All Time',
                chartType: 'doughnut'
            })
        ].join('');
    }

    // ── Initialize Chart.js charts ──
    initCharts();

    // ── Theme toggle button ──
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            toggleTheme();
            const checkbox = document.getElementById('settingsThemeSwitch');
            if(checkbox) checkbox.checked = document.documentElement.getAttribute('data-theme') === 'dark';
        });
    }

    // ── Settings Switches ──
    const themeSwitch = document.getElementById('settingsThemeSwitch');
    if (themeSwitch) {
        themeSwitch.checked = document.documentElement.getAttribute('data-theme') === 'dark';
        themeSwitch.addEventListener('change', toggleTheme);
    }

    const liveSwitch = document.getElementById('settingsLiveSwitch');
    if (liveSwitch) {
        liveSwitch.addEventListener('change', (e) => {
            toggleLiveSimulator(e.target.checked);
        });
    }

    // ── Add User Mock Button ──
    const addUserBtn = document.getElementById('addUserBtn');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', () => {
            const names = ['Alice Kim', 'David Brown', 'Chloe Chen', 'Mike Ross'];
            const randomName = names[Math.floor(Math.random() * names.length)];
            MOCK_DATA.users.push({
                id: Date.now(),
                name: randomName,
                email: randomName.split(' ')[0].toLowerCase() + '@example.com',
                role: 'Viewer',
                status: 'Active'
            });
            renderUsersTable();
        });
    }

    // Initialize Default View
    switchView('dashboard');
})();
