// 分类数据
let categoryData = [
    {
        id: "life",
        name: "生活感悟随笔",
        subcategories: []
    },
    {
        id: "book",
        name: "书籍阅读笔记",
        subcategories: [
            { id: "psychology", name: "心理学" },
            { id: "career", name: "职场技能" },
            { id: "literature", name: "文学" }
        ]
    },
    {
        id: "wechat",
        name: "公众号推文",
        subcategories: []
    },
    {
        id: "xiaohongshu",
        name: "小红书笔记",
        subcategories: []
    },
    {
        id: "work",
        name: "工作技能类文档",
        subcategories: []
    }
];

// 知识数据
let knowledgeData = [
    {
        id: 1,
        title: "JavaScript 异步编程",
        category: "工作技能类文档",
        subcategory: "",
        content: "JavaScript 异步编程的几种方式：回调函数、Promise、async/await...",
        tags: ["JavaScript", "异步", "前端"],
        date: "2026-03-20",
        isFavorite: false,
        isPrivate: false,
        lastAccessed: "2026-03-21",
        reviewReminder: null,
        comments: []
    },
    {
        id: 2,
        title: "健康饮食指南",
        category: "生活感悟随笔",
        subcategory: "",
        content: "日常健康饮食的基本原则和食物搭配建议...",
        tags: ["健康", "饮食", "生活"],
        date: "2026-03-19",
        isFavorite: true,
        isPrivate: false,
        lastAccessed: "2026-03-20",
        reviewReminder: "2026-03-26",
        comments: []
    },
    {
        id: 3,
        title: "项目管理技巧",
        category: "工作技能类文档",
        subcategory: "",
        content: "有效管理项目的方法和工具推荐...",
        tags: ["项目管理", "工作技能", "管理"],
        date: "2026-03-18",
        isFavorite: false,
        isPrivate: false,
        lastAccessed: "2026-03-19",
        reviewReminder: null,
        comments: []
    },
    {
        id: 4,
        title: "《人类简史》读后感",
        category: "书籍阅读笔记",
        subcategory: "文学",
        content: "这本书让我对人类历史有了新的认识...",
        tags: ["读后感", "历史", "书籍"],
        date: "2026-03-17",
        isFavorite: true,
        isPrivate: false,
        lastAccessed: "2026-03-18",
        reviewReminder: "2026-03-24",
        comments: []
    },
    {
        id: 5,
        title: "2026年科技趋势预测",
        category: "公众号推文",
        subcategory: "",
        content: "AI 技术将在各个领域得到广泛应用...",
        tags: ["科技", "趋势", "AI"],
        date: "2026-03-16",
        isFavorite: false,
        isPrivate: false,
        lastAccessed: "2026-03-17",
        reviewReminder: null,
        comments: []
    },
    {
        id: 6,
        title: "碎片化学习的重要性",
        category: "小红书笔记",
        subcategory: "",
        content: "利用碎片时间进行学习的方法和技巧...",
        tags: ["学习", "时间管理", "效率"],
        date: "2026-03-15",
        isFavorite: false,
        isPrivate: false,
        lastAccessed: "2026-03-16",
        reviewReminder: null,
        comments: []
    }
];

// 最近访问记录
let recentAccess = [];

// 收藏列表
let favoriteList = [];



// 当前显示的知识ID
let currentKnowledgeId = null;

// DOM 元素
let elements = {};

// 保存数据到localStorage
function saveDataToLocalStorage() {
    try {
        localStorage.setItem('knowledgeData', JSON.stringify(knowledgeData));
        console.log('Data saved to localStorage');
    } catch (error) {
        console.error('Error saving data to localStorage:', error);
        showToast('保存数据失败，请检查浏览器设置', 'error');
    }
}

// 从localStorage加载数据
function loadDataFromLocalStorage() {
    try {
        const savedData = localStorage.getItem('knowledgeData');
        if (savedData) {
            knowledgeData = JSON.parse(savedData);
            console.log('Data loaded from localStorage');
        } else {
            console.log('No saved data found in localStorage');
        }
    } catch (error) {
        console.error('Error loading data from localStorage:', error);
        showToast('加载数据失败，使用默认数据', 'error');
    }
}

// 初始化DOM元素
function initElements() {
    elements = {
        addKnowledgeBtn: document.querySelector('.add-knowledge-btn'),
        addKnowledgeModal: document.getElementById('add-knowledge-modal'),
        closeBtn: document.querySelector('.close-btn'),
        cancelBtn: document.querySelector('.cancel-btn'),
        saveBtn: document.querySelector('.save-btn'),
        categoryLinks: document.querySelectorAll('.category-link'),
        subcategoryLinks: document.querySelectorAll('.subcategory-link'),
        searchBtn: document.querySelector('.search-btn'),
        searchInput: document.getElementById('tag-search'),
        toggleSidebarBtn: document.querySelector('.toggle-sidebar-btn'),
        sidebar: document.querySelector('.sidebar'),
        addCategoryBtn: document.querySelector('.add-category-btn'),
        addSubcategoryBtns: document.querySelectorAll('.add-subcategory-btn'),
        toggleSubcategoryBtns: document.querySelectorAll('.toggle-subcategory-btn'),
        categorySelect: document.getElementById('category'),
        subcategorySelect: document.getElementById('subcategory'),
        addSubcategoryBtn: document.getElementById('add-subcategory-btn'),
        tagsInput: document.getElementById('tags'),
        tagsDropdown: document.getElementById('tags-dropdown'),
        tagsSearch: document.getElementById('tags-search'),
        tagsList: document.getElementById('tags-list'),
        importBtn: document.querySelector('.import-btn'),
        backupBtn: document.querySelector('.backup-btn'),
        settingsBtn: document.querySelector('.settings-btn'),
        feedbackBtn: document.querySelector('.feedback-btn'),
        floatingBtn: document.getElementById('floating-btn'),
        fileImport: document.getElementById('file-import'),
        knowledgeList: document.getElementById('knowledge-list'),
        knowledgeDetail: document.getElementById('knowledge-detail'),
        backBtn: document.querySelector('.back-btn'),
        detailTitle: document.getElementById('detail-title'),
        detailCategory: document.getElementById('detail-category'),
        detailDate: document.getElementById('detail-date'),
        detailContent: document.getElementById('detail-content'),
        detailTags: document.getElementById('detail-tags'),
        editBtn: document.querySelector('.edit-btn'),
        deleteBtn: document.querySelector('.delete-btn'),
        relatedContent: document.getElementById('related-content'),
        relatedList: document.getElementById('related-list'),
        toolbarBtns: document.querySelectorAll('.toolbar-btn'),
        editorContent: document.getElementById('content'),
        viewBtns: document.querySelectorAll('.view-btn'),
        timelineFilter: document.getElementById('timeline-filter'),
        batchToggle: document.getElementById('batch-toggle'),
        batchActions: document.querySelector('.batch-actions'),
        batchMove: document.getElementById('batch-move'),
        batchTag: document.getElementById('batch-tag'),
        batchDelete: document.getElementById('batch-delete'),
        batchExport: document.getElementById('batch-export'),
        batchCancel: document.getElementById('batch-cancel'),
        timelineView: document.getElementById('timeline-view'),
        favoriteBtn: document.getElementById('favorite-btn'),
        reviewBtn: document.getElementById('review-btn'),
        commentBtn: document.getElementById('comment-btn'),
        commentSection: document.getElementById('comment-section'),
        commentContent: document.getElementById('comment-content'),
        saveCommentBtn: document.getElementById('save-comment-btn'),
        commentsList: document.getElementById('comments-list'),
        reviewModal: document.getElementById('review-modal'),
        backupModal: document.getElementById('backup-modal'),
        settingsModal: document.getElementById('settings-modal'),
        downloadLocalBtn: document.getElementById('download-local-btn'),
        settingsSaveBtn: document.getElementById('settings-save-btn'),
        settingsCancelBtn: document.getElementById('settings-cancel-btn'),
        kbNameInput: document.getElementById('kbName'),
        recentList: document.getElementById('recent-list'),
        favoriteList: document.getElementById('favorite-list'),
        reviewList: document.getElementById('review-list'),
        toggleRightPanelBtn: document.querySelector('.toggle-right-panel-btn'),
        rightPanel: document.querySelector('.right-panel'),
        kbLogoInput: document.getElementById('kbLogoInput'),
        helpBtn: document.querySelector('.help-btn'),
        helpModal: document.getElementById('help-modal')
    };
    
    console.log('Elements initialized:', elements);
}

