// 游戏段位映射
const gameRanks = {
    '王者荣耀': [
        { value: '青铜', text: '青铜' },
        { value: '白银', text: '白银' },
        { value: '黄金', text: '黄金' },
        { value: '铂金', text: '铂金' },
        { value: '钻石', text: '钻石' },
        { value: '星耀', text: '星耀' },
        { value: '王者', text: '王者' },
        { value: '荣耀王者', text: '荣耀王者' }
    ],
    '英雄联盟': [
        { value: '黑铁', text: '黑铁' },
        { value: '青铜', text: '青铜' },
        { value: '白银', text: '白银' },
        { value: '黄金', text: '黄金' },
        { value: '铂金', text: '铂金' },
        { value: '翡翠', text: '翡翠' },
        { value: '钻石', text: '钻石' },
        { value: '大师', text: '大师' },
        { value: '宗师', text: '宗师' },
        { value: '王者', text: '王者' }
    ],
    '和平精英': [
        { value: '青铜', text: '青铜' },
        { value: '白银', text: '白银' },
        { value: '黄金', text: '黄金' },
        { value: '铂金', text: '铂金' },
        { value: '钻石', text: '钻石' },
        { value: '皇冠', text: '皇冠' },
        { value: '王牌', text: '王牌' },
        { value: '无敌战神', text: '无敌战神' }
    ],
    '原神': [
        { value: '1-20级', text: '1-20级 (冒险初期)' },
        { value: '21-30级', text: '21-30级 (冒险中期)' },
        { value: '31-40级', text: '31-40级 (冒险后期)' },
        { value: '41-50级', text: '41-50级 (冒险末期)' },
        { value: '51-60级', text: '51-60级 (满级冒险家)' }
    ],
    '绝地求生': [
        { value: '青铜', text: '青铜' },
        { value: '白银', text: '白银' },
        { value: '黄金', text: '黄金' },
        { value: '铂金', text: '铂金' },
        { value: '钻石', text: '钻石' },
        { value: '大师', text: '大师' },
        { value: '宗师', text: '宗师' },
        { value: '王者', text: '王者' },
        { value: '无敌战神', text: '无敌战神' }
    ]
};

// 全局变量
let currentUser = null;
let currentPage = 'home';
let matchResults = [];
let voiceRoomActive = false;
let voiceRoomMembers = [];
let posts = [];
let groups = [];
let rankings = {
    '王者荣耀': [],
    '英雄联盟': [],
    '绝地求生': []
};

// 模拟数据
const mockUsers = [
    {
        userId: 'u1001',
        username: '游戏达人',
        phone: '13800138001',
        gamePreference: '王者荣耀',
        level: '钻石',
        onlineTime: '晚上',
        avatar: 'https://picsum.photos/seed/user1/150/150.jpg',
        winRate: 65,
        totalGames: 520,
        joinDate: '2023-09-15'
    },
    {
        userId: 'u1002',
        username: '电竞少女',
        phone: '13800138002',
        gamePreference: '英雄联盟',
        level: '铂金',
        onlineTime: '下午',
        avatar: 'https://picsum.photos/seed/user2/150/150.jpg',
        winRate: 58,
        totalGames: 380,
        joinDate: '2023-08-20'
    },
    {
        userId: 'u1003',
        username: '开黑小王子',
        phone: '13800138003',
        gamePreference: '和平精英',
        level: '黄金',
        onlineTime: '晚上',
        avatar: 'https://picsum.photos/seed/user3/150/150.jpg',
        winRate: 45,
        totalGames: 210,
        joinDate: '2023-07-10'
    },
    {
        userId: 'u1004',
        username: '游戏大神',
        phone: '13800138004',
        gamePreference: '王者荣耀',
        level: '王者',
        onlineTime: '晚上',
        avatar: 'https://picsum.photos/seed/user4/150/150.jpg',
        winRate: 75,
        totalGames: 850,
        joinDate: '2023-05-01'
    },
    {
        userId: 'u1005',
        username: '萌新玩家',
        phone: '13800138005',
        gamePreference: '原神',
        level: '白银',
        onlineTime: '上午',
        avatar: 'https://picsum.photos/seed/user5/150/150.jpg',
        winRate: 30,
        totalGames: 120,
        joinDate: '2023-10-01'
    }
];

const mockPosts = [
    {
        postId: 'p1001',
        userId: 'u1001',
        username: '游戏达人',
        avatar: 'https://picsum.photos/seed/user1/150/150.jpg',
        title: '王者荣耀S33赛季上分心得',
        game: '王者荣耀',
        content: '新赛季上分真的太难了，分享一些我的上分心得...',
        likes: 42,
        comments: 18,
        createdAt: '2023-10-15 14:30'
    },
    {
        postId: 'p1002',
        userId: 'u1002',
        username: '电竞少女',
        avatar: 'https://picsum.photos/seed/user2/150/150.jpg',
        title: '英雄联盟辅助位进阶技巧',
        game: '英雄联盟',
        content: '作为一名辅助玩家，我想分享一些进阶技巧...',
        likes: 35,
        comments: 12,
        createdAt: '2023-10-14 10:15'
    },
    {
        postId: 'p1003',
        userId: 'u1003',
        username: '开黑小王子',
        avatar: 'https://picsum.photos/seed/user3/150/150.jpg',
        title: '和平精英新地图初体验',
        game: '和平精英',
        content: '新地图真的太大了，跑毒绝对是噩梦...',
        likes: 28,
        comments: 9,
        createdAt: '2023-10-13 18:45'
    }
];

