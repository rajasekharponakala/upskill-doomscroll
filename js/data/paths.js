// Ordered routes through the tracks. The cloud and DevOps ones mirror the names of
// KodeKloud's role-based paths and link to them; the sequence here is our own.
(function () {
  const kk = (slug) => 'https://kodekloud.com/learning-path/' + slug;
  window.PATHS = [
    { name: 'DevOps Engineer', url: kk('devops-engineer'), tracks: ['devops-beginner', 'linux', 'git-github', 'shell-bash', 'docker', 'kubernetes', 'terraform', 'devops', 'devsecops'] },
    { name: 'Cloud Engineer', url: kk('cloud-engineer'), tracks: ['linux', 'network-engineer', 'cloud-computing', 'aws', 'docker', 'terraform', 'aws-best-practices'] },
    { name: 'Kubernetes Administrator', url: kk('kubernetes-administrator'), tracks: ['linux', 'docker', 'network-engineer', 'kubernetes', 'devsecops'] },
    { name: 'Kubernetes Developer', url: kk('kubernetes-developer'), tracks: ['git-github', 'docker', 'kubernetes', 'api-design', 'system-design'] },
    { name: 'Site Reliability Engineer', url: kk('site-reliability-engineer'), tracks: ['linux', 'shell-bash', 'golang', 'kubernetes', 'devops', 'system-design', 'backend-performance-best-practices'] },
    { name: 'Platform Engineer', url: kk('platform-engineer'), tracks: ['docker', 'terraform', 'kubernetes', 'git-github', 'devsecops', 'api-design', 'software-architect'] },
    { name: 'System Administrator', url: kk('system-administrator'), tracks: ['linux', 'shell-bash', 'network-engineer', 'cyber-security', 'git-github'] },
    { name: 'Frontend Developer', tracks: ['frontend-beginner', 'html', 'css', 'javascript', 'git-github', 'typescript', 'react', 'frontend-performance-best-practices'] },
    { name: 'Backend Developer', tracks: ['backend-beginner', 'python', 'sql', 'git-github', 'api-design', 'backend', 'redis', 'system-design'] },
    { name: 'AI Engineer', tracks: ['python', 'prompt-engineering', 'ai-engineer', 'ai-agents', 'ai-red-teaming', 'mlops'] },
    { name: 'Software Architect', tracks: ['system-design', 'software-design-architecture', 'architecture-patterns', 'distributed-systems', 'design-walkthroughs', 'software-architect'] },
    { name: 'Tech Lead to Manager', tracks: ['tech-lead', 'agile-delivery', 'stakeholders', 'engineering-manager', 'hiring-careers'] },
    { name: 'Data', tracks: ['sql', 'data-analyst', 'python-data-analysis', 'data-engineer', 'machine-learning'] },
  ];
})();
