// School Management System JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
});

function initializeApp() {
    // Show loading overlay briefly
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        setupEventListeners();
        setupAnimations();
        initializeCharts();
        loadDashboardData();
    }, 1000);
}

// Loading Functions
function showLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.classList.add('active');
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.classList.remove('active');
}

// Event Listeners Setup
function setupEventListeners() {
    // Sidebar navigation
    setupSidebarNavigation();
    
    // Mobile menu toggle
    setupMobileMenu();
    
    // Search functionality
    setupSearch();
    
    // Notification interactions
    setupNotifications();
    
    // Quick action buttons
    setupQuickActions();
    
    // Chart controls
    setupChartControls();
    
    // Table interactions
    setupTableInteractions();
    
    // Form interactions
    setupFormInteractions();
}

// Sidebar Navigation
function setupSidebarNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const pageTitle = document.querySelector('.page-title');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            
            // Update active nav item
            document.querySelector('.nav-item.active').classList.remove('active');
            this.parentElement.classList.add('active');
            
            // Show target section with animation
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            const targetSectionElement = document.getElementById(targetSection);
            if (targetSectionElement) {
                targetSectionElement.classList.add('active');
                
                // Update page title
                const sectionTitle = this.querySelector('span').textContent;
                pageTitle.textContent = sectionTitle;
                
                // Add entrance animation
                targetSectionElement.style.animation = 'none';
                setTimeout(() => {
                    targetSectionElement.style.animation = 'fadeInUp 0.6s ease-out';
                }, 10);
            }
        });
    });
}

// Mobile Menu
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// Search Functionality
function setupSearch() {
    const searchInputs = document.querySelectorAll('input[type="text"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            if (this.classList.contains('search-input')) {
                // Table search functionality
                filterTable(searchTerm);
            } else if (this.placeholder === 'Search...') {
                // Global search functionality
                performGlobalSearch(searchTerm);
            }
        });
    });
}

function filterTable(searchTerm) {
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    
    tableRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
            row.style.animation = 'fadeInUp 0.3s ease-out';
        } else {
            row.style.display = 'none';
        }
    });
}

function performGlobalSearch(searchTerm) {
    // Implement global search logic here
    console.log('Global search:', searchTerm);
}

// Notifications
function setupNotifications() {
    const notificationBtn = document.querySelector('.notification-btn');
    
    notificationBtn.addEventListener('click', function() {
        showNotificationDropdown();
    });
}

function showNotificationDropdown() {
    // Create notification dropdown
    const dropdown = document.createElement('div');
    dropdown.className = 'notification-dropdown';
    dropdown.innerHTML = `
        <div class="notification-header">
            <h4>Notifications</h4>
            <button class="mark-all-read">Mark all as read</button>
        </div>
        <div class="notification-list">
            <div class="notification-item unread">
                <div class="notification-icon">
                    <i class="fas fa-user-plus"></i>
                </div>
                <div class="notification-content">
                    <p>New student enrollment</p>
                    <span>Sarah Johnson has been enrolled</span>
                    <time>2 hours ago</time>
                </div>
            </div>
            <div class="notification-item unread">
                <div class="notification-icon">
                    <i class="fas fa-calendar"></i>
                </div>
                <div class="notification-content">
                    <p>Exam scheduled</p>
                    <span>Mathematics exam for Grade 10</span>
                    <time>4 hours ago</time>
                </div>
            </div>
            <div class="notification-item">
                <div class="notification-icon">
                    <i class="fas fa-medal"></i>
                </div>
                <div class="notification-content">
                    <p>Results published</p>
                    <span>Physics exam results available</span>
                    <time>1 day ago</time>
                </div>
            </div>
        </div>
        <div class="notification-footer">
            <a href="#" class="view-all">View all notifications</a>
        </div>
    `;
    
    // Position and show dropdown
    const notificationBtn = document.querySelector('.notification-btn');
    const rect = notificationBtn.getBoundingClientRect();
    
    dropdown.style.position = 'fixed';
    dropdown.style.top = rect.bottom + 10 + 'px';
    dropdown.style.right = '20px';
    dropdown.style.zIndex = '1001';
    
    document.body.appendChild(dropdown);
    
    // Add styles for dropdown
    addNotificationDropdownStyles();
    
    // Close dropdown when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeDropdown(e) {
            if (!dropdown.contains(e.target) && !notificationBtn.contains(e.target)) {
                dropdown.remove();
                document.removeEventListener('click', closeDropdown);
            }
        });
    }, 100);
}