const mockGroups = [
    {
        groupId: 'g1001',
        name: '王者荣耀交流群',
        game: '王者荣耀',
        description: '一起讨论王者荣耀的玩法、技巧和最新资讯',
        avatar: 'https://picsum.photos/seed/group1/150/150.jpg',
        members: 128,
        creator: 'u1001',
        createdAt: '2023-09-01'
    },
    {
        groupId: 'g1002',
        name: '英雄联盟开黑小队',
        game: '英雄联盟',
        description: '寻找志同道合的伙伴一起上分',
        avatar: 'https://picsum.photos/seed/group2/150/150.jpg',
        members: 86,
        creator: 'u1002',
        createdAt: '2023-09-05'
    },
    {
        groupId: 'g1003',
        name: '和平精英吃鸡小队',
        game: '和平精英',
        description: '目标是每局都吃鸡！',
        avatar: 'https://picsum.photos/seed/group3/150/150.jpg',
        members: 65,
        creator: 'u1003',
        createdAt: '2023-09-10'
    }
];

const mockRankings = {
    '王者荣耀': [
        { rank: 1, username: '王者荣耀大神', avatar: 'https://picsum.photos/seed/rank1/150/150.jpg', level: '荣耀王者', points: 3850 },
        { rank: 2, username: '国服第一射手', avatar: 'https://picsum.photos/seed/rank2/150/150.jpg', level: '荣耀王者', points: 3780 },
        { rank: 3, username: '野王带你飞', avatar: 'https://picsum.photos/seed/rank3/150/150.jpg', level: '荣耀王者', points: 3720 },
        { rank: 4, username: '中路法王', avatar: 'https://picsum.photos/seed/rank4/150/150.jpg', level: '最强王者', points: 3650 },
        { rank: 5, username: '辅助之光', avatar: 'https://picsum.photos/seed/rank5/150/150.jpg', level: '最强王者', points: 3580 }
    ],
    '英雄联盟': [
        { rank: 1, username: '峡谷之巅第一', avatar: 'https://picsum.photos/seed/lolrank1/150/150.jpg', level: '最强王者', points: 2980 },
        { rank: 2, username: '中路杀神', avatar: 'https://picsum.photos/seed/lolrank2/150/150.jpg', level: '最强王者', points: 2920 },
        { rank: 3, username: 'ADC之光', avatar: 'https://picsum.photos/seed/lolrank3/150/150.jpg', level: '最强王者', points: 2850 },
        { rank: 4, username: '打野节奏大师', avatar: 'https://picsum.photos/seed/lolrank4/150/150.jpg', level: '超凡大师', points: 2780 },
        { rank: 5, username: '辅助守护神', avatar: 'https://picsum.photos/seed/lolrank5/150/150.jpg', level: '超凡大师', points: 2720 }
    ],
    '绝地求生': [
        { rank: 1, username: '吃鸡小王子', avatar: 'https://picsum.photos/seed/pubgrank1/150/150.jpg', level: '无敌战神', points: 4250 },
        { rank: 2, username: '狙击之神', avatar: 'https://picsum.photos/seed/pubgrank2/150/150.jpg', level: '无敌战神', points: 4180 },
        { rank: 3, username: '刚枪王', avatar: 'https://picsum.photos/seed/pubgrank3/150/150.jpg', level: '无敌战神', points: 4100 },
        { rank: 4, username: '战术大师', avatar: 'https://picsum.photos/seed/pubgrank4/150/150.jpg', level: '荣耀皇冠', points: 4020 },
        { rank: 5, username: '伏地魔', avatar: 'https://picsum.photos/seed/pubgrank5/150/150.jpg', level: '荣耀皇冠', points: 3950 }
    ]
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
    
    // 初始化应用
    initApp();
    
    // 绑定事件
    bindEvents();
    
    // 加载模拟数据
    loadMockData();
    
    // 检查登录状态
    checkLoginStatus();
    
    // 添加滚动监听，实现导航栏效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 添加平滑滚动效果
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 添加卡片悬停效果
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('card-hover');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('card-hover');
        });
    });
    
    // 添加按钮点击波纹效果
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// 初始化应用
function initApp() {
    // 显示首页
    showPage('home');
    
    // 初始化模态框
    const authModal = new bootstrap.Modal(document.getElementById('authModal'));
    const editProfileModal = new bootstrap.Modal(document.getElementById('editProfileModal'));
}

// 根据游戏类型更新段位选项
function updateRankOptions(gameType) {
    const rankSelect = document.getElementById('gameLevel');
    const editRankSelect = document.getElementById('editLevel');
    
    // 获取对应游戏的段位选项
    const ranks = gameRanks[gameType] || [];
    
    // 清空现有选项
    rankSelect.innerHTML = '<option value="">请选择段位</option>';
    editRankSelect.innerHTML = '<option value="">请选择段位</option>';
    
    // 添加新的段位选项
    ranks.forEach(rank => {
        rankSelect.innerHTML += `<option value="${rank.value}">${rank.text}</option>`;
        editRankSelect.innerHTML += `<option value="${rank.value}">${rank.text}</option>`;
    });
}