// 初始化事件监听器
function initEventListeners() {
    // 新增知识按钮
    elements.addKnowledgeBtn.addEventListener('click', showAddKnowledgeModal);
    
    // 悬浮速记按钮
    elements.floatingBtn.addEventListener('click', showQuickNoteModal);
    
    // 关闭弹窗 - 为新增知识弹窗绑定事件
    const addKnowledgeCloseBtn = elements.addKnowledgeModal.querySelector('.close-btn');
    const addKnowledgeCancelBtn = elements.addKnowledgeModal.querySelector('.cancel-btn');
    const addKnowledgeSaveBtn = elements.addKnowledgeModal.querySelector('.save-btn');
    
    if (addKnowledgeCloseBtn) {
        addKnowledgeCloseBtn.addEventListener('click', hideAddKnowledgeModal);
    }
    if (addKnowledgeCancelBtn) {
        addKnowledgeCancelBtn.addEventListener('click', hideAddKnowledgeModal);
    }
    if (addKnowledgeSaveBtn) {
        addKnowledgeSaveBtn.addEventListener('click', saveKnowledge);
    }
    
    // 点击弹窗外部关闭
    elements.addKnowledgeModal.addEventListener('click', function(e) {
        if (e.target === this) {
            hideAddKnowledgeModal();
        }
    });
    
    // 分类导航
    elements.categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            switchCategory(this);
        });
    });
    
    // 子分类导航
    elements.subcategoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            switchSubcategory(this);
        });
    });
    
    // 子分类切换按钮
    elements.toggleSubcategoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            toggleSubcategory(this);
        });
    });
    
    // 新建子分类按钮
    elements.addSubcategoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            addSubcategory(this);
        });
    });
    
    // 分类选择器变化
    elements.categorySelect.addEventListener('change', function() {
        updateSubcategorySelect(this.value);
    });
    
    // 新建二级分类按钮
    if (elements.addSubcategoryBtn) {
        elements.addSubcategoryBtn.addEventListener('click', function() {
            const categoryId = elements.categorySelect.value;
            if (categoryId && categoryId !== 'all') {
                const subcategoryName = prompt('请输入新的二级分类名称:');
                if (subcategoryName && subcategoryName.trim()) {
                    const category = categoryData.find(c => c.id === categoryId);
                    if (category) {
                        const newSubcategory = {
                            id: Date.now().toString(),
                            name: subcategoryName.trim()
                        };
                        category.subcategories.push(newSubcategory);
                        
                        // 更新子分类选择器
                        updateSubcategorySelect(categoryId);
                        
                        // 更新左侧分类导航
                        initSubcategories();
                        
                        showToast('二级分类添加成功');
                    }
                }
            } else {
                showToast('请先选择一个分类', 'error');
            }
        });
    }
    
    // 标签输入框事件
    if (elements.tagsInput) {
        // 显示标签下拉列表
        elements.tagsInput.addEventListener('focus', function() {
            renderTagsDropdown();
            elements.tagsDropdown.classList.add('show');
        });
        
        // 隐藏标签下拉列表
        elements.tagsInput.addEventListener('blur', function() {
            setTimeout(() => {
                elements.tagsDropdown.classList.remove('show');
            }, 200);
        });
    }
    
    // 标签搜索事件
    if (elements.tagsSearch) {
        elements.tagsSearch.addEventListener('input', function() {
            renderTagsDropdown(this.value);
        });
    }
    
    // 点击标签项事件（委托）
    if (elements.tagsList) {
        elements.tagsList.addEventListener('click', function(e) {
            const tagItem = e.target.closest('.tag-item');
            if (tagItem) {
                const tag = tagItem.textContent.trim();
                addTagToInput(tag, e);
            }
        });
    }
    
    // 搜索功能
    elements.searchBtn.addEventListener('click', searchByContent);
    elements.searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchByContent();
        }
    });
    
    // 折叠侧边栏
    elements.toggleSidebarBtn.addEventListener('click', toggleSidebar);
    
    // 折叠右侧面板
    elements.toggleRightPanelBtn.addEventListener('click', toggleRightPanel);
    
    // 新增分类
    elements.addCategoryBtn.addEventListener('click', addCategory);
    
    // 导入功能
    elements.importBtn.addEventListener('click', function() {
        elements.fileImport.click();
    });
    
    // 文件导入
    elements.fileImport.addEventListener('change', handleFileImport);
    
    // 返回按钮
    elements.backBtn.addEventListener('click', showKnowledgeList);
    
    // 编辑按钮
    elements.editBtn.addEventListener('click', editKnowledge);
    
    // 删除按钮
    elements.deleteBtn.addEventListener('click', deleteKnowledge);
    
    // 收藏按钮
    elements.favoriteBtn.addEventListener('click', toggleFavorite);
    
    // 回顾提醒按钮
    elements.reviewBtn.addEventListener('click', showReviewModal);
    
    // 复盘批注按钮
    elements.commentBtn.addEventListener('click', toggleCommentSection);
    
    // 保存批注按钮
    elements.saveCommentBtn.addEventListener('click', saveComment);
    
    // 工具栏按钮
    elements.toolbarBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            handleToolbarAction(this.dataset.action);
        });
    });
    
    // 视图切换按钮
    elements.viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            switchView(this.dataset.view);
        });
    });
    
    // 时间轴筛选
    elements.timelineFilter.addEventListener('change', function() {
        const filterValue = this.value;
        if (filterValue === 'category') {
            // 按创建时间排序
            const sortedData = [...knowledgeData].sort((a, b) => {
                // 按创建时间降序排序（最新的在前）
                return new Date(b.date) - new Date(a.date);
            });
            renderKnowledgeList(sortedData);
        } else if (filterValue === 'tag') {
            // 按标签名称排序
            // 这里需要实现按标签排序的逻辑
            // 由于一个笔记可能有多个标签，我们按第一个标签排序
            const sortedData = [...knowledgeData].sort((a, b) => {
                const tagA = a.tags && a.tags.length > 0 ? a.tags[0] : '';
                const tagB = b.tags && b.tags.length > 0 ? b.tags[0] : '';
                const tagCompare = tagA.localeCompare(tagB);
                if (tagCompare !== 0) {
                    return tagCompare;
                }
                // 标签相同则按标题排序
                return a.title.localeCompare(b.title);
            });
            renderKnowledgeList(sortedData);
        } else {
            // 全部，按默认顺序
            renderKnowledgeList(knowledgeData);
        }
    });
    
    // 批量操作切换
    elements.batchToggle.addEventListener('click', toggleBatchMode);
    
    // 批量操作按钮
    elements.batchCancel.addEventListener('click', toggleBatchMode);
    elements.batchMove.addEventListener('click', batchMove);
    elements.batchTag.addEventListener('click', batchAddTag);
    elements.batchDelete.addEventListener('click', batchDelete);
    elements.batchExport.addEventListener('click', batchExport);
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            elements.searchInput.focus();
        }
    });
    
    // 其他功能按钮
    elements.backupBtn.addEventListener('click', showBackupModal);
    
    elements.feedbackBtn.addEventListener('click', function() {
        showToast('反馈功能开发中');
    });
    
    elements.settingsBtn.addEventListener('click', showSettingsModal);
    
    // 使用说明按钮
    if (elements.helpBtn) {
        elements.helpBtn.addEventListener('click', showHelpModal);
    }
    
    // 知识库名称输入框事件
    if (elements.kbLogoInput) {
        elements.kbLogoInput.addEventListener('blur', function() {
            const newName = this.value.trim();
            if (newName) {
                // 保存到localStorage
                localStorage.setItem('kbName', newName);
                localStorage.setItem('hasSetKbName', 'true');
                
                // 更新页面标题
                document.title = newName;
                
                // 更新欢迎消息
                updateWelcomeMessage();
                
                // 显示成功提示
                showToast('知识库名称更新成功！');
            }
        });
    }
    
    // 备份弹窗
    if (elements.downloadLocalBtn) {
        elements.downloadLocalBtn.addEventListener('click', downloadLocalBackup);
    }
    
    // 备份弹窗关闭按钮
    const backupCloseBtn = document.querySelector('#backup-modal .close-btn');
    if (backupCloseBtn) {
        backupCloseBtn.addEventListener('click', hideBackupModal);
    }
    
    // 点击备份弹窗外部关闭
    if (elements.backupModal) {
        elements.backupModal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideBackupModal();
            }
        });
    }
    
    // 设置弹窗
    if (elements.settingsSaveBtn) {
        elements.settingsSaveBtn.addEventListener('click', saveSettings);
    }
    if (elements.settingsCancelBtn) {
        elements.settingsCancelBtn.addEventListener('click', hideSettingsModal);
    }
    
    // 设置弹窗关闭按钮
    const settingsCloseBtn = document.querySelector('#settings-modal .close-btn');
    if (settingsCloseBtn) {
        settingsCloseBtn.addEventListener('click', hideSettingsModal);
    }
    
    // 点击设置弹窗外部关闭
    if (elements.settingsModal) {
        elements.settingsModal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideSettingsModal();
            }
        });
    }
    
    // 使用说明弹窗的关闭按钮
    const helpCloseBtn = document.querySelector('#help-modal .close-btn');
    if (helpCloseBtn) {
        helpCloseBtn.addEventListener('click', hideHelpModal);
    }
    
    // 使用说明弹窗的取消按钮
    const helpCancelBtn = document.querySelector('#help-modal .cancel-btn');
    if (helpCancelBtn) {
        helpCancelBtn.addEventListener('click', hideHelpModal);
    }
    
    // 点击使用说明弹窗外部关闭
    if (elements.helpModal) {
        elements.helpModal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideHelpModal();
            }
        });
    }
    
    // 回顾提醒弹窗的保存按钮
    const reviewSaveBtn = elements.reviewModal.querySelector('.save-btn');
    if (reviewSaveBtn) {
        reviewSaveBtn.addEventListener('click', saveReviewReminder);
    }
    
    // 回顾提醒弹窗的取消按钮
    const reviewCancelBtn = elements.reviewModal.querySelector('.cancel-btn');
    if (reviewCancelBtn) {
        reviewCancelBtn.addEventListener('click', hideReviewModal);
    }
    
    // 回顾提醒弹窗的关闭按钮
    const reviewCloseBtn = elements.reviewModal.querySelector('.close-btn');
    if (reviewCloseBtn) {
        reviewCloseBtn.addEventListener('click', hideReviewModal);
    }
    
    // 点击回顾提醒弹窗外部关闭
    if (elements.reviewModal) {
        elements.reviewModal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideReviewModal();
            }
        });
    }
}

