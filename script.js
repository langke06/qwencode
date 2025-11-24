// 导航网站脚本
document.addEventListener('DOMContentLoaded', function() {
    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    // 添加链接功能
    const linkNameInput = document.getElementById('linkName');
    const linkUrlInput = document.getElementById('linkUrl');
    const addLinkBtn = document.getElementById('addLinkBtn');
    const customLinksContainer = document.getElementById('customLinksContainer');
    
    // 搜索功能
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // 添加自定义链接
    addLinkBtn.addEventListener('click', addCustomLink);
    linkUrlInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addCustomLink();
        }
    });
    
    // 从localStorage加载自定义链接
    loadCustomLinks();
    
    // 搜索功能实现
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        if (!searchTerm) return;
        
        // 这里可以扩展为实际的搜索功能
        alert(`搜索: ${searchTerm}`);
        // 在实际应用中，这里可以过滤显示的链接
    }
    
    // 添加自定义链接
    function addCustomLink() {
        const name = linkNameInput.value.trim();
        const url = linkUrlInput.value.trim();
        
        if (!name || !url) {
            alert('请输入链接名称和地址');
            return;
        }
        
        // 验证URL格式
        if (!isValidUrl(url)) {
            alert('请输入有效的URL地址');
            return;
        }
        
        // 创建链接对象
        const link = {
            id: Date.now(),
            name: name,
            url: url
        };
        
        // 保存到localStorage
        saveLinkToStorage(link);
        
        // 添加到页面
        addLinkToPage(link);
        
        // 清空输入框
        linkNameInput.value = '';
        linkUrlInput.value = '';
    }
    
    // 验证URL格式
    function isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch (e) {
            return false;
        }
    }
    
    // 保存链接到localStorage
    function saveLinkToStorage(link) {
        let links = JSON.parse(localStorage.getItem('customLinks')) || [];
        links.push(link);
        localStorage.setItem('customLinks', JSON.stringify(links));
    }
    
    // 从localStorage加载链接
    function loadCustomLinks() {
        const links = JSON.parse(localStorage.getItem('customLinks')) || [];
        links.forEach(link => {
            addLinkToPage(link);
        });
    }
    
    // 从localStorage删除链接
    function removeLinkFromStorage(id) {
        let links = JSON.parse(localStorage.getItem('customLinks')) || [];
        links = links.filter(link => link.id !== id);
        localStorage.setItem('customLinks', JSON.stringify(links));
    }
    
    // 添加链接到页面
    function addLinkToPage(link) {
        const linkItem = document.createElement('div');
        linkItem.className = 'custom-link-item';
        linkItem.dataset.id = link.id;
        
        linkItem.innerHTML = `
            <a href="${link.url}" target="_blank">${link.name}</a>
            <button class="delete-btn" onclick="deleteCustomLink(${link.id})">删除</button>
        `;
        
        customLinksContainer.appendChild(linkItem);
    }
    
    // 删除自定义链接（全局函数，供onclick使用）
    window.deleteCustomLink = function(id) {
        // 从页面删除
        const linkItem = document.querySelector(`.custom-link-item[data-id="${id}"]`);
        if (linkItem) {
            linkItem.remove();
        }
        
        // 从localStorage删除
        removeLinkFromStorage(id);
    };
    
    // 网站分类过滤功能（可选扩展）
    document.querySelectorAll('.category-item h3').forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            const linksGrid = this.nextElementSibling;
            linksGrid.style.display = linksGrid.style.display === 'none' ? 'flex' : 'none';
        });
    });
});

// 防止在新标签页中丢失localStorage数据
window.addEventListener('beforeunload', function() {
    // 数据已自动保存到localStorage，无需额外处理
});