// 绑定事件
function bindEvents() {
    // 导航事件
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });
    
    // 登录/注册按钮
    document.getElementById('loginBtn').addEventListener('click', function() {
        const authModal = new bootstrap.Modal(document.getElementById('authModal'));
        authModal.show();
    });
    
    // 登录表单
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        login();
    });
    
    // 注册表单
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        register();
    });
    
    // 退出登录
    document.getElementById('logoutBtn').addEventListener('click', function() {
        logout();
    });
    
    // 编辑资料按钮
    document.getElementById('editProfileBtn').addEventListener('click', function() {
        showEditProfileModal();
    });
    
    // 编辑资料表单
    document.getElementById('editProfileForm').addEventListener('submit', function(e) {
        e.preventDefault();
        updateProfile();
    });
    
    // 开始匹配按钮
    document.getElementById('startMatchingBtn').addEventListener('click', function() {
        showPage('match');
    });
    
    // 匹配表单
    document.getElementById('matchForm').addEventListener('submit', function(e) {
        e.preventDefault();
        startMatching();
    });
    
    // 游戏类型变化监听
    document.getElementById('gameType').addEventListener('change', function() {
        updateRankOptions(this.value);
    });
    
    // 编辑资料页面游戏类型变化监听
    document.getElementById('editGamePreference').addEventListener('change', function() {
        updateRankOptions(this.value);
    });
    
    // 快速匹配按钮
    document.getElementById('quickMatchBtn').addEventListener('click', function() {
        quickMatch();
    });
    
    // 邀请好友按钮
    document.getElementById('inviteFriendBtn').addEventListener('click', function() {
        inviteFriend();
    });
    
    // 语音设置按钮
    document.getElementById('voiceSettingsBtn').addEventListener('click', function() {
        showVoiceSettings();
    });
    
    // 创建语音房间按钮
    document.getElementById('createVoiceRoom').addEventListener('click', function() {
        createVoiceRoom();
    });
    
    // 退出语音房间按钮
    document.getElementById('leaveVoiceRoom').addEventListener('click', function() {
        leaveVoiceRoom();
    });
    
    // 静音按钮
    document.getElementById('muteBtn').addEventListener('click', function() {
        toggleMute();
    });
    
    // 扬声器按钮
    document.getElementById('speakerBtn').addEventListener('click', function() {
        toggleSpeaker();
    });
    
    // 发布新帖子
    document.getElementById('newPostForm').addEventListener('submit', function(e) {
        e.preventDefault();
        createPost();
    });
    
    // 创建兴趣小组
    document.getElementById('newGroupForm').addEventListener('submit', function(e) {
        e.preventDefault();
        createGroup();
    });
    
    // 添加好友按钮
    document.getElementById('addFriendBtn').addEventListener('click', function() {
        // 这里可以打开一个模态框来添加好友
        alert('添加好友功能将在后续版本中实现');
    });
}

// 加载模拟数据
function loadMockData() {
    posts = mockPosts;
    groups = mockGroups;
    rankings = mockRankings;
    
    // 加载帖子列表
    loadPosts();
    
    // 加载小组列表
    loadGroups();
    
    // 加载排行榜
    loadRankings();
}

// 检查登录状态
function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

// 显示页面
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    document.getElementById(pageId).classList.add('active');
    
    // 更新导航栏
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
    
    currentPage = pageId;
    
    // 根据页面加载相应数据
    if (pageId === 'profile' && currentUser) {
        loadProfileData();
    }
}

// 登录功能
function login() {
    const phone = document.getElementById('loginPhone').value;
    const password = document.getElementById('loginPassword').value;
    
    // 模拟登录验证
    if (phone && password) {
        // 从模拟用户中查找匹配的用户
        const user = mockUsers.find(u => u.phone === phone);
        
        if (user) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUIForLoggedInUser();
            
            // 关闭模态框
            const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
            authModal.hide();
            
            // 重置表单
            document.getElementById('loginForm').reset();
            
            // 显示成功消息
            showToast('登录成功！', 'success');
        } else {
            showToast('手机号或密码错误！', 'danger');
        }
    } else {
        showToast('请填写完整的登录信息！', 'warning');
    }
}

// 注册功能
function register() {
    const username = document.getElementById('registerUsername').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // 验证表单
    if (!username || !phone || !password || !confirmPassword) {
        showToast('请填写完整的注册信息！', 'warning');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('两次输入的密码不一致！', 'warning');
        return;
    }
    
    // 检查手机号是否已注册
    if (mockUsers.find(u => u.phone === phone)) {
        showToast('该手机号已被注册！', 'danger');
        return;
    }
    
    // 创建新用户
    const newUser = {
        userId: 'u' + Date.now(),
        username: username,
        phone: phone,
        password: password, // 实际应用中应该加密
        gamePreference: '',
        level: '',
        onlineTime: '',
        avatar: 'https://picsum.photos/seed/' + Date.now() + '/150/150.jpg',
        winRate: 50,
        totalGames: 0,
        joinDate: new Date().toISOString().split('T')[0]
    };
    
    // 添加到模拟用户列表
    mockUsers.push(newUser);
    
    // 自动登录
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    
    // 关闭模态框
    const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
    authModal.hide();
    
    // 重置表单
    document.getElementById('registerForm').reset();
    
    // 显示成功消息
    showToast('注册成功！', 'success');
}

// 退出登录
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIForLoggedOutUser();
    showPage('home');
    showToast('已退出登录！', 'info');
}

// 更新已登录用户的UI
function updateUIForLoggedInUser() {
    document.getElementById('loginBtn').classList.add('d-none');
    document.getElementById('userInfo').classList.remove('d-none');
    document.getElementById('username').textContent = currentUser.username;
}

// 更新未登录用户的UI
function updateUIForLoggedOutUser() {
    document.getElementById('loginBtn').classList.remove('d-none');
    document.getElementById('userInfo').classList.add('d-none');
}

// 显示编辑资料模态框
function showEditProfileModal() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    // 填充当前用户信息
    document.getElementById('editUsername').value = currentUser.username;
    document.getElementById('editGamePreference').value = currentUser.gamePreference || '';
    document.getElementById('editOnlineTime').value = currentUser.onlineTime || '';
    
    // 根据游戏类型更新段位选项
    updateRankOptions('editGamePreference', 'editLevel');
    
    // 设置当前段位
    document.getElementById('editLevel').value = currentUser.level || '';
    
    // 显示模态框
    const editProfileModal = new bootstrap.Modal(document.getElementById('editProfileModal'));
    editProfileModal.show();
}

// 更新个人资料
function updateProfile() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    // 获取表单数据
    const username = document.getElementById('editUsername').value;
    const gamePreference = document.getElementById('editGamePreference').value;
    const level = document.getElementById('editLevel').value;
    const onlineTime = document.getElementById('editOnlineTime').value;
    
    // 更新用户信息
    currentUser.username = username;
    currentUser.gamePreference = gamePreference;
    currentUser.level = level;
    currentUser.onlineTime = onlineTime;
    
    // 更新本地存储
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // 更新模拟用户列表
    const userIndex = mockUsers.findIndex(u => u.userId === currentUser.userId);
    if (userIndex !== -1) {
        mockUsers[userIndex] = currentUser;
    }
    
    // 更新UI
    document.getElementById('username').textContent = currentUser.username;
    
    // 关闭模态框
    const editProfileModal = bootstrap.Modal.getInstance(document.getElementById('editProfileModal'));
    editProfileModal.hide();
    
    // 显示成功消息
    showToast('个人资料更新成功！', 'success');
    
    // 如果当前在个人中心页面，刷新数据
    if (currentPage === 'profile') {
        loadProfileData();
    }
}