// 显示新增知识弹窗
function showAddKnowledgeModal() {
    elements.addKnowledgeModal.classList.add('show');
}

// 隐藏新增知识弹窗
function hideAddKnowledgeModal() {
    elements.addKnowledgeModal.classList.remove('show');
    // 重置表单
    document.querySelector('form').reset();
}

// 保存知识
function saveKnowledge(e) {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const category = document.getElementById('category').value;
    const subcategory = document.getElementById('subcategory').value;
    const content = document.getElementById('content').innerHTML;
    const tags = document.getElementById('tags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
    const privacy = document.getElementById('privacy').value;
    
    if (!title || !content) {
        showToast('请填写标题和内容', 'error');
        return;
    }
    
    // 转换分类
    const categoryMap = {
        'all': '全部',
        'life': '生活感悟随笔',
        'book': '书籍阅读笔记',
        'wechat': '公众号推文',
        'xiaohongshu': '小红书笔记',
        'work': '工作技能类文档'
    };
    
    // 创建新知识
    const newKnowledge = {
        id: Date.now(),
        title: title,
        category: categoryMap[category],
        subcategory: subcategory,
        content: content,
        tags: tags,
        date: new Date().toISOString().split('T')[0],
        isFavorite: false,
        isPrivate: privacy === 'private',
        lastAccessed: new Date().toISOString().split('T')[0],
        reviewReminder: null,
        comments: []
    };
    
    // 添加到数据
    knowledgeData.unshift(newKnowledge);
    
    // 更新知识列表
    renderKnowledgeList(knowledgeData);
    
    // 更新最近访问和收藏列表
    updateRecentAndFavoriteLists();
    
    // 保存数据到localStorage
    saveDataToLocalStorage();
    
    // 隐藏弹窗
    hideAddKnowledgeModal();
    
    // 显示成功提示
    showToast('知识保存成功');
}

// 新建子分类
function addSubcategory(btn) {
    const categoryItem = btn.closest('.category-item');
    const categoryName = categoryItem.querySelector('.category-link').textContent.trim();
    const subcategoryName = prompt('请输入子分类名称:');
    
    if (subcategoryName && subcategoryName.trim()) {
        const category = categoryData.find(c => c.name === categoryName);
        if (category) {
            const newSubcategory = {
                id: Date.now().toString(),
                name: subcategoryName.trim()
            };
            category.subcategories.push(newSubcategory);
            
            // 更新子分类列表
            const subcategoryList = categoryItem.querySelector('.subcategory-list');
            const subcategoryItems = subcategoryList.querySelectorAll('.subcategory-item');
            const addSubcategoryItem = subcategoryList.querySelector('.add-subcategory-item');
            
            const newSubcategoryElement = document.createElement('li');
            newSubcategoryElement.className = 'subcategory-item';
            newSubcategoryElement.innerHTML = `
                <a href="#" class="subcategory-link">${subcategoryName.trim()}</a>
            `;
            
            // 插入到添加按钮之前
            subcategoryList.insertBefore(newSubcategoryElement, addSubcategoryItem);
            
            // 更新子分类链接的事件监听器
            const newSubcategoryLink = newSubcategoryElement.querySelector('.subcategory-link');
            newSubcategoryLink.addEventListener('click', function(e) {
                e.preventDefault();
                switchSubcategory(this);
            });
            
            showToast('子分类添加成功');
        }
    }
}

// 切换视图
function switchView(view) {
    // 移除所有视图按钮的活动状态
    elements.viewBtns.forEach(btn => btn.classList.remove('active'));
    // 添加当前视图按钮的活动状态
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    // 隐藏所有视图
    elements.knowledgeList.style.display = 'none';
    elements.timelineView.style.display = 'none';
    elements.knowledgeDetail.style.display = 'none';
    elements.relatedContent.style.display = 'none';
    
    // 显示当前视图
    if (view === 'list') {
        elements.knowledgeList.style.display = 'flex';
        renderKnowledgeList(knowledgeData);
    } else if (view === 'timeline') {
        elements.timelineView.style.display = 'block';
        renderTimelineView();
    }
}

// 渲染时间轴视图
function renderTimelineView() {
    const filter = elements.timelineFilter.value;
    let filteredData = [...knowledgeData];
    
    // 按日期排序
    filteredData.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // 按年份和月份分组
    const groupedData = filteredData.reduce((groups, item) => {
        const date = new Date(item.date);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const monthName = new Date(0, month - 1).toLocaleString('zh-CN', { month: 'long' });
        
        if (!groups[year]) {
            groups[year] = {};
        }
        if (!groups[year][month]) {
            groups[year][month] = {
                name: monthName,
                items: []
            };
        }
        
        groups[year][month].items.push(item);
        return groups;
    }, {});
    
    // 渲染时间轴
    elements.timelineView.innerHTML = Object.keys(groupedData).sort((a, b) => b - a).map(year => `
        <div class="timeline-year">
            <h3>${year}</h3>
            ${Object.keys(groupedData[year]).sort((a, b) => b - a).map(month => `
                <div class="timeline-month">
                    <h4>${groupedData[year][month].name}</h4>
                    ${groupedData[year][month].items.map(item => `
                        <div class="timeline-item" onclick="showKnowledgeDetail(${item.id})">
                            <div class="timeline-content">
                                <h5>${item.title}</h5>
                                <p>${item.content.replace(/<[^>]*>/g, '').substring(0, 80)}...</p>
                                <div class="timeline-meta">
                                    <span>${item.date}</span>
                                    <span class="category-tag">${item.category}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>
    `).join('');
}

// 切换批量操作模式
function toggleBatchMode() {
    const batchActions = elements.batchActions;
    const isBatchMode = batchActions.style.display !== 'none';
    
    if (isBatchMode) {
        // 退出批量模式
        batchActions.style.display = 'none';
        elements.batchToggle.textContent = '批量操作';
        
        // 移除复选框
        document.querySelectorAll('.batch-checkbox').forEach(checkbox => checkbox.remove());
        
        // 恢复知识条目的点击事件
        document.querySelectorAll('.knowledge-item').forEach(item => {
            item.style.pointerEvents = 'auto';
            item.classList.remove('selected');
        });
    } else {
        // 进入批量模式
        batchActions.style.display = 'flex';
        elements.batchToggle.textContent = '取消';
        
        // 添加复选框
        document.querySelectorAll('.knowledge-item').forEach(item => {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'batch-checkbox';
            item.appendChild(checkbox);
            
            // 禁用知识条目的点击事件
            item.style.pointerEvents = 'none';
            
            // 添加复选框的点击事件，防止冒泡
            checkbox.style.pointerEvents = 'auto';
            checkbox.addEventListener('click', function(e) {
                e.stopPropagation();
                if (this.checked) {
                    item.classList.add('selected');
                } else {
                    item.classList.remove('selected');
                }
            });
        });
    }
}

// 批量移动分类
function batchMove() {
    const selectedItems = getSelectedItems();
    if (selectedItems.length === 0) {
        showToast('请选择需要操作的笔记', 'error');
        return;
    }
    
    // 创建分类选择弹出框
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>移动分类</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label for="batch-category-select">选择目标分类</label>
                    <select id="batch-category-select" class="filter-select">
                        ${categoryData.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-actions">
                    <button class="cancel-btn">取消</button>
                    <button class="save-btn">确定</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // 绑定关闭按钮事件
    const closeBtn = modal.querySelector('.close-btn');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const saveBtn = modal.querySelector('.save-btn');
    
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    cancelBtn.addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    saveBtn.addEventListener('click', function() {
        const categorySelect = document.getElementById('batch-category-select');
        const targetCategory = categorySelect.value;
        
        if (targetCategory) {
            selectedItems.forEach(item => {
                item.category = targetCategory;
            });
            
            renderKnowledgeList(knowledgeData);
            saveDataToLocalStorage();
            toggleBatchMode();
            document.body.removeChild(modal);
            showToast('批量移动分类成功');
        } else {
            showToast('请选择目标分类', 'error');
        }
    });
    
    // 点击弹窗外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            document.body.removeChild(modal);
        }
    });
}

// 批量添加标签
function batchAddTag() {
    const selectedItems = getSelectedItems();
    if (selectedItems.length === 0) {
        showToast('请选择要添加标签的内容', 'error');
        return;
    }
    
    // 获取所有现有标签
    const allTags = getAllTags();
    
    // 创建标签选择弹出框
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>添加标签</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>选择标签</label>
                    <div class="tags-container" style="max-height: 200px; overflow-y: auto; border: 1px solid #e0e0e0; border-radius: 4px; padding: 10px; margin-bottom: 15px;">
                        ${allTags.length > 0 ? allTags.map(tag => `
                            <div style="display: inline-block; margin: 5px;">
                                <input type="checkbox" id="tag-${tag}" value="${tag}">
                                <label for="tag-${tag}" style="margin-left: 5px;">${tag}</label>
                            </div>
                        `).join('') : '<p style="text-align: center; color: #999;">暂无标签</p>'}
                    </div>
                </div>
                <div class="form-group">
                    <label for="new-tag">或输入新标签</label>
                    <input type="text" id="new-tag" placeholder="输入新标签">
                </div>
                <div class="form-actions">
                    <button class="cancel-btn">取消</button>
                    <button class="save-btn">确定</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // 绑定关闭按钮事件
    const closeBtn = modal.querySelector('.close-btn');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const saveBtn = modal.querySelector('.save-btn');
    
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    cancelBtn.addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    saveBtn.addEventListener('click', function() {
        const selectedTags = [];
        
        // 获取选中的现有标签
        const checkboxes = modal.querySelectorAll('input[type="checkbox"]:checked');
        checkboxes.forEach(checkbox => {
            selectedTags.push(checkbox.value);
        });
        
        // 获取新输入的标签
        const newTagInput = document.getElementById('new-tag');
        const newTag = newTagInput.value.trim();
        if (newTag) {
            selectedTags.push(newTag);
        }
        
        if (selectedTags.length > 0) {
            selectedItems.forEach(item => {
                selectedTags.forEach(tag => {
                    if (!item.tags.includes(tag)) {
                        item.tags.push(tag);
                    }
                });
            });
            
            renderKnowledgeList(knowledgeData);
            saveDataToLocalStorage();
            toggleBatchMode();
            document.body.removeChild(modal);
            showToast('批量添加标签成功');
        } else {
            showToast('请选择或输入标签', 'error');
        }
    });
    
    // 点击弹窗外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            document.body.removeChild(modal);
        }
    });
}

