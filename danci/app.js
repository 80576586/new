document.addEventListener('DOMContentLoaded', function() {
    // DOM 元素
    const termsContainer = document.getElementById('termsContainer');
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearch');
    const sortSelect = document.getElementById('sortSelect');
    const toggleViewBtn = document.getElementById('toggleView');
    const categoryTags = document.getElementById('categoryTags');
    const termCount = document.getElementById('termCount');
    const filteredCount = document.getElementById('filteredCount');
    const totalTerms = document.getElementById('totalTerms');
    const termModal = document.getElementById('termModal');
    const closeModal = document.querySelector('.close-modal');
    
    // 状态变量
    let filteredTerms = [...eyeTerms];
    let currentView = 'grid'; // 'grid' 或 'list'
    let activeCategory = 'all';
    
    // 初始化
    init();
    
    function init() {
        // 显示总术语数
        totalTerms.textContent = eyeTerms.length;
        termCount.textContent = `共加载 ${eyeTerms.length} 个术语`;
        
        // 渲染术语列表
        renderTerms(filteredTerms);
        
        // 渲染分类标签
        renderCategoryTags();
        
        // 设置事件监听器
        setupEventListeners();
    }
    
    function renderTerms(terms) {
        termsContainer.innerHTML = '';
        
        if (terms.length === 0) {
            termsContainer.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>未找到匹配的术语</h3>
                    <p>请尝试其他搜索关键词</p>
                </div>
            `;
            return;
        }
        
        terms.forEach(term => {
            const termCard = document.createElement('div');
            termCard.className = 'term-card';
            termCard.innerHTML = `
                <h3>${term.english}</h3>
                <div class="chinese">${term.chinese}</div>
                ${term.abbreviation ? `<div class="abbreviation">缩写: ${term.abbreviation}</div>` : ''}
                <div class="category">${term.category}</div>
            `;
            
            // 点击卡片查看详情
            termCard.addEventListener('click', () => {
                showTermDetail(term);
            });
            
            termsContainer.appendChild(termCard);
        });
        
        // 更新计数
        filteredCount.textContent = terms.length < eyeTerms.length ? 
            `（筛选出 ${terms.length} 个）` : '';
    }
    
    function renderCategoryTags() {
        categoryTags.innerHTML = '';
        
        // 添加"全部"标签
        const allTag = document.createElement('div');
        allTag.className = `category-tag ${activeCategory === 'all' ? 'active' : ''}`;
        allTag.textContent = '全部';
        allTag.dataset.category = 'all';
        allTag.addEventListener('click', () => {
            setActiveCategory('all');
        });
        categoryTags.appendChild(allTag);
        
        // 添加其他分类标签
        categories.forEach(category => {
            const tag = document.createElement('div');
            tag.className = `category-tag ${activeCategory === category ? 'active' : ''}`;
            tag.textContent = category;
            tag.dataset.category = category;
            tag.addEventListener('click', () => {
                setActiveCategory(category);
            });
            categoryTags.appendChild(tag);
        });
    }
    
    function setActiveCategory(category) {
        activeCategory = category;
        
        // 更新标签状态
        document.querySelectorAll('.category-tag').forEach(tag => {
            tag.classList.toggle('active', tag.dataset.category === category);
        });
        
        // 重新过滤
        filterTerms();
    }
    
    function filterTerms() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        filteredTerms = eyeTerms.filter(term => {
            // 按分类过滤
            if (activeCategory !== 'all' && term.category !== activeCategory) {
                return false;
            }
            
            // 按搜索词过滤
            if (searchTerm) {
                const matchesEnglish = term.english.toLowerCase().includes(searchTerm);
                const matchesChinese = term.chinese.toLowerCase().includes(searchTerm);
                const matchesAbbreviation = term.abbreviation && term.abbreviation.toLowerCase().includes(searchTerm);
                return matchesEnglish || matchesChinese || matchesAbbreviation;
            }
            
            return true;
        });
        
        // 排序
        sortTerms();
    }
    
    function sortTerms() {
        const sortMethod = sortSelect.value;
        
        filteredTerms.sort((a, b) => {
            switch (sortMethod) {
                case 'english-asc':
                    return a.english.localeCompare(b.english);
                case 'english-desc':
                    return b.english.localeCompare(a.english);
                case 'chinese-asc':
                    return a.chinese.localeCompare(b.chinese);
                case 'chinese-desc':
                    return b.chinese.localeCompare(a.chinese);
                case 'category-asc':
                    return a.category.localeCompare(b.category) || a.english.localeCompare(b.english);
                default:
                    return 0;
            }
        });
        
        renderTerms(filteredTerms);
    }
    
    function showTermDetail(term) {
        document.getElementById('modalTitle').textContent = term.english;
        document.getElementById('modalEnglish').textContent = term.english;
        document.getElementById('modalChinese').textContent = term.chinese;
        document.getElementById('modalCategory').textContent = term.category;
        document.getElementById('modalAbbreviation').textContent = term.abbreviation || '无';
        
        termModal.style.display = 'block';
    }
    
    function setupEventListeners() {
        // 搜索输入
        searchInput.addEventListener('input', function() {
            clearSearchBtn.style.display = this.value ? 'block' : 'none';
            filterTerms();
        });
        
        // 清除搜索
        clearSearchBtn.addEventListener('click', function() {
            searchInput.value = '';
            clearSearchBtn.style.display = 'none';
            filterTerms();
            searchInput.focus();
        });
        
        // 排序选择
        sortSelect.addEventListener('change', filterTerms);
        
        // 切换视图
        toggleViewBtn.addEventListener('click', function() {
            currentView = currentView === 'grid' ? 'list' : 'grid';
            document.body.classList.toggle('list-view', currentView === 'list');
            
            const icon = toggleViewBtn.querySelector('i');
            icon.className = currentView === 'grid' ? 'fas fa-th-list' : 'fas fa-th-large';
            toggleViewBtn.innerHTML = `${icon.outerHTML} ${currentView === 'grid' ? '网格视图' : '列表视图'}`;
        });
        
        // 关闭模态框
        closeModal.addEventListener('click', function() {
            termModal.style.display = 'none';
        });
        
        // 点击模态框外部关闭
        window.addEventListener('click', function(event) {
            if (event.target === termModal) {
                termModal.style.display = 'none';
            }
        });
        
        // 键盘快捷键
        document.addEventListener('keydown', function(event) {
            // ESC 关闭模态框
            if (event.key === 'Escape' && termModal.style.display === 'block') {
                termModal.style.display = 'none';
            }
            
            // Ctrl/Cmd + F 聚焦搜索框
            if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
                event.preventDefault();
                searchInput.focus();
            }
            
            // / 键聚焦搜索框
            if (event.key === '/' && document.activeElement !== searchInput) {
                event.preventDefault();
                searchInput.focus();
            }
        });
    }
    
    // 添加一些 CSS 用于无结果状态
    const style = document.createElement('style');
    style.textContent = `
        .no-results {
            grid-column: 1 / -1;
            text-align: center;
            padding: 60px 20px;
            color: #6c757d;
        }
        
        .no-results i {
            font-size: 4rem;
            color: #dee2e6;
            margin-bottom: 20px;
        }
        
        .no-results h3 {
            color: #495057;
            margin-bottom: 10px;
        }
        
        .no-results p {
            font-size: 1.1rem;
        }
    `;
    document.head.appendChild(style);
});