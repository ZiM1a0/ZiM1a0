// API集成功能
document.addEventListener('DOMContentLoaded', function() {
    // 从GitHub API获取项目数据
    async function fetchGitHubProjects() {
        try {
            // 这里使用一个示例API，实际使用时可以替换为您的GitHub用户名
            const response = await fetch('https://api.github.com/users/octocat/repos?sort=updated&per_page=6');
            const projects = await response.json();
            
            displayProjects(projects);
        } catch (error) {
            console.error('获取GitHub项目失败:', error);
            // 如果API调用失败，显示示例项目
            displaySampleProjects();
        }
    }
    
    // 显示项目
    function displayProjects(projects) {
        const projectsGrid = document.getElementById('projectsGrid');
        
        if (!projectsGrid) return;
        
        projectsGrid.innerHTML = '';
        
        projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            
            // 为每个项目生成随机图片（实际项目中可以使用项目相关的图片）
            const randomImageId = Math.floor(Math.random() * 1000);
            const imageUrl = `https://picsum.photos/400/200?random=${randomImageId}`;
            
            // 获取项目的主要语言，如果没有则使用默认值
            const language = project.language || '多种语言';
            
            projectCard.innerHTML = `
                <div class="project-image">
                    <img src="${imageUrl}" alt="${project.name}">
                </div>
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description || '暂无描述'}</p>
                    <div class="project-tags">
                        <span class="project-tag">${language}</span>
                        <span class="project-tag">${project.stargazers_count} Stars</span>
                    </div>
                    <a href="${project.html_url}" target="_blank" class="btn btn-outline">查看项目</a>
                </div>
            `;
            
            projectsGrid.appendChild(projectCard);
        });
    }
    
    // 示例项目数据（备用）
    function displaySampleProjects() {
        const projectsGrid = document.getElementById('projectsGrid');
        
        if (!projectsGrid) return;
        
        const sampleProjects = [
            {
                name: '电子商务平台',
                description: '一个完整的全栈电子商务解决方案，包含用户认证、支付集成和库存管理。',
                language: 'React/Node.js',
                stars: 24,
                url: '#',
                image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
            },
            {
                name: '任务管理应用',
                description: '一个直观的任务和项目管理工具，具有拖放功能和实时协作。',
                language: 'Vue.js/Firebase',
                stars: 18,
                url: '#',
                image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1139&q=80'
            },
            {
                name: '数据分析仪表板',
                description: '一个交互式数据可视化平台，用于分析和呈现复杂数据集。',
                language: 'Python/D3.js',
                stars: 32,
                url: '#',
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
            }
        ];
        
        projectsGrid.innerHTML = '';
        
        sampleProjects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            
            projectCard.innerHTML = `
                <div class="project-image">
                    <img src="${project.image}" alt="${project.name}">
                </div>
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        <span class="project-tag">${project.language}</span>
                        <span class="project-tag">${project.stars} Stars</span>
                    </div>
                    <a href="${project.url}" class="btn btn-outline">查看项目</a>
                </div>
            `;
            
            projectsGrid.appendChild(projectCard);
        });
    }
    
    // 初始化API调用
    fetchGitHubProjects();
    
    // 获取天气信息（示例API集成）
    async function fetchWeather() {
        try {
            // 这里使用示例API，实际项目中可以使用真实的位置和API密钥
            const response = await fetch('https://api.openweathermap.org/data/2.5/weather?q=Beijing&appid=your_api_key&units=metric');
            const weatherData = await response.json();
            
            // 在实际项目中，您可以在这里处理天气数据
            console.log('天气数据:', weatherData);
        } catch (error) {
            console.error('获取天气信息失败:', error);
        }
    }
    
    // 调用天气API（在实际项目中取消注释并添加API密钥）
    // fetchWeather();
});