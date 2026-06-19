export const backendProjects = [
  {
    id: 'be-001',
    title: 'CommandCore Framework',
    subtitle: 'Custom Java HTTP Framework',
    description:
      'Spring Boot benzeri bir mimariyi sıfırdan Java ile inşa eden hafif HTTP sunucu framework\'ü. DI container, annotation routing ve reflection tabanlı.',
    longDescription:
      'Pure Java 21 ile geliştirilen bu framework, Spring Boot\'un temel mekanizmalarını herhangi bir harici bağımlılık olmadan sıfırdan implemente eder. @Component, @Autowired, @GetMapping, @PostMapping, @QueryParam, @RequestBody gibi özel annotation\'lar, reflection tabanlı ClassScanner ile çalışan bir DI container ve çok iş parçacıklı HTTP request handler içerir. Projenin amacı, modern Java framework\'lerinin iç mimarisini derinlemesine anlamak ve sıfırdan bir HTTP sunucu ekosistemi kurmaktır.',
    tags: ['Java 21', 'Maven', 'Reflection API', 'Custom DI', 'HTTP Server'],
    status: 'COMPLETED',
    year: '2025',
    githubUrl: 'https://github.com/YildirimogCod/CommandCoreFramework',
    liveUrl: null,
    color: '#0080ff',
    stats: { commits: 3, lines: '1.2K', endpoints: 4 },
  },
  {
    id: 'be-002',
    title: 'ECommerce Intern API',
    subtitle: 'Spring Boot E-Commerce Backend',
    description:
      'Spring Boot 3.5 ile geliştirilmiş, JWT kimlik doğrulama, Redis önbellekleme ve PostgreSQL kullanan tam kapsamlı e-ticaret REST API\'si.',
    longDescription:
      'Java 21 ve Spring Boot 3.5.3 üzerine inşa edilen bu e-ticaret backend API\'si; Spring Security + JWT (JJWT 0.12.5) ile güvenli kimlik doğrulama, Redis ile performans optimizasyonu, Spring Data JPA + PostgreSQL ile veri yönetimi ve MapStruct ile nesne eşleştirme sağlar. Sayfalama (pagination), Spring Retry ile hata toleransı, Lombok ile temiz kod yapısı ve kapsamlı input validasyonu içerir. RESTful endpoint mimarisi ile ürün, kategori, kullanıcı ve sipariş yönetimi sunar.',
    tags: ['Spring Boot 3.5', 'Java 21', 'PostgreSQL', 'Redis', 'JWT', 'MapStruct'],
    status: 'COMPLETED',
    year: '2025',
    githubUrl: 'https://github.com/YildirimogCod/ECommerceIntern',
    liveUrl: null,
    color: '#00d4ff',
    stats: { commits: 3, lines: '4.8K', endpoints: 22 },
  },
];