// 批量删除
function batchDelete() {
    const selectedItems = getSelectedItems();
    if (selectedItems.length === 0) {
        showToast('请选择要删除的内容', 'error');
        return;
    }
    
    if (confirm(`确定要删除${selectedItems.length}条内容吗？`)) {
        selectedItems.forEach(item => {
            knowledgeData = knowledgeData.filter(k => k.id !== item.id);
        });
        renderKnowledgeList(knowledgeData);
        updateRecentAndFavoriteLists();
        saveDataToLocalStorage();
        toggleBatchMode();
        showToast('批量删除成功');
    }
}

// 批量导出
function batchExport() {
    const selectedItems = getSelectedItems();
    showToast('功能尚在开发中，敬请期待');
}

// 获取选中的项目
function getSelectedItems() {
    const checkboxes = document.querySelectorAll('.batch-checkbox:checked');
    const selectedItems = [];
    
    checkboxes.forEach(checkbox => {
        const item = checkbox.closest('.knowledge-item');
        const title = item.querySelector('h3').textContent;
        const knowledge = knowledgeData.find(k => k.title === title);
        if (knowledge) {
            selectedItems.push(knowledge);
        }
    });
    
    return selectedItems;
}

// 切换收藏状态
function toggleFavorite() {
    const title = elements.detailTitle.textContent;
    const knowledge = knowledgeData.find(item => item.title === title);
    if (knowledge) {
        knowledge.isFavorite = !knowledge.isFavorite;
        const icon = elements.favoriteBtn.querySelector('i');
        if (knowledge.isFavorite) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#ffc107';
            showToast('已添加到收藏');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            icon.style.color = '';
            showToast('已从收藏中移除');
        }
        updateRecentAndFavoriteLists();
    }
}

// 显示回顾提醒设置弹窗
function showReviewModal() {
    // 设置日期输入框的最小日期为今天
    const today = new Date().toISOString().split('T')[0];
    const reviewDateInput = document.getElementById('review-date');
    if (reviewDateInput) {
        reviewDateInput.min = today;
    }
    
    // 显示原本设置的回顾时间
    const title = elements.detailTitle.textContent;
    const knowledge = knowledgeData.find(item => item.title === title);
    if (knowledge && knowledge.reviewReminder) {
        if (reviewDateInput) {
            reviewDateInput.value = knowledge.reviewReminder;
        }
    } else {
        // 如果没有设置过回顾时间，默认为今天
        if (reviewDateInput) {
            reviewDateInput.value = today;
        }
    }
    
    elements.reviewModal.classList.add('show');
}

// 隐藏回顾提醒弹窗
function hideReviewModal() {
    elements.reviewModal.classList.remove('show');
}

// 保存回顾提醒
function saveReviewReminder(e) {
    // 阻止表单默认提交行为
    if (e) {
        e.preventDefault();
    }
    
    // 使用标题获取当前知识，与showReviewModal函数保持一致
    const title = elements.detailTitle.textContent;
    const knowledge = knowledgeData.find(item => item.title === title);
    if (!knowledge) {
        showToast('未找到对应的知识条目', 'error');
        return;
    }
    
    const reviewDateInput = document.getElementById('review-date');
    if (!reviewDateInput) {
        showToast('日期输入框未找到', 'error');
        return;
    }
    
    const reviewDate = reviewDateInput.value;
    if (!reviewDate) {
        showToast('请选择回顾时间', 'error');
        return;
    }
    
    // 验证日期是否早于今天
    const today = new Date().toISOString().split('T')[0];
    if (reviewDate < today) {
        showToast('不能选择早于今天的日期', 'error');
        return;
    }
    
    // 保存回顾提醒时间
    knowledge.reviewReminder = reviewDate;
    
    // 保存数据到localStorage
    saveDataToLocalStorage();
    
    // 更新知识详情页的提醒时间显示
    const detailReviewTime = document.getElementById('detail-review-time');
    if (detailReviewTime) {
        detailReviewTime.textContent = `提醒时间: ${reviewDate}`;
    }
    
    // 更新右侧待回顾列表
    updateRecentAndFavoriteLists();
    
    // 隐藏弹窗
    hideReviewModal();
    
    // 显示成功提示
    showToast('已添加到待回顾列表');
}

// 切换复盘批注 section
function toggleCommentSection() {
    const commentSection = elements.commentSection;
    if (commentSection.style.display === 'none') {
        commentSection.style.display = 'block';
    } else {
        commentSection.style.display = 'none';
    }
}

// 保存批注
function saveComment() {
    console.log('Save comment function called');
    
    // 检查元素是否存在
    if (!elements.detailTitle) {
        console.error('detailTitle element not found');
        return;
    }
    
    if (!elements.commentContent) {
        console.error('commentContent element not found');
        return;
    }
    
    if (!elements.commentsList) {
        console.error('commentsList element not found');
        return;
    }
    
    const title = elements.detailTitle.textContent;
    console.log('Current detail title:', title);
    
    const knowledge = knowledgeData.find(item => item.title === title);
    console.log('Found knowledge:', knowledge);
    
    const commentContent = elements.commentContent.value;
    console.log('Comment content:', commentContent);
    
    if (knowledge && commentContent.trim()) {
        console.log('Saving comment...');
        const newComment = {
            id: Date.now(),
            content: commentContent.trim(),
            date: new Date().toISOString().split('T')[0]
        };
        console.log('New comment:', newComment);
        
        // 确保comments数组存在
        if (!knowledge.comments) {
            knowledge.comments = [];
            console.log('Created comments array for knowledge item');
        }
        
        knowledge.comments.push(newComment);
        console.log('Comments after push:', knowledge.comments);
        
        // 更新批注列表
        renderComments(knowledge.comments);
        
        // 清空输入框
        elements.commentContent.value = '';
        
        showToast('批注保存成功');
    } else {
        console.log('Save comment failed:', { knowledge: !!knowledge, content: !!commentContent.trim() });
        if (!knowledge) {
            showToast('未找到对应的知识条目', 'error');
        } else if (!commentContent.trim()) {
            showToast('请输入批注内容', 'error');
        }
    }
}

// 删除批注
function deleteComment(commentId) {
    console.log('Delete comment function called with id:', commentId);
    
    // 检查元素是否存在
    if (!elements.detailTitle) {
        console.error('detailTitle element not found');
        return;
    }
    
    const title = elements.detailTitle.textContent;
    console.log('Current detail title:', title);
    
    const knowledge = knowledgeData.find(item => item.title === title);
    console.log('Found knowledge:', knowledge);
    
    if (knowledge && knowledge.comments) {
        console.log('Deleting comment with id:', commentId);
        const initialLength = knowledge.comments.length;
        knowledge.comments = knowledge.comments.filter(comment => comment.id !== commentId);
        
        if (knowledge.comments.length < initialLength) {
            console.log('Comment deleted successfully');
            // 更新批注列表
            renderComments(knowledge.comments);
            showToast('批注删除成功');
        } else {
            console.log('Comment not found');
            showToast('未找到要删除的批注', 'error');
        }
    } else {
        console.log('Delete comment failed:', { knowledge: !!knowledge, comments: knowledge ? !!knowledge.comments : false });
        if (!knowledge) {
            showToast('未找到对应的知识条目', 'error');
        } else if (!knowledge.comments) {
            showToast('没有批注可以删除', 'error');
        }
    }
}

// 渲染批注列表
function renderComments(comments) {
    elements.commentsList.innerHTML = comments.map(comment => `
        <div class="comment-item" data-comment-id="${comment.id}">
            <div class="comment-header">
                <div class="comment-date">${comment.date}</div>
                <button class="delete-comment-btn" onclick="deleteComment(${comment.id})"><i class="fas fa-trash"></i></button>
            </div>
            <div class="comment-text">${comment.content}</div>
        </div>
    `).join('');
}