// 开始匹配
function startMatching() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    // 获取匹配条件
    const gameType = document.getElementById('gameType').value;
    const gameLevel = document.getElementById('gameLevel').value;
    const onlineTime = document.getElementById('onlineTime').value;
    const playStyle = document.getElementById('playStyle').value;
    
    if (!gameType || !gameLevel || !onlineTime) {
        showToast('请填写必要的匹配条件！', 'warning');
        return;
    }
    
    // 更新匹配状态
    document.getElementById('matchStatus').textContent = '匹配中...';
    document.getElementById('matchStatus').className = 'badge bg-warning';
    
    // 模拟匹配过程
    setTimeout(() => {
        // 根据条件筛选匹配结果
        matchResults = mockUsers.filter(user => {
            return user.userId !== currentUser.userId &&
                   user.gamePreference === gameType &&
                   user.level === gameLevel &&
                   user.onlineTime === onlineTime;
        });
        
        // 如果没有完全匹配的，放宽条件
        if (matchResults.length === 0) {
            matchResults = mockUsers.filter(user => {
                return user.userId !== currentUser.userId &&
                       user.gamePreference === gameType;
            }).slice(0, 3);
        }
        
        // 显示匹配结果
        displayMatchResults();
        
        // 更新匹配状态
        document.getElementById('matchStatus').textContent = '匹配完成';
        document.getElementById('matchStatus').className = 'badge bg-success';
        
        // 启用语音开黑按钮
        document.getElementById('createVoiceRoom').disabled = false;
    }, 2000);
}

// 显示匹配结果
function displayMatchResults() {
    const matchResultsDiv = document.getElementById('matchResults');
    
    if (matchResults.length === 0) {
        matchResultsDiv.innerHTML = `
            <div class="col-12 text-center text-muted py-5">
                <i class="fas fa-search fa-3x mb-3"></i>
                <p>没有找到合适的匹配对象，请尝试调整匹配条件</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    matchResults.forEach(user => {
        const matchScore = Math.floor(Math.random() * 30) + 70; // 70-100之间的随机匹配度
        
        html += `
            <div class="col-md-6 col-lg-4">
                <div class="card match-result-card h-100">
                    <div class="position-relative">
                        <img src="${user.avatar}" class="card-img-top" alt="${user.username}">
                        <div class="match-score">匹配度 ${matchScore}%</div>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${user.username}</h5>
                        <p class="card-text">
                            <small class="text-muted">
                                <i class="fas fa-gamepad me-1"></i> ${user.gamePreference}<br>
                                <i class="fas fa-trophy me-1"></i> ${user.level}<br>
                                <i class="fas fa-clock me-1"></i> ${user.onlineTime}<br>
                                <i class="fas fa-percentage me-1"></i> 胜率 ${user.winRate}%
                            </small>
                        </p>
                        <div class="d-grid">
                            <button class="btn btn-primary" onclick="inviteToTeam('${user.userId}')">
                                <i class="fas fa-user-plus me-1"></i>邀请组队
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    matchResultsDiv.innerHTML = html;
}

// 邀请组队
function inviteToTeam(userId) {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    const user = mockUsers.find(u => u.userId === userId);
    if (user) {
        showToast(`已向 ${user.username} 发送组队邀请！`, 'success');
        
        // 模拟对方接受邀请
        setTimeout(() => {
            showToast(`${user.username} 已接受您的组队邀请！`, 'success');
            
            // 启用语音开黑按钮
            document.getElementById('createVoiceRoom').disabled = false;
            
            // 添加到语音房间成员列表
            if (!voiceRoomMembers.find(m => m.userId === userId)) {
                voiceRoomMembers.push(user);
            }
        }, 2000);
    }
}

// 快速匹配
function quickMatch() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    // 设置默认匹配条件
    document.getElementById('gameType').value = currentUser.gamePreference || '王者荣耀';
    document.getElementById('gameLevel').value = currentUser.level || '黄金';
    document.getElementById('onlineTime').value = currentUser.onlineTime || '晚上';
    
    // 开始匹配
    startMatching();
}

// 创建语音房间
function createVoiceRoom() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    if (voiceRoomActive) {
        showToast('语音房间已存在！', 'warning');
        return;
    }
    
    // 激活语音房间
    voiceRoomActive = true;
    
    // 添加当前用户到房间
    voiceRoomMembers = [currentUser];
    
    // 更新UI
    document.getElementById('voiceRoom').classList.add('d-none');
    document.getElementById('voiceRoomActive').classList.remove('d-none');
    
    // 渲染房间成员
    renderVoiceRoomMembers();
    
    // 添加到最近开黑记录
    addToVoiceHistory();
    
    showToast('语音房间创建成功！', 'success');
}

// 退出语音房间
function leaveVoiceRoom() {
    if (!voiceRoomActive) {
        return;
    }
    
    // 停用语音房间
    voiceRoomActive = false;
    voiceRoomMembers = [];
    
    // 更新UI
    document.getElementById('voiceRoom').classList.remove('d-none');
    document.getElementById('voiceRoomActive').classList.add('d-none');
    
    // 重置按钮状态
    document.getElementById('muteBtn').innerHTML = '<i class="fas fa-microphone"></i>';
    document.getElementById('speakerBtn').innerHTML = '<i class="fas fa-volume-up"></i>';
    
    showToast('已退出语音房间！', 'info');
}