function addNotificationDropdownStyles() {
    if (!document.getElementById('notification-dropdown-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-dropdown-styles';
        styles.textContent = `
            .notification-dropdown {
                background: white;
                border-radius: 12px;
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
                width: 350px;
                max-height: 400px;
                overflow-y: auto;
                animation: slideDown 0.3s ease-out;
            }
            
            @keyframes slideDown {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .notification-header {
                padding: 16px 20px;
                border-bottom: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .notification-header h4 {
                margin: 0;
                font-size: 16px;
                font-weight: 600;
            }
            
            .mark-all-read {
                background: none;
                border: none;
                color: #667eea;
                font-size: 12px;
                cursor: pointer;
            }
            
            .notification-item {
                padding: 16px 20px;
                border-bottom: 1px solid #f7fafc;
                display: flex;
                gap: 12px;
                transition: background 0.2s;
            }
            
            .notification-item:hover {
                background: #f8fafc;
            }
            
            .notification-item.unread {
                background: #f0f9ff;
            }
            
            .notification-icon {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 14px;
            }
            
            .notification-content p {
                margin: 0 0 4px 0;
                font-weight: 500;
                font-size: 14px;
            }
            
            .notification-content span {
                color: #718096;
                font-size: 12px;
                display: block;
                margin-bottom: 4px;
            }
            
            .notification-content time {
                color: #a0aec0;
                font-size: 11px;
            }
            
            .notification-footer {
                padding: 12px 20px;
                text-align: center;
                border-top: 1px solid #e2e8f0;
            }
            
            .view-all {
                color: #667eea;
                text-decoration: none;
                font-size: 14px;
                font-weight: 500;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Quick Actions
function setupQuickActions() {
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.trim();
            showActionModal(action);
        });
    });
}

function showActionModal(action) {
    const modal = document.createElement('div');
    modal.className = 'action-modal';
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>${action}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>This feature is coming soon! The ${action.toLowerCase()} functionality will be available in the next update.</p>
                <div class="modal-actions">
                    <button class="btn-primary modal-ok">OK</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    addModalStyles();
    
    // Close modal events
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('.modal-ok').addEventListener('click', () => modal.remove());
    modal.querySelector('.modal-backdrop').addEventListener('click', () => modal.remove());
}

function addModalStyles() {
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .action-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 2000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-backdrop {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(5px);
            }
            
            .modal-content {
                background: white;
                border-radius: 16px;
                width: 90%;
                max-width: 500px;
                position: relative;
                animation: modalSlideIn 0.3s ease-out;
            }
            
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: scale(0.9) translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: scale(1) translateY(0);
                }
            }
            
            .modal-header {
                padding: 20px 24px;
                border-bottom: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .modal-header h3 {
                margin: 0;
                font-size: 20px;
                font-weight: 600;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #718096;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.2s;
            }
            
            .modal-close:hover {
                background: #f7fafc;
                color: #2d3748;
            }
            
            .modal-body {
                padding: 24px;
            }
            
            .modal-actions {
                margin-top: 20px;
                display: flex;
                justify-content: flex-end;
            }
            
            .modal-ok {
                padding: 10px 20px;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Chart Controls
function setupChartControls() {
    const chartButtons = document.querySelectorAll('.chart-btn');
    
    chartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            chartButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update chart data (placeholder)
            updateChartData(this.textContent);
        });
    });
}

function updateChartData(period) {
    console.log('Updating chart data for period:', period);
    // Placeholder for chart update logic
}

// Table Interactions
function setupTableInteractions() {
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    
    tableRows.forEach(row => {
        row.addEventListener('click', function() {
            // Add selection highlight
            document.querySelectorAll('.data-table tbody tr').forEach(r => r.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    // Action buttons in tables
    const actionButtons = document.querySelectorAll('.btn-icon');
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const action = this.querySelector('i').className;
            if (action.includes('fa-eye')) {
                showViewModal();
            } else if (action.includes('fa-edit')) {
                showEditModal();
            } else if (action.includes('fa-trash')) {
                showDeleteConfirmation();
            }
        });
    });
}

function showViewModal() {
    showActionModal('View Details');
}

function showEditModal() {
    showActionModal('Edit Record');
}

function showDeleteConfirmation() {
    const modal = document.createElement('div');
    modal.className = 'action-modal';
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Confirm Delete</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>Are you sure you want to delete this record? This action cannot be undone.</p>
                <div class="modal-actions">
                    <button class="btn-outline modal-cancel">Cancel</button>
                    <button class="btn-danger modal-delete">Delete</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    addModalStyles();
    addDeleteModalStyles();
    
    // Close modal events
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
    modal.querySelector('.modal-delete').addEventListener('click', () => {
        console.log('Record deleted');
        modal.remove();
    });
    modal.querySelector('.modal-backdrop').addEventListener('click', () => modal.remove());
}

function addDeleteModalStyles() {
    if (!document.getElementById('delete-modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'delete-modal-styles';
        styles.textContent = `
            .btn-danger {
                background: #ff6b6b;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.2s;
                margin-left: 12px;
            }
            
            .btn-danger:hover {
                background: #ff5252;
                transform: translateY(-1px);
            }
            
            .modal-actions {
                display: flex;
                justify-content: flex-end;
                align-items: center;
            }
            
            .data-table tbody tr.selected {
                background: #f0f9ff;
                border-left: 4px solid #667eea;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Form Interactions
function setupFormInteractions() {
    const filterSelects = document.querySelectorAll('.filter-select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            filterTableBySelect(this);
        });
    });
}

function filterTableBySelect(select) {
    const filterValue = select.value.toLowerCase();
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    
    if (filterValue === 'all classes' || filterValue === 'all sections') {
        tableRows.forEach(row => {
            row.style.display = '';
        });
        return;
    }
    
    tableRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(filterValue)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Animations
function setupAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
            }
        });
    }, observerOptions);
    
    // Observe stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observe teacher cards
    document.querySelectorAll('.teacher-card').forEach(card => {
        observer.observe(card);
    });
}

// Charts Initialization
function initializeCharts() {
    // Placeholder for chart initialization
    // In a real application, you would use Chart.js or similar library
    const chartPlaceholder = document.querySelector('.chart-placeholder');
    if (chartPlaceholder) {
        chartPlaceholder.innerHTML = `
            <div style="text-align: center; color: #718096;">
                <i class="fas fa-chart-line" style="font-size: 48px; margin-bottom: 16px;"></i>
                <p>Chart will be displayed here</p>
                <small>Integration with Chart.js coming soon</small>
            </div>
        `;
    }
}

// Dashboard Data Loading
function loadDashboardData() {
    // Simulate loading dashboard data
    animateCounters();
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-content h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
        const increment = target / 50;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = counter.textContent.replace(/[0-9,]+/, target.toLocaleString());
                clearInterval(timer);
            } else {
                counter.textContent = counter.textContent.replace(/[0-9,]+/, Math.floor(current).toLocaleString());
            }
        }, 30);
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Theme Toggle (bonus feature)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}

// Responsive handling
function handleResize() {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
}

window.addEventListener('resize', debounce(handleResize, 250));

// Initialize theme on load
initializeTheme();