// 更新最近访问和收藏列表
function updateRecentAndFavoriteLists() {
    console.log('Updating recent and favorite lists');
    // 更新最近访问列表
    recentAccess = knowledgeData
        .sort((a, b) => new Date(b.lastAccessed || b.date) - new Date(a.lastAccessed || a.date))
        .slice(0, 5);
    
    elements.recentList.innerHTML = recentAccess.map(item => `
        <li><a href="#" onclick="showKnowledgeDetail(${item.id})">${item.title}</a></li>
    `).join('');
    
    // 显示最近访问列表（如果有内容）
    if (recentAccess.length > 0) {
        elements.recentList.style.display = 'block';
        const recentTitle = elements.recentList.previousElementSibling;
        if (recentTitle) {
            recentTitle.classList.remove('collapsed');
        }
    }
    
    // 更新收藏列表
    favoriteList = knowledgeData
        .filter(item => item.isFavorite)
        .slice(0, 5);
    
    elements.favoriteList.innerHTML = favoriteList.map(item => `
        <li><a href="#" onclick="showKnowledgeDetail(${item.id})">${item.title}</a></li>
    `).join('');
    
    // 显示收藏列表（如果有内容）
    if (favoriteList.length > 0) {
        elements.favoriteList.style.display = 'block';
        const favoriteTitle = elements.favoriteList.previousElementSibling;
        if (favoriteTitle) {
            favoriteTitle.classList.remove('collapsed');
        }
    }
    
    // 更新待回顾列表
    console.log('Knowledge data:', knowledgeData);
    const reviewItems = knowledgeData
        .filter(item => item.reviewReminder)
        .sort((a, b) => new Date(a.reviewReminder) - new Date(b.reviewReminder)) // 按提醒时间正序排列
        .slice(0, 5);
    
    console.log('Review items:', reviewItems);
    elements.reviewList.innerHTML = reviewItems.map(item => {
        const isExpired = new Date(item.reviewReminder) <= new Date();
        return `
            <li>
                <span class="review-time ${isExpired ? 'expired' : ''}">${item.reviewReminder}${isExpired ? ' (已过期)' : ''}</span>
                <a href="#" onclick="showKnowledgeDetail(${item.id})">${item.title}</a>
            </li>
        `;
    }).join('');
    
    // 显示待回顾列表（如果有内容）
    if (reviewItems.length > 0) {
        elements.reviewList.style.display = 'block';
        const reviewTitle = elements.reviewList.previousElementSibling;
        if (reviewTitle) {
            reviewTitle.classList.remove('collapsed');
        }
    }
    
    console.log('Review list updated');
}

// 显示快速笔记弹窗
function showQuickNoteModal() {
    // 重置表单
    document.querySelector('form').reset();
    // 设置默认分类为生活感悟随笔
    document.getElementById('category').value = 'life';
    // 更新子分类选择器
    updateSubcategorySelect('life');
    // 显示弹窗
    elements.addKnowledgeModal.classList.add('show');
    // 聚焦到标题输入框
    document.getElementById('title').focus();
}

// 处理工具栏操作
function handleToolbarAction(action) {
    switch (action) {
        case 'bold':
            document.execCommand('bold', false, null);
            break;
        case 'italic':
            document.execCommand('italic', false, null);
            break;
        case 'list-ul':
            document.execCommand('insertUnorderedList', false, null);
            break;
        case 'list-ol':
            document.execCommand('insertOrderedList', false, null);
            break;
        case 'image':
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        document.execCommand('insertImage', false, e.target.result);
                    };
                    reader.readAsDataURL(file);
                }
            });
            input.click();
            break;
        case 'paste-link':
            const url = prompt('请输入链接：');
            if (url) {
                // 模拟抓取链接内容
                showToast('链接内容抓取功能开发中');
            }
            break;
    }
}

// 搜索内容
function searchByContent() {
    const keyword = elements.searchInput.value.trim().toLowerCase();
    
    if (!keyword) {
        // 按标题字母排序
        const sortedData = [...knowledgeData].sort((a, b) => a.title.localeCompare(b.title));
        renderKnowledgeList(sortedData);
        return;
    }
    
    // 搜索标题、内容、标签
    const filteredData = knowledgeData.filter(item => {
        return item.title.toLowerCase().includes(keyword) ||
               item.content.toLowerCase().includes(keyword) ||
               item.tags.some(tag => tag.toLowerCase().includes(keyword));
    });
    
    // 按标题字母排序
    const sortedData = filteredData.sort((a, b) => a.title.localeCompare(b.title));
    
    // 更新知识列表
    renderKnowledgeList(sortedData, `搜索结果: ${keyword}`);
}

// 显示知识详情
function showKnowledgeDetail(id) {
    const knowledge = knowledgeData.find(item => item.id === id);
    if (!knowledge) return;
    
    // 保存当前知识ID
    currentKnowledgeId = id;
    
    // 更新最近访问时间
    knowledge.lastAccessed = new Date().toISOString().split('T')[0];
    updateRecentAndFavoriteLists();
    
    // 显示详情页
    elements.knowledgeList.style.display = 'none';
    elements.knowledgeDetail.style.display = 'block';
    elements.timelineView.style.display = 'none';
    
    // 隐藏批量操作和筛选选项
    const viewSwitcher = document.querySelector('.view-switcher');
    if (viewSwitcher) {
        viewSwitcher.style.display = 'none';
    }
    
    // 隐藏左侧分类导航
    elements.sidebar.style.display = 'none';
    const container = document.querySelector('.knowledge-base-container');
    container.classList.add('sidebar-collapsed', 'detail-view');
    // 移除内联样式，使用CSS类控制布局
    container.style.gridTemplateColumns = '';
    
    // 确保顶部导航栏的操作按钮显示完整
    const topNav = document.querySelector('.top-nav');
    if (topNav) {
        topNav.style.display = 'flex';
        topNav.style.alignItems = 'center';
        topNav.style.justifyContent = 'space-between';
    }
    
    const actionButtons = document.querySelector('.action-buttons');
    if (actionButtons) {
        actionButtons.style.display = 'flex';
        actionButtons.style.gap = '10px';
    }
    
    // 填充详情数据
    elements.detailTitle.textContent = knowledge.title;
    elements.detailCategory.textContent = knowledge.category + (knowledge.subcategory ? ' > ' + knowledge.subcategory : '');
    elements.detailDate.textContent = knowledge.date;
    elements.detailContent.innerHTML = knowledge.content;
    elements.detailTags.innerHTML = knowledge.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    // 显示提醒时间
    const detailReviewTime = document.getElementById('detail-review-time');
    if (detailReviewTime) {
        if (knowledge.reviewReminder) {
            detailReviewTime.textContent = `提醒时间: ${knowledge.reviewReminder}`;
        } else {
            detailReviewTime.textContent = '';
        }
    }
    
    // 显示私密徽章
    const detailPrivate = document.getElementById('detail-private');
    if (detailPrivate) {
        if (knowledge.isPrivate) {
            detailPrivate.style.display = 'inline-block';
        } else {
            detailPrivate.style.display = 'none';
        }
    }
    
    // 更新收藏按钮状态
    const favoriteIcon = elements.favoriteBtn.querySelector('i');
    if (knowledge.isFavorite) {
        favoriteIcon.classList.remove('far');
        favoriteIcon.classList.add('fas');
        favoriteIcon.style.color = '#ffc107';
    } else {
        favoriteIcon.classList.remove('fas');
        favoriteIcon.classList.add('far');
        favoriteIcon.style.color = '';
    }
    
    // 渲染批注列表
    renderComments(knowledge.comments);
    
    // 显示相关内容
    showRelatedContent(knowledge);
}

// 显示知识列表
function showKnowledgeList() {
    elements.knowledgeDetail.style.display = 'none';
    elements.knowledgeList.style.display = 'flex';
    elements.relatedContent.style.display = 'none';
    
    // 显示批量操作和筛选选项
    const viewSwitcher = document.querySelector('.view-switcher');
    if (viewSwitcher) {
        viewSwitcher.style.display = 'flex';
    }
    
    // 显示左侧分类导航
    elements.sidebar.style.display = 'block';
    const container = document.querySelector('.knowledge-base-container');
    container.classList.remove('sidebar-collapsed', 'detail-view');
    container.style.gridTemplateColumns = '15% 65% 20%';
}

// 编辑知识
function editKnowledge() {
    // 获取当前知识ID
    const title = elements.detailTitle.textContent;
    const knowledge = knowledgeData.find(item => item.title === title);
    if (!knowledge) return;
    
    // 填充表单
    document.getElementById('title').value = knowledge.title;
    
    // 转换分类为ID
    const categoryMap = {
        '生活感悟随笔': 'life',
        '书籍阅读笔记': 'book',
        '公众号推文': 'wechat',
        '小红书笔记': 'xiaohongshu',
        '工作技能类文档': 'work'
    };
    document.getElementById('category').value = categoryMap[knowledge.category];
    
    // 更新子分类选择器
    updateSubcategorySelect(categoryMap[knowledge.category]);
    document.getElementById('subcategory').value = knowledge.subcategory;
    document.getElementById('content').innerHTML = knowledge.content;
    document.getElementById('tags').value = knowledge.tags.join(', ');
    
    // 加载私密状态
    document.getElementById('privacy').value = knowledge.isPrivate ? 'private' : 'public';
    
    // 显示弹窗
    elements.addKnowledgeModal.classList.add('show');
    
    // 删除原知识
    knowledgeData = knowledgeData.filter(item => item.id !== knowledge.id);
}