// 渲染语音房间成员
function renderVoiceRoomMembers() {
    const membersDiv = document.getElementById('voiceRoomMembers');
    let html = '';
    
    voiceRoomMembers.forEach(member => {
        html += `
            <div class="col-md-6">
                <div class="card bg-light voice-member">
                    <div class="card-body text-center">
                        <img src="${member.avatar}" class="rounded-circle mb-2" alt="${member.username}" width="60" height="60">
                        <h6>${member.username}</h6>
                        <div class="btn-group" role="group">
                            <button class="btn btn-sm btn-outline-secondary">
                                <i class="fas fa-microphone"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-secondary">
                                <i class="fas fa-volume-up"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    membersDiv.innerHTML = html;
}

// 切换静音状态
function toggleMute() {
    const muteBtn = document.getElementById('muteBtn');
    if (muteBtn.innerHTML.includes('fa-microphone')) {
        muteBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
        showToast('已静音', 'info');
    } else {
        muteBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        showToast('已取消静音', 'info');
    }
}

// 切换扬声器状态
function toggleSpeaker() {
    const speakerBtn = document.getElementById('speakerBtn');
    if (speakerBtn.innerHTML.includes('fa-volume-up')) {
        speakerBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        showToast('已关闭扬声器', 'info');
    } else {
        speakerBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        showToast('已开启扬声器', 'info');
    }
}

// 添加到最近开黑记录
function addToVoiceHistory() {
    if (!currentUser) return;
    
    const historyDiv = document.getElementById('recentVoiceHistory');
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    
    const historyItem = `
        <div class="list-group-item">
            <div class="d-flex w-100 justify-content-between">
                <h6 class="mb-1">语音房间</h6>
                <small>${timeStr}</small>
            </div>
            <p class="mb-1">参与人数: ${voiceRoomMembers.length}</p>
        </div>
    `;
    
    // 如果是第一条记录，清空默认提示
    if (historyDiv.innerHTML.includes('暂无开黑记录')) {
        historyDiv.innerHTML = '';
    }
    
    // 添加新记录到顶部
    historyDiv.insertAdjacentHTML('afterbegin', historyItem);
    
    // 限制记录数量
    const items = historyDiv.querySelectorAll('.list-group-item');
    if (items.length > 5) {
        items[items.length - 1].remove();
    }
}

// 加载帖子列表
function loadPosts() {
    const postsDiv = document.getElementById('postsList');
    let html = '';
    
    posts.forEach(post => {
        html += `
            <div class="card mb-3 post-card">
                <div class="card-body">
                    <div class="d-flex align-items-center mb-3">
                        <img src="${post.avatar}" class="rounded-circle me-2" alt="${post.username}" width="40" height="40">
                        <div>
                            <h6 class="mb-0">${post.username}</h6>
                            <small class="text-muted">${post.createdAt}</small>
                        </div>
                        <span class="badge bg-primary ms-auto">${post.game}</span>
                    </div>
                    <h5 class="card-title">${post.title}</h5>
                    <p class="card-text">${post.content}</p>
                    <div class="d-flex justify-content-between">
                        <div>
                            <button class="btn btn-sm btn-outline-danger">
                                <i class="fas fa-heart"></i> ${post.likes}
                            </button>
                            <button class="btn btn-sm btn-outline-secondary ms-2">
                                <i class="fas fa-comment"></i> ${post.comments}
                            </button>
                        </div>
                        <button class="btn btn-sm btn-outline-primary">分享</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    postsDiv.innerHTML = html;
}

// 创建新帖子
function createPost() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    const title = document.getElementById('postTitle').value;
    const game = document.getElementById('postGame').value;
    const content = document.getElementById('postContent').value;
    
    if (!title || !game || !content) {
        showToast('请填写完整的帖子信息！', 'warning');
        return;
    }
    
    // 创建新帖子
    const now = new Date();
    const timeStr = now.getFullYear() + '-' + 
                   (now.getMonth() + 1).toString().padStart(2, '0') + '-' + 
                   now.getDate().toString().padStart(2, '0') + ' ' + 
                   now.getHours().toString().padStart(2, '0') + ':' + 
                   now.getMinutes().toString().padStart(2, '0');
    
    const newPost = {
        postId: 'p' + Date.now(),
        userId: currentUser.userId,
        username: currentUser.username,
        avatar: currentUser.avatar,
        title: title,
        game: game,
        content: content,
        likes: 0,
        comments: 0,
        createdAt: timeStr
    };
    
    // 添加到帖子列表开头
    posts.unshift(newPost);
    
    // 重新加载帖子列表
    loadPosts();
    
    // 重置表单
    document.getElementById('newPostForm').reset();
    
    // 显示成功消息
    showToast('帖子发布成功！', 'success');
}

// 加载小组列表
function loadGroups() {
    const groupsDiv = document.getElementById('groupsList');
    let html = '';
    
    groups.forEach(group => {
        html += `
            <div class="col-md-6 col-lg-4">
                <div class="card group-card h-100">
                    <div class="group-cover"></div>
                    <div class="card-body group-info">
                        <div class="d-flex align-items-center mb-2">
                            <img src="${group.avatar}" class="rounded-circle me-2" alt="${group.name}" width="50" height="50">
                            <div>
                                <h6 class="mb-0">${group.name}</h6>
                                <small class="text-muted">${group.members} 成员</small>
                            </div>
                        </div>
                        <p class="card-text small">${group.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="badge bg-primary">${group.game}</span>
                            <button class="btn btn-sm btn-outline-primary" onclick="joinGroup('${group.groupId}')">
                                加入
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    groupsDiv.innerHTML = html;
}

// 创建兴趣小组
function createGroup() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    const name = document.getElementById('groupName').value;
    const game = document.getElementById('groupGame').value;
    const description = document.getElementById('groupDesc').value;
    
    if (!name || !game || !description) {
        showToast('请填写完整的小组信息！', 'warning');
        return;
    }
    
    // 创建新小组
    const newGroup = {
        groupId: 'g' + Date.now(),
        name: name,
        game: game,
        description: description,
        avatar: currentUser.avatar,
        members: 1,
        creator: currentUser.userId,
        createdAt: new Date().toISOString().split('T')[0]
    };
    
    // 添加到小组列表开头
    groups.unshift(newGroup);
    
    // 重新加载小组列表
    loadGroups();
    
    // 重置表单
    document.getElementById('newGroupForm').reset();
    
    // 显示成功消息
    showToast('兴趣小组创建成功！', 'success');
}

// 加入小组
function joinGroup(groupId) {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    const group = groups.find(g => g.groupId === groupId);
    if (group) {
        // 增加成员数
        group.members++;
        
        // 添加到我的小组列表
        const myGroupsDiv = document.getElementById('myGroups');
        
        // 如果是第一个小组，清空默认提示
        if (myGroupsDiv.innerHTML.includes('暂未加入任何小组')) {
            myGroupsDiv.innerHTML = '';
        }
        
        // 检查是否已经加入
        if (!myGroupsDiv.innerHTML.includes(group.groupId)) {
            const groupItem = `
                <div class="list-group-item" data-group-id="${group.groupId}">
                    <div class="d-flex align-items-center">
                        <img src="${group.avatar}" class="rounded-circle me-2" alt="${group.name}" width="30" height="30">
                        <div>
                            <h6 class="mb-0">${group.name}</h6>
                            <small class="text-muted">${group.game}</small>
                        </div>
                    </div>
                </div>
            `;
            
            myGroupsDiv.insertAdjacentHTML('beforeend', groupItem);
        }
        
        // 重新加载小组列表
        loadGroups();
        
        showToast(`已加入 ${group.name}！`, 'success');
    }
}

// 加载排行榜
function loadRankings() {
    // 加载王者荣耀排行榜
    const kingGloryRanking = document.getElementById('kingGloryRanking');
    let html = '';
    
    rankings['王者荣耀'].forEach(player => {
        const rankClass = player.rank <= 3 ? 
                          (player.rank === 1 ? 'gold' : player.rank === 2 ? 'silver' : 'bronze') : 
                          'other';
        
        html += `
            <div class="ranking-item">
                <div class="ranking-number ${rankClass}">${player.rank}</div>
                <img src="${player.avatar}" class="ranking-avatar" alt="${player.username}">
                <div class="flex-grow-1">
                    <h6 class="mb-0">${player.username}</h6>
                    <small class="text-muted">${player.level}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold">${player.points}</div>
                    <small class="text-muted">积分</small>
                </div>
            </div>
        `;
    });
    
    kingGloryRanking.innerHTML = html;
    
    // 加载英雄联盟排行榜
    const lolRanking = document.getElementById('lolRanking');
    html = '';
    
    rankings['英雄联盟'].forEach(player => {
        const rankClass = player.rank <= 3 ? 
                          (player.rank === 1 ? 'gold' : player.rank === 2 ? 'silver' : 'bronze') : 
                          'other';
        
        html += `
            <div class="ranking-item">
                <div class="ranking-number ${rankClass}">${player.rank}</div>
                <img src="${player.avatar}" class="ranking-avatar" alt="${player.username}">
                <div class="flex-grow-1">
                    <h6 class="mb-0">${player.username}</h6>
                    <small class="text-muted">${player.level}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold">${player.points}</div>
                    <small class="text-muted">积分</small>
                </div>
            </div>
        `;
    });
    
    lolRanking.innerHTML = html;
    
    // 加载绝地求生排行榜
    const pubgRanking = document.getElementById('pubgRanking');
    html = '';
    
    rankings['绝地求生'].forEach(player => {
        const rankClass = player.rank <= 3 ? 
                          (player.rank === 1 ? 'gold' : player.rank === 2 ? 'silver' : 'bronze') : 
                          'other';
        
        html += `
            <div class="ranking-item">
                <div class="ranking-number ${rankClass}">${player.rank}</div>
                <img src="${player.avatar}" class="ranking-avatar" alt="${player.username}">
                <div class="flex-grow-1">
                    <h6 class="mb-0">${player.username}</h6>
                    <small class="text-muted">${player.level}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold">${player.points}</div>
                    <small class="text-muted">积分</small>
                </div>
            </div>
        `;
    });
    
    pubgRanking.innerHTML = html;
}

// 加载个人资料数据
function loadProfileData() {
    if (!currentUser) return;
    
    // 更新基本信息
    document.getElementById('profileUsername').textContent = currentUser.username;
    document.getElementById('profileLevel').textContent = '段位：' + (currentUser.level || '未设置');
    document.getElementById('profileGamePref').textContent = currentUser.gamePreference || '未设置';
    document.getElementById('profileOnlineTime').textContent = currentUser.onlineTime || '未设置';
    document.getElementById('profileJoinDate').textContent = currentUser.joinDate || '2023-10-01';
    document.getElementById('userAvatar').src = currentUser.avatar;
    
    // 加载游戏战绩
    loadGameStats();
    
    // 加载好友列表
    loadFriendsList();
    
    // 加载开黑记录
    loadMatchHistory();
    
    // 加载我的成就
    loadMyAchievements();
}

// 加载游戏战绩
function loadGameStats() {
    const gameStatsDiv = document.getElementById('gameStats');
    
    // 模拟游戏战绩数据
    const stats = [
        { label: '总场次', value: currentUser.totalGames || 0, icon: 'fa-gamepad' },
        { label: '胜率', value: (currentUser.winRate || 0) + '%', icon: 'fa-trophy' },
        { label: 'MVP次数', value: Math.floor((currentUser.totalGames || 0) * 0.15), icon: 'fa-star' },
        { label: '好友数量', value: Math.floor(Math.random() * 50) + 10, icon: 'fa-users' },
        { label: '开黑次数', value: Math.floor((currentUser.totalGames || 0) * 0.6), icon: 'fa-headset' },
        { label: '社区贡献', value: Math.floor(Math.random() * 100) + 20, icon: 'fa-comment' }
    ];
    
    let html = '';
    stats.forEach(stat => {
        html += `
            <div class="col-md-4 mb-3">
                <div class="game-stat-card">
                    <i class="fas ${stat.icon} fa-2x mb-3 text-primary"></i>
                    <div class="stat-value">${stat.value}</div>
                    <div class="stat-label">${stat.label}</div>
                </div>
            </div>
        `;
    });
    
    gameStatsDiv.innerHTML = html;
}

// 加载好友列表
function loadFriendsList() {
    const friendsListDiv = document.getElementById('friendsList');
    
    // 模拟好友数据
    const friends = mockUsers.slice(0, 4);
    
    let html = '';
    friends.forEach(friend => {
        const status = Math.random() > 0.5 ? 'online' : (Math.random() > 0.5 ? 'in-game' : 'offline');
        const statusText = status === 'online' ? '在线' : (status === 'in-game' ? '游戏中' : '离线');
        const statusClass = status === 'online' ? 'success' : (status === 'in-game' ? 'warning' : 'secondary');
        
        html += `
            <div class="col-md-6 mb-3">
                <div class="card friend-card">
                    <div class="card-body">
                        <div class="d-flex align-items-center">
                            <div class="position-relative me-3">
                                <img src="${friend.avatar}" class="rounded-circle" alt="${friend.username}" width="50" height="50">
                                <div class="friend-status ${status}"></div>
                            </div>
                            <div class="flex-grow-1">
                                <h6 class="mb-0">${friend.username}</h6>
                                <small class="text-muted">${friend.gamePreference} · ${friend.level}</small>
                                <div>
                                    <span class="badge bg-${statusClass}">${statusText}</span>
                                </div>
                            </div>
                            <button class="btn btn-sm btn-outline-primary">
                                <i class="fas fa-gamepad"></i> 邀请
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    friendsListDiv.innerHTML = html;
}

// 加载开黑记录
function loadMatchHistory() {
    const matchHistoryDiv = document.getElementById('matchHistory');
    
    // 模拟开黑记录
    const history = [];
    for (let i = 0; i < 5; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.getFullYear() + '-' + 
                       (date.getMonth() + 1).toString().padStart(2, '0') + '-' + 
                       date.getDate().toString().padStart(2, '0');
        
        const isWin = Math.random() > 0.4;
        const game = ['王者荣耀', '英雄联盟', '和平精英'][Math.floor(Math.random() * 3)];
        
        history.push({
            date: dateStr,
            game: game,
            result: isWin ? '胜利' : '失败',
            duration: Math.floor(Math.random() * 20) + 15 + '分钟',
            teammates: Math.floor(Math.random() * 3) + 2
        });
    }
    
    let html = '';
    history.forEach(match => {
        const resultClass = match.result === '胜利' ? 'win' : 'lose';
        
        html += `
            <div class="list-group-item match-history-item">
                <div class="d-flex w-100 justify-content-between">
                    <h6 class="mb-1">${match.game}</h6>
                    <span class="match-result-badge ${resultClass}">${match.result}</span>
                </div>
                <p class="mb-1">${match.date} · 时长 ${match.duration} · ${match.teammates} 名队友</p>
            </div>
        `;
    });
    
    matchHistoryDiv.innerHTML = html;
}

// 加载我的成就
function loadMyAchievements() {
    const myAchievementsDiv = document.getElementById('myAchievements');
    
    // 模拟成就数据
    const achievements = [
        { name: '开黑新手', desc: '完成10次开黑', progress: 100, icon: 'fa-medal' },
        { name: '社交达人', desc: '添加20个好友', progress: 75, icon: 'fa-user-friends' },
        { name: '游戏专家', desc: '在3款游戏中达到钻石段位', progress: 33, icon: 'fa-crown' },
        { name: '社区贡献者', desc: '发布10篇优质帖子', progress: 60, icon: 'fa-comment-dots' },
        { name: '团队领袖', desc: '创建5个兴趣小组', progress: 20, icon: 'fa-flag' }
    ];
    
    let html = '';
    achievements.forEach(achievement => {
        html += `
            <div class="mb-3">
                <div class="d-flex align-items-center mb-1">
                    <i class="fas ${achievement.icon} me-2 text-primary"></i>
                    <div class="flex-grow-1">
                        <h6 class="mb-0">${achievement.name}</h6>
                        <small class="text-muted">${achievement.desc}</small>
                    </div>
                    <span>${achievement.progress}%</span>
                </div>
                <div class="progress">
                    <div class="progress-bar" role="progressbar" style="width: ${achievement.progress}%"></div>
                </div>
            </div>
        `;
    });
    
    myAchievementsDiv.innerHTML = html;
}

// 显示提示消息
function showToast(message, type = 'info') {
    // 创建toast容器（如果不存在）
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        document.body.appendChild(toastContainer);
    }
    
    // 创建toast元素
    const toastId = 'toast-' + Date.now();
    const toastHtml = `
        <div id="${toastId}" class="toast align-items-center text-white bg-${type} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    // 添加到容器
    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    
    // 显示toast
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // 自动移除
    toastElement.addEventListener('hidden.bs.toast', function() {
        toastElement.remove();
    });
}

// 邀请好友功能
function inviteFriend() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    // 创建一个模态框来邀请好友
    const modalHtml = `
        <div class="modal fade" id="inviteFriendModal" tabindex="-1" aria-labelledby="inviteFriendModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="inviteFriendModalLabel">邀请好友</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label for="inviteCode" class="form-label">邀请码</label>
                            <div class="input-group">
                                <input type="text" class="form-control" id="inviteCode" value="${generateInviteCode()}" readonly>
                                <button class="btn btn-outline-secondary" type="button" id="copyInviteBtn">复制</button>
                            </div>
                            <div class="form-text">分享此邀请码给好友，邀请他们加入开黑星球</div>
                        </div>
                        <div class="mb-3">
                            <label for="inviteLink" class="form-label">邀请链接</label>
                            <div class="input-group">
                                <input type="text" class="form-control" id="inviteLink" value="${window.location.origin}?invite=${currentUser.userId}" readonly>
                                <button class="btn btn-outline-secondary" type="button" id="copyLinkBtn">复制</button>
                            </div>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="btn btn-primary" id="shareToWechat">
                                <i class="fab fa-weixin me-2"></i>分享到微信
                            </button>
                            <button class="btn btn-success" id="shareToQQ">
                                <i class="fab fa-qq me-2"></i>分享到QQ
                            </button>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">关闭</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // 添加模态框到页面
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // 显示模态框
    const inviteFriendModal = new bootstrap.Modal(document.getElementById('inviteFriendModal'));
    inviteFriendModal.show();
    
    // 绑定复制邀请码按钮
    document.getElementById('copyInviteBtn').addEventListener('click', function() {
        const inviteCode = document.getElementById('inviteCode');
        inviteCode.select();
        document.execCommand('copy');
        showToast('邀请码已复制！', 'success');
    });
    
    // 绑定复制链接按钮
    document.getElementById('copyLinkBtn').addEventListener('click', function() {
        const inviteLink = document.getElementById('inviteLink');
        inviteLink.select();
        document.execCommand('copy');
        showToast('邀请链接已复制！', 'success');
    });
    
    // 绑定分享到微信按钮
    document.getElementById('shareToWechat').addEventListener('click', function() {
        showToast('请使用微信扫描二维码分享', 'info');
    });
    
    // 绑定分享到QQ按钮
    document.getElementById('shareToQQ').addEventListener('click', function() {
        showToast('请使用QQ扫描二维码分享', 'info');
    });
    
    // 模态框关闭时移除DOM
    document.getElementById('inviteFriendModal').addEventListener('hidden.bs.modal', function() {
        this.remove();
    });
}

// 生成邀请码
function generateInviteCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// 显示语音设置
function showVoiceSettings() {
    if (!currentUser) {
        showToast('请先登录！', 'warning');
        return;
    }
    
    // 创建语音设置模态框
    const modalHtml = `
        <div class="modal fade" id="voiceSettingsModal" tabindex="-1" aria-labelledby="voiceSettingsModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="voiceSettingsModalLabel">语音设置</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label for="inputDevice" class="form-label">输入设备</label>
                            <select class="form-select" id="inputDevice">
                                <option value="default">默认麦克风</option>
                                <option value="headset">耳机麦克风</option>
                                <option value="webcam">摄像头麦克风</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label for="outputDevice" class="form-label">输出设备</label>
                            <select class="form-select" id="outputDevice">
                                <option value="default">默认扬声器</option>
                                <option value="headset">耳机</option>
                                <option value="speakers">外接扬声器</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label for="micVolume" class="form-label">麦克风音量</label>
                            <input type="range" class="form-range" min="0" max="100" value="80" id="micVolume">
                            <div class="d-flex justify-content-between">
                                <span>0</span>
                                <span id="micVolumeValue">80</span>
                                <span>100</span>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="speakerVolume" class="form-label">扬声器音量</label>
                            <input type="range" class="form-range" min="0" max="100" value="70" id="speakerVolume">
                            <div class="d-flex justify-content-between">
                                <span>0</span>
                                <span id="speakerVolumeValue">70</span>
                                <span>100</span>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="voiceQuality" class="form-label">语音质量</label>
                            <select class="form-select" id="voiceQuality">
                                <option value="low">低质量 (节省流量)</option>
                                <option value="medium" selected>中等质量</option>
                                <option value="high">高质量 (清晰度优先)</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="noiseSuppression" checked>
                                <label class="form-check-label" for="noiseSuppression">
                                    噪音抑制
                                </label>
                            </div>
                        </div>
                        <div class="mb-3">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="autoGainControl" checked>
                                <label class="form-check-label" for="autoGainControl">
                                    自动增益控制
                                </label>
                            </div>
                        </div>
                        <div class="mb-3">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" id="echoCancellation" checked>
                                <label class="form-check-label" for="echoCancellation">
                                    回声消除
                                </label>
                            </div>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="btn btn-primary" id="testMic">
                                <i class="fas fa-microphone me-2"></i>测试麦克风
                            </button>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
                        <button type="button" class="btn btn-primary" id="saveVoiceSettings">保存设置</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // 添加模态框到页面
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // 显示模态框
    const voiceSettingsModal = new bootstrap.Modal(document.getElementById('voiceSettingsModal'));
    voiceSettingsModal.show();
    
    // 更新音量显示
    document.getElementById('micVolume').addEventListener('input', function() {
        document.getElementById('micVolumeValue').textContent = this.value;
    });
    
    document.getElementById('speakerVolume').addEventListener('input', function() {
        document.getElementById('speakerVolumeValue').textContent = this.value;
    });
    
    // 测试麦克风按钮
    document.getElementById('testMic').addEventListener('click', function() {
        showToast('正在测试麦克风...', 'info');
        
        // 模拟麦克风测试
        setTimeout(() => {
            showToast('麦克风工作正常！', 'success');
        }, 1500);
    });
    
    // 保存设置按钮
    document.getElementById('saveVoiceSettings').addEventListener('click', function() {
        // 保存语音设置到本地存储
        const voiceSettings = {
            inputDevice: document.getElementById('inputDevice').value,
            outputDevice: document.getElementById('outputDevice').value,
            micVolume: document.getElementById('micVolume').value,
            speakerVolume: document.getElementById('speakerVolume').value,
            voiceQuality: document.getElementById('voiceQuality').value,
            noiseSuppression: document.getElementById('noiseSuppression').checked,
            autoGainControl: document.getElementById('autoGainControl').checked,
            echoCancellation: document.getElementById('echoCancellation').checked
        };
        
        localStorage.setItem('voiceSettings', JSON.stringify(voiceSettings));
        showToast('语音设置已保存！', 'success');
        
        // 关闭模态框
        voiceSettingsModal.hide();
    });
    
    // 模态框关闭时移除DOM
    document.getElementById('voiceSettingsModal').addEventListener('hidden.bs.modal', function() {
        this.remove();
    });
}