// 删除知识
function deleteKnowledge() {
    if (confirm('确定要删除这条知识吗？')) {
        const title = elements.detailTitle.textContent;
        knowledgeData = knowledgeData.filter(item => item.title !== title);
        showKnowledgeList();
        renderKnowledgeList(knowledgeData);
        showToast('知识删除成功');
    }
}

// 处理文件导入
function handleFileImport(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const content = e.target.result;
        // 创建新的知识条目
        const newKnowledge = {
            id: Date.now(),
            title: file.name,
            category: '工作技能类文档',
            subcategory: '',
            content: `<p>${content.replace(/\n/g, '</p><p>')}</p>`,
            tags: ['导入', '文档'],
            date: new Date().toISOString().split('T')[0]
        };
        
        // 添加到数据
        knowledgeData.unshift(newKnowledge);
        
        // 更新知识列表
        renderKnowledgeList(knowledgeData);
        
        // 显示成功提示
        showToast('文件导入成功');
    }
    
    if (file.type.includes('text')) {
        reader.readAsText(file);
    } else {
        showToast('暂不支持该文件类型', 'error');
    }
}

// 随机显示学习类祝福语
function showRandomInspiration() {
    if (!elements.inspirationMessage) return;
    
    // 随机生成一个索引，确保与上一次不同
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * inspirationMessages.length);
    } while (randomIndex === lastInspirationIndex);
    
    // 更新上一次的索引
    lastInspirationIndex = randomIndex;
    
    // 显示祝福语
    elements.inspirationMessage.textContent = inspirationMessages[randomIndex];
}

// 显示相关内容
function showRelatedContent(knowledge) {
    // 基于标签和分类查找相关内容
    const related = knowledgeData.filter(item => {
        if (item.id === knowledge.id) return false;
        // 检查标签是否有交集
        const tagIntersection = item.tags.filter(tag => knowledge.tags.includes(tag));
        // 检查分类是否相同
        const sameCategory = item.category === knowledge.category;
        return tagIntersection.length > 0 || sameCategory;
    }).slice(0, 5);
    
    if (related.length > 0) {
        elements.relatedContent.style.display = 'block';
        elements.relatedList.innerHTML = related.map(item => `
            <li><a href="#" onclick="showKnowledgeDetail(${item.id})">${item.title}</a></li>
        `).join('');
    } else {
        elements.relatedContent.style.display = 'none';
    }
}

// 切换子分类
function switchSubcategory(link) {
    // 移除所有活动状态
    document.querySelectorAll('.category-item, .subcategory-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 添加活动状态到子分类和父分类
    link.parentElement.classList.add('active');
    link.closest('.category-item').classList.add('active');
    
    // 隐藏笔记详情，显示列表视图
    elements.knowledgeDetail.style.display = 'none';
    elements.knowledgeList.style.display = 'flex';
    elements.relatedContent.style.display = 'none';
    
    // 获取子分类
    const subcategory = link.textContent.trim();
    const category = link.closest('.category-item').querySelector('.category-link').textContent.trim();
    
    // 筛选知识
    const filteredData = knowledgeData.filter(item => {
        return item.category === category && item.subcategory === subcategory;
    });
    
    // 更新知识列表
    renderKnowledgeList(filteredData);
}

// 切换子分类展开/折叠
function toggleSubcategory(btn) {
    btn.classList.toggle('collapsed');
    const subcategoryList = btn.nextElementSibling;
    subcategoryList.classList.toggle('collapsed');
}

// 更新子分类选择器
function updateSubcategorySelect(categoryId) {
    const subcategorySelect = elements.subcategorySelect;
    subcategorySelect.innerHTML = '<option value="">无</option>';
    
    if (categoryId === 'all') {
        return;
    }
    
    const category = categoryData.find(c => c.id === categoryId);
    if (category && category.subcategories.length > 0) {
        category.subcategories.forEach(subcat => {
            const option = document.createElement('option');
            option.value = subcat.name;
            option.textContent = subcat.name;
            subcategorySelect.appendChild(option);
        });
    }
    
    // 添加新建二级分类选项
    const addOption = document.createElement('option');
    addOption.value = 'new';
    addOption.textContent = '新建二级分类';
    subcategorySelect.appendChild(addOption);
    
    // 添加选择事件监听
    subcategorySelect.addEventListener('change', function() {
        if (this.value === 'new') {
            const subcategoryName = prompt('请输入新的二级分类名称:');
            if (subcategoryName && subcategoryName.trim()) {
                const category = categoryData.find(c => c.id === categoryId);
                if (category) {
                    const newSubcategory = {
                        id: Date.now().toString(),
                        name: subcategoryName.trim()
                    };
                    category.subcategories.push(newSubcategory);
                    
                    // 更新子分类选择器
                    updateSubcategorySelect(categoryId);
                    
                    // 更新左侧分类导航
                    initSubcategories();
                    
                    // 设置新创建的子分类为选中状态
                    subcategorySelect.value = subcategoryName.trim();
                    
                    showToast('二级分类添加成功');
                }
            } else {
                // 如果用户取消输入，重置选择
                this.value = '';
            }
        }
    }, { once: true });
}

// 切换分类
function switchCategory(link) {
    // 移除所有活动状态
    document.querySelectorAll('.category-item, .subcategory-item').forEach(item => {
        item.classList.remove('active');
    });
    link.parentElement.classList.add('active');
    
    // 隐藏笔记详情，显示列表视图
    elements.knowledgeDetail.style.display = 'none';
    elements.knowledgeList.style.display = 'flex';
    elements.relatedContent.style.display = 'none';
    
    // 获取分类
    const category = link.textContent.trim();
    
    // 筛选知识
    let filteredData = knowledgeData;
    if (category !== '全部') {
        filteredData = knowledgeData.filter(item => item.category === category);
    }
    
    // 按标题字母顺序排序
    const sortedData = filteredData.sort((a, b) => a.title.localeCompare(b.title));
    
    // 更新知识列表
    renderKnowledgeList(sortedData, category !== '全部' ? `分类: ${category}` : '');
}

// 按标签搜索
function searchByTag() {
    const keyword = elements.searchInput.value.trim().toLowerCase();
    
    if (!keyword) {
        renderKnowledgeList(knowledgeData);
        return;
    }
    
    // 搜索标签
    const filteredData = knowledgeData.filter(item => {
        return item.tags.some(tag => tag.toLowerCase().includes(keyword));
    });
    
    // 更新知识列表
    renderKnowledgeList(filteredData);
}

// 按标签过滤
function filterByTag(tag) {
    // 过滤包含该标签的知识
    const filteredData = knowledgeData.filter(item => {
        return item.tags.includes(tag);
    });
    
    // 按标题字母排序
    const sortedData = filteredData.sort((a, b) => a.title.localeCompare(b.title));
    
    // 更新知识列表
    renderKnowledgeList(sortedData, `标签: ${tag}`);
    
    // 显示过滤提示
    showToast(`已过滤显示标签 "${tag}" 的内容`);
}

// 折叠侧边栏
function toggleSidebar() {
    elements.sidebar.classList.toggle('collapsed');
    const container = document.querySelector('.knowledge-base-container');
    container.classList.toggle('sidebar-collapsed');
    const icon = elements.toggleSidebarBtn.querySelector('i');
    if (elements.sidebar.classList.contains('collapsed')) {
        icon.classList.remove('fa-chevron-left');
        icon.classList.add('fa-chevron-right');
    } else {
        icon.classList.remove('fa-chevron-right');
        icon.classList.add('fa-chevron-left');
    }
}

// 折叠右侧面板
function toggleRightPanel() {
    elements.rightPanel.classList.toggle('collapsed');
    const container = document.querySelector('.knowledge-base-container');
    container.classList.toggle('right-panel-collapsed');
    const icon = elements.toggleRightPanelBtn.querySelector('i');
    if (elements.rightPanel.classList.contains('collapsed')) {
        icon.classList.remove('fa-chevron-right');
        icon.classList.add('fa-chevron-left');
    } else {
        icon.classList.remove('fa-chevron-left');
        icon.classList.add('fa-chevron-right');
    }
}

// 新增分类
function addCategory() {
    const categoryName = prompt('请输入新分类名称:');
    if (categoryName && categoryName.trim()) {
        // 这里可以添加新分类到导航栏
        showToast('分类添加功能开发中');
    }
}

// 渲染知识列表
function renderKnowledgeList(data, categoryLabel = '') {
    const knowledgeList = document.getElementById('knowledge-list');
    
    if (data.length === 0) {
        knowledgeList.innerHTML = '<div class="empty-state">暂无知识内容</div>';
        return;
    }
    
    knowledgeList.innerHTML = data.map(item => `
        <div class="knowledge-item" onclick="showKnowledgeDetail(${item.id})">
            <div class="knowledge-header">
                <h3>${item.title}</h3>
                <span class="category-tag">${item.category}${item.subcategory ? ' > ' + item.subcategory : ''}</span>
            </div>
            <div class="knowledge-summary">${item.content.replace(/<[^>]*>/g, '').substring(0, 100)}...</div>
            <div class="knowledge-meta">
                <span class="date">${item.date}</span>
                <span class="tags">
                    ${item.tags.map(tag => `<span class="tag" onclick="filterByTag('${tag}'); event.stopPropagation();">${tag}</span>`).join('')}
                </span>
            </div>
        </div>
    `).join('');
}

// 显示备份弹窗
function showBackupModal() {
    showToast('功能尚在开发中，敬请期待');
}

// 隐藏备份弹窗
function hideBackupModal() {
    elements.backupModal.classList.remove('show');
}

// 下载本地备份
function downloadLocalBackup() {
    showToast('功能尚在开发中，敬请期待');
}

// 显示设置弹窗
function showSettingsModal() {
    showToast('功能尚在开发中，敬请期待');
}

// 隐藏设置弹窗
function hideSettingsModal() {
    elements.settingsModal.classList.remove('show');
}

// 保存设置
function saveSettings(e) {
    e.preventDefault();
    showToast('功能尚在开发中，敬请期待');
}

// 显示使用说明弹窗
function showHelpModal() {
    elements.helpModal.classList.add('show');
}

// 隐藏使用说明弹窗
function hideHelpModal() {
    elements.helpModal.classList.remove('show');
}

// 更新欢迎消息
function updateWelcomeMessage() {
    const welcomeMessage = document.getElementById('welcomeMessage');
    if (welcomeMessage) {
        const username = localStorage.getItem('username') || '用户';
        welcomeMessage.textContent = `欢迎，${username}`;
    }
}

// 获取所有现有标签
function getAllTags() {
    const tagsSet = new Set();
    knowledgeData.forEach(item => {
        if (item.tags && Array.isArray(item.tags)) {
            item.tags.forEach(tag => {
                if (tag) {
                    tagsSet.add(tag.trim());
                }
            });
        }
    });
    return Array.from(tagsSet).sort();
}

// 渲染标签下拉列表
function renderTagsDropdown(searchTerm = '') {
    if (!elements.tagsList) return;
    
    const allTags = getAllTags();
    const filteredTags = searchTerm
        ? allTags.filter(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
        : allTags;
    
    if (filteredTags.length === 0) {
        elements.tagsList.innerHTML = '<div class="tag-item">暂无匹配标签</div>';
    } else {
        elements.tagsList.innerHTML = filteredTags.map(tag => `
            <div class="tag-item">${tag}</div>
        `).join('');
    }
}

// 添加标签到输入框
function addTagToInput(tag, e) {
    if (!elements.tagsInput) return;
    
    const currentTags = elements.tagsInput.value.trim();
    const tagsArray = currentTags ? currentTags.split(',').map(t => t.trim()) : [];
    
    if (!tagsArray.includes(tag)) {
        tagsArray.push(tag);
        elements.tagsInput.value = tagsArray.join(', ');
    }
    
    // 保持下拉列表显示
    elements.tagsDropdown.classList.add('show');
    // 聚焦到输入框
    elements.tagsInput.focus();
    
    // 阻止事件冒泡，防止触发输入框的blur事件
    if (e) {
        e.stopPropagation();
    }
}

// 初始化子分类
function initSubcategories() {
    categoryData.forEach((category, index) => {
        const categoryItem = document.querySelectorAll('.category-item')[index];
        if (categoryItem) {
            const subcategoryList = categoryItem.querySelector('.subcategory-list');
            if (subcategoryList) {
                // 保存添加子分类按钮
                const addSubcategoryItem = subcategoryList.querySelector('.add-subcategory-item');
                
                // 清空子分类列表
                subcategoryList.innerHTML = '';
                
                // 添加子分类
                if (category.subcategories && category.subcategories.length > 0) {
                    category.subcategories.forEach(subcat => {
                        const subcategoryElement = document.createElement('li');
                        subcategoryElement.className = 'subcategory-item';
                        subcategoryElement.innerHTML = `
                            <a href="#" class="subcategory-link">${subcat.name}</a>
                        `;
                        subcategoryList.appendChild(subcategoryElement);
                    });
                }
                
                // 重新添加添加子分类按钮
                if (addSubcategoryItem) {
                    subcategoryList.appendChild(addSubcategoryItem);
                }
            }
        }
    });
    
    // 更新子分类链接的事件监听器
    elements.subcategoryLinks = document.querySelectorAll('.subcategory-link');
    elements.subcategoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            switchSubcategory(this);
        });
        
        // 添加右键点击事件
        link.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            showSubcategoryContextMenu(e, this);
        });
    });
    
    // 更新添加子分类按钮的事件监听器
    elements.addSubcategoryBtns = document.querySelectorAll('.add-subcategory-btn');
    elements.addSubcategoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            addSubcategory(this);
        });
    });
}

// 显示子分类上下文菜单
function showSubcategoryContextMenu(e, link) {
    // 移除已存在的上下文菜单
    removeContextMenu();
    
    // 创建上下文菜单
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.style.left = e.clientX + 'px';
    menu.style.top = e.clientY + 'px';
    
    // 添加删除选项
    const deleteItem = document.createElement('div');
    deleteItem.className = 'context-menu-item delete';
    deleteItem.textContent = '删除分类';
    deleteItem.addEventListener('click', function() {
        deleteSubcategory(link);
        removeContextMenu();
    });
    
    menu.appendChild(deleteItem);
    document.body.appendChild(menu);
    
    // 点击其他地方关闭菜单
    document.addEventListener('click', removeContextMenu);
    document.addEventListener('contextmenu', removeContextMenu);
}

// 移除上下文菜单
function removeContextMenu() {
    const existingMenu = document.querySelector('.context-menu');
    if (existingMenu) {
        existingMenu.remove();
    }
}

// 删除子分类
function deleteSubcategory(link) {
    const subcategoryName = link.textContent.trim();
    const categoryItem = link.closest('.category-item');
    const categoryName = categoryItem.querySelector('.category-link').textContent.trim();
    
    if (confirm(`确定要删除二级分类 "${subcategoryName}" 吗？`)) {
        // 找到对应的分类
        const category = categoryData.find(c => c.name === categoryName);
        if (category) {
            // 删除子分类
            const initialLength = category.subcategories.length;
            category.subcategories = category.subcategories.filter(subcat => subcat.name !== subcategoryName);
            
            if (category.subcategories.length < initialLength) {
                // 更新子分类列表
                initSubcategories();
                showToast('二级分类删除成功');
            }
        }
    }
}

// 显示提示
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconClass = 'fa-check-circle';
    switch(type) {
        case 'error':
            iconClass = 'fa-exclamation-circle';
            break;
        case 'warning':
            iconClass = 'fa-exclamation-triangle';
            break;
        case 'info':
            iconClass = 'fa-info-circle';
            break;
    }
    
    toast.innerHTML = `
        <i class="fas ${iconClass}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    // 显示提示
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // 3秒后隐藏
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 400);
    }, 3000);
}

// 随机祝福语数组
const blessingList = [
    "每一次记录，都是成长的足迹 📝",
    "知识的积累，终将成为你的铠甲 🛡️",
    "今天也要认真整理，慢慢进步呀 💪",
    "碎片化的思考，终将汇聚成体系 ✨",
    "把生活的感悟，变成成长的养分 🌱",
    "阅读的每一页，都在塑造更好的你 📚",
    "工作的技能，藏着你的不可替代 💻",
    "用心记录，日子就会有迹可循 🕰️",
    "今天也是学习的好日子！",
    "知识是人类进步的阶梯，继续加油！",
    "学习如逆水行舟，不进则退，今天你进步了吗？",
    "每一次学习都是对未来的投资，你正在变得更好！",
    "知识的海洋无边无际，让我们一起探索！",
    "学而时习之，不亦说乎？",
    "今天的努力，明天的收获，加油！",
    "知识改变命运，学习成就未来！",
    "保持好奇心，不断学习，你会发现更广阔的世界！",
    "学习是一场终身的旅行，享受每一步的风景！"
];

// 确认改名
function confirmRename() {
    const inputName = document.getElementById('kbNameInput').value.trim();
    // 校验：不能为空
    if (!inputName) {
        showToast('知识库名称不能为空哦～', 'error');
        return;
    }
    // 保存到localStorage（持久化，刷新/重启浏览器仍生效）
    localStorage.setItem('kbName', inputName);
    localStorage.setItem('hasSetKbName', 'true');
    // 隐藏改名弹窗
    document.getElementById('renameModal').classList.add('hidden');
    // 更新页面标题
    updateKbTitle(inputName);
    // 更新顶部输入框
    const topKbLogoInput = document.getElementById('kbLogoInput');
    if (topKbLogoInput) {
        topKbLogoInput.value = inputName;
    }
    // 更新欢迎信息
    updateWelcomeMessage();
    // 显示成功提示
    showToast('知识库名称设置成功！');
}

// 显示修改姓名弹窗
function showEditNameModal() {
    const currentName = localStorage.getItem('kbName') || '知识库';
    const cleanUserName = currentName.replace('的知识库', '');
    
    // 显示改名弹窗
    const renameModal = document.getElementById('renameModal');
    if (renameModal) {
        // 更新弹窗标题和提示信息
        const modalTitle = renameModal.querySelector('.modal-title');
        const modalContent = renameModal.querySelector('.modal-content');
        if (modalTitle) {
            modalTitle.textContent = '修改知识库名称';
        }
        if (modalContent) {
            modalContent.textContent = '请输入新的知识库名称：';
        }
        
        // 填充当前名称到输入框
        const kbNameInput = document.getElementById('kbNameInput');
        if (kbNameInput) {
            kbNameInput.value = cleanUserName;
            // 聚焦到输入框
            kbNameInput.focus();
        }
        
        // 显示弹窗
        renameModal.classList.remove('hidden');
    }
}

// 更新知识库标题
function updateKbTitle(name) {
    const logo = document.getElementById('kbLogo');
    if (logo) {
        logo.textContent = name;
    }
    document.title = name; // 也更新浏览器标签页标题
}

// 更新欢迎信息
function updateWelcomeMessage() {
    const welcomeMessage = document.getElementById('welcomeMessage');
    if (welcomeMessage) {
        const username = localStorage.getItem('username') || localStorage.getItem('kbName') || '用户';
        const cleanUserName = username.replace('的知识库', '');
        const randomBlessing = getRandomBlessing();
        welcomeMessage.textContent = `${cleanUserName}，${randomBlessing}`;
    }
}

// 获取随机祝福语
function getRandomBlessing() {
    const randomIndex = Math.floor(Math.random() * blessingList.length);
    return blessingList[randomIndex];
}

// 显示随机祝福语
function showRandomBlessing() {
    // 更新顶部欢迎信息
    updateWelcomeMessage();
}

// 渲染最近访问列表
function renderRecentList() {
    const recentList = document.getElementById('recent-list');
    if (!recentList) return;
    
    // 排序并获取最近5条
    recentAccess = knowledgeData
        .sort((a, b) => new Date(b.lastAccessed || b.date) - new Date(a.lastAccessed || a.date))
        .slice(0, 5);
    
    recentList.innerHTML = recentAccess.map(item => `
        <li><a href="#" onclick="showKnowledgeDetail(${item.id})">${item.title}</a></li>
    `).join('');
    
    // 显示最近访问列表（如果有内容）
    if (recentAccess.length > 0) {
        recentList.style.display = 'block';
        const recentTitle = recentList.previousElementSibling;
        if (recentTitle) {
            recentTitle.classList.remove('collapsed');
        }
    }
}

// 渲染收藏列表
function renderFavoriteList() {
    const favoriteList = document.getElementById('favorite-list');
    if (!favoriteList) return;
    
    // 筛选并获取前5条收藏
    const filteredFavorites = knowledgeData
        .filter(item => item.isFavorite)
        .slice(0, 5);
    
    favoriteList.innerHTML = filteredFavorites.map(item => `
        <li><a href="#" onclick="showKnowledgeDetail(${item.id})">${item.title}</a></li>
    `).join('');
    
    // 显示收藏列表（如果有内容）
    if (filteredFavorites.length > 0) {
        favoriteList.style.display = 'block';
        const favoriteTitle = favoriteList.previousElementSibling;
        if (favoriteTitle) {
            favoriteTitle.classList.remove('collapsed');
        }
    }
}

// 渲染待回顾列表
function renderReviewList() {
    const reviewList = document.getElementById('review-list');
    if (!reviewList) return;
    
    // 筛选并按提醒时间排序
    const reviewItems = knowledgeData
        .filter(item => item.reviewReminder)
        .sort((a, b) => new Date(a.reviewReminder) - new Date(b.reviewReminder))
        .slice(0, 5);
    
    reviewList.innerHTML = reviewItems.map(item => {
        const isExpired = new Date(item.reviewReminder) <= new Date();
        return `
            <li>
                <span class="review-time ${isExpired ? 'expired' : ''}">${item.reviewReminder}${isExpired ? ' (已过期)' : ''}</span>
                <a href="#" onclick="showKnowledgeDetail(${item.id})">${item.title}</a>
            </li>
        `;
    }).join('');
    
    // 显示待回顾列表（如果有内容）
    if (reviewItems.length > 0) {
        reviewList.style.display = 'block';
        const reviewTitle = reviewList.previousElementSibling;
        if (reviewTitle) {
            reviewTitle.classList.remove('collapsed');
        }
    }
}

// 切换面板区域显示/隐藏
function togglePanelSection(listId) {
    const list = document.getElementById(listId);
    if (!list) {
        console.error('List element not found:', listId);
        return;
    }
    const title = list.previousElementSibling;
    if (!title) {
        console.error('Title element not found for list:', listId);
        return;
    }
    console.log('Toggling panel section:', listId, 'current display:', list.style.display);
    if (list.style.display === 'none' || list.style.display === '') {
        list.style.display = 'block';
        title.classList.remove('collapsed');
        console.log('Set display to block');
    } else {
        list.style.display = 'none';
        title.classList.add('collapsed');
        console.log('Set display to none');
    }
}

// 初始化
function init() {
    console.log('Initializing knowledge base...');
    
    // 从localStorage加载数据
    loadDataFromLocalStorage();
    console.log('Data loaded from localStorage');
    
    // 初始化DOM元素
    initElements();
    console.log('DOM elements initialized');
    
    // 初始化事件监听器
    initEventListeners();
    console.log('Event listeners initialized');
    
    // 初始化子分类
    initSubcategories();
    console.log('Subcategories initialized');
    
    // 渲染知识列表
    renderKnowledgeList(knowledgeData);
    console.log('Knowledge list rendered');
    
    // 更新最近访问和收藏列表
    updateRecentAndFavoriteLists();
    console.log('Recent and favorite lists updated');
    
    // 检查是否首次访问（是否已设置知识库名称）
    const hasSetKbName = localStorage.getItem("hasSetKbName");
    const kbName = localStorage.getItem("kbName");
    console.log('LocalStorage check:', { hasSetKbName, kbName });

    // 初始化知识库名称输入框
    const kbLogoInput = document.getElementById('kbLogoInput');
    if (kbLogoInput) {
        if (kbName) {
            kbLogoInput.value = kbName;
        } else {
            kbLogoInput.value = '知识库';
        }
    }

    // 首次访问：显示改名弹窗
    if (!hasSetKbName) {
        console.log('First visit, showing rename modal');
        const renameModal = document.getElementById("renameModal");
        if (renameModal) {
            console.log('Rename modal found, removing hidden class');
            renameModal.classList.remove("hidden");
        } else {
            console.error('Rename modal not found');
        }
    } else {
        // 非首次：更新页面标题为自定义名称
        console.log('Not first visit, updating KB title');
        updateKbTitle(kbName);
    }
    
    // 显示顶部祝福语
    updateWelcomeMessage();
    
    // 显示随机学习祝福语
    showRandomInspiration();
    
    // 确保右侧面板默认展开
    if (elements.rightPanel) {
        elements.rightPanel.classList.remove('collapsed');
        const container = document.querySelector('.knowledge-base-container');
        if (container) {
            container.classList.remove('right-panel-collapsed');
        }
    }
    
    // 确保右侧面板列表正确显示
    setTimeout(() => {
        // 重新获取DOM元素，确保元素已经完全加载
        elements.recentList = document.getElementById('recent-list');
        elements.favoriteList = document.getElementById('favorite-list');
        elements.reviewList = document.getElementById('review-list');
        
        // 更新右侧面板列表
        updateRecentAndFavoriteLists();
        
        // 确保列表在有内容时显示
        if (elements.recentList) {
            if (elements.recentList.children.length > 0) {
                elements.recentList.style.display = 'block';
                const recentTitle = elements.recentList.previousElementSibling;
                if (recentTitle) {
                    recentTitle.classList.remove('collapsed');
                }
            } else {
                // 显示暂无数据提示
                elements.recentList.innerHTML = '<li class="no-data">暂无最近访问</li>';
                elements.recentList.style.display = 'block';
                const recentTitle = elements.recentList.previousElementSibling;
                if (recentTitle) {
                    recentTitle.classList.remove('collapsed');
                }
            }
        }
        
        if (elements.favoriteList) {
            if (elements.favoriteList.children.length > 0) {
                elements.favoriteList.style.display = 'block';
                const favoriteTitle = elements.favoriteList.previousElementSibling;
                if (favoriteTitle) {
                    favoriteTitle.classList.remove('collapsed');
                }
            } else {
                // 显示暂无数据提示
                elements.favoriteList.innerHTML = '<li class="no-data">暂无收藏</li>';
                elements.favoriteList.style.display = 'block';
                const favoriteTitle = elements.favoriteList.previousElementSibling;
                if (favoriteTitle) {
                    favoriteTitle.classList.remove('collapsed');
                }
            }
        }
        
        if (elements.reviewList) {
            if (elements.reviewList.children.length > 0) {
                elements.reviewList.style.display = 'block';
                const reviewTitle = elements.reviewList.previousElementSibling;
                if (reviewTitle) {
                    reviewTitle.classList.remove('collapsed');
                }
            } else {
                // 显示暂无数据提示
                elements.reviewList.innerHTML = '<li class="no-data">暂无待回顾</li>';
                elements.reviewList.style.display = 'block';
                const reviewTitle = elements.reviewList.previousElementSibling;
                if (reviewTitle) {
                    reviewTitle.classList.remove('collapsed');
                }
            }
        }
        console.log('Right panel lists updated after timeout');
    }, 100);
}



// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);