import breastCancerPoster from '../assets/posters/breast-cancer-ml-poster.jpg';
import eventBookingPoster from '../assets/posters/event-booking-poster.jpg';
import hotelBookingPoster from '../assets/posters/hotel-booking-poster.jpg';
import trainReservationPoster from '../assets/posters/train-reservation-poster.jpg';
import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  FeaturedProject,
  GitHubRepoSummary,
  SkillCategory,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Mamidipally Manish',
  shortName: 'M. Manish',
  title: 'Java Developer | Backend Developer | AI/ML Enthusiast',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, India',
  email: 'mamidipallymanish6@gmail.com',
  phone: '+91-9948493388',
  githubUrl: 'https://github.com/manishmanimidipally',
  githubUsername: 'manishmanimidipally',
  linkedinUrl: 'https://www.linkedin.com/in/manish-mamidipally-334ab4313/',
  leetcodeUrl: 'https://leetcode.com/u/MAMIDIPALLY_MANISH',
  resumePath: '/Manish_Mamidipally_Resume.pdf',
  resumeFileName: 'Manish_Mamidipally_Resume.pdf',
  heroSummary:
    "I'm a Computer Science graduate passionate about building reliable backend applications, solving problems, and developing practical software solutions using Java and modern technologies.",
  availabilityLabel: 'Open to Opportunities',
  availabilityDetail: 'Java Developer · Backend Developer · Software Engineer (Fresher)',
};

export const ABOUT_INFO = {
  paragraphs: [
    "I'm a 2026 Computer Science and Engineering graduate specializing in Artificial Intelligence and Machine Learning. I enjoy developing backend applications using Java, Spring Boot, Hibernate, and MySQL.",
    'Through academic and personal projects, I have gained practical experience in application development, database management, REST API development, and machine learning.',
    "I'm continuously improving my technical skills and looking for opportunities to contribute to real-world software development projects.",
  ],
  quickFacts: [
    { label: 'Education', value: 'B.Tech CSE (AI/ML)' },
    { label: 'Graduation', value: '2026 (CGPA 8.02/10)' },
    { label: 'Location', value: 'Hyderabad, India' },
    { label: 'Primary Focus', value: 'Java Backend Development' },
    { label: 'Experience', value: 'Fresher' },
    { label: 'Problem Solving', value: '70+ DSA problems' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across backend engineering, data workflows, and DSA.',
    items: ['Java', 'JavaScript', 'SQL', 'Python', 'C'],
  },
  {
    id: 'core-java',
    title: 'Core Java',
    description: 'Foundational object-oriented design, concurrency, and database connectivity.',
    items: [
      'OOP Concepts',
      'Collections Framework',
      'Exception Handling',
      'Multithreading',
      'JDBC',
      'Servlets Basics',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    description: 'Building layered, secure REST services and ORM-backed persistence.',
    items: [
      'Spring Boot',
      'Spring Framework',
      'Spring Security',
      'Hibernate',
      'Spring Data JPA',
      'REST APIs',
      'JWT Authentication',
      'Swagger / OpenAPI',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational schema design, foreign-key constraints, joins, and aggregations.',
    items: ['MySQL', 'SQLite'],
  },
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    description: 'Clean, responsive interfaces for full-stack web applications.',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Daily development, build automation, and version control environment.',
    items: ['Git', 'GitHub', 'Maven', 'VS Code', 'IntelliJ IDEA', 'Eclipse'],
  },
  {
    id: 'additional',
    title: 'Additional & ML',
    description: 'Container fundamentals and Python data science / machine learning libraries.',
    items: ['Docker Basics', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-Learn'],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'train-reservation-system',
    index: '01',
    title: 'RailConnect (RailNova) — Train Reservation System',
    subtitle: 'Full-Stack Web App · Spring Boot 3.2, JWT, MySQL 8 & React 18',
    year: '2026',
    category: 'Full-Stack Java & React',
    shortDescription:
      'A full-stack train reservation platform featuring corridor stop-sequence search, pessimistic seat locking, JWT role-based authentication, simulated checkout, PNR lookup, FIFO waitlist promotion, PDF e-tickets, and an admin console.',
    detailedOverview:
      'Built a full-stack train reservation system combining a Java 21 / Spring Boot 3.2 REST backend (9 controllers, 16 services, 16 JPA entities over MySQL 8.0) with a React 18 + Vite frontend deployed on AWS Amplify. Enforces stateless JWT authentication via Spring Security, prevents double-booking using JPA PESSIMISTIC_WRITE locks with 10-minute checkout seat holds, supports 90% refund cancellations with automated FIFO waitlist promotion, generates downloadable PDF e-tickets, and documents all endpoints via OpenAPI / Swagger UI.',
    techStack: [
      'Java 21',
      'Spring Boot 3.2',
      'Spring Security & JWT',
      'Spring Data JPA',
      'MySQL 8',
      'React 18',
      'OpenAPI / Swagger',
    ],
    keyFeatures: [
      'Corridor train search verifying origin-to-destination stop sequences across a 14-day rolling schedule',
      'Interactive coach & berth map (1A, 2A, 3A, SL, CC, EC) with AVAILABLE, HELD, and BOOKED states',
      'Concurrency-safe reservations via JPA PESSIMISTIC_WRITE locks with 10-minute seat holds',
      'Simulated checkout payment flow, 10-character PNR generation, and public PNR lookup',
      'Cancellation with 90% simulated refund, FIFO waitlist auto-promotion, and PDF e-ticket export',
      'Role-based Admin Dashboard (ROLE_ADMIN) for trains, stations, routes, schedules, coaches, and seats',
    ],
    githubUrl: 'https://github.com/manishmanimidipally/Train_Reservation_System',
    liveDemoUrl: 'https://main.d186qjgtzuwasg.amplifyapp.com/',
    apiDocsUrl: 'https://railnova-api.duckdns.org/swagger-ui/index.html',
    posterImage: trainReservationPoster,
    posterAlt:
      'RailConnect Train Reservation System editorial poster showing high-speed rail corridor, seat grid, and Spring Boot JWT React MySQL stack',
    architectureType: 'train-fullstack',
    architectureSummary: [
      'React 18 + Vite frontend (AWS Amplify) connects to Spring Boot REST APIs via Axios JWT interceptors',
      'Spring Security + JWT filter secures passenger and ROLE_ADMIN endpoints across 9 controllers',
      '16 Services coordinate PESSIMISTIC_WRITE seat locks, rolling schedules, and FIFO waitlist promotion',
      'Spring Data JPA & Hibernate persist 16 MySQL 8 entities with @RestControllerAdvice error handling',
    ],
    packageStructure: [
      'com.railconnect.controller (9 controllers: Auth, Train, Search, Station, Booking, Payment, Pnr, User, Admin)',
      'com.railconnect.service & service.impl (16 services: BookingService, SeatService, WaitingListService, PnrService, ...)',
      'com.railconnect.entity & repository (16 JPA entities + PESSIMISTIC_WRITE locking repositories)',
      'com.railconnect.security, config & exception (JWT filter, SecurityConfig, OpenApiConfig, GlobalExceptionHandler)',
      'frontend/src (13 passenger pages, 6 admin panels, Axios clients, PDF ticket generator) & database/schema.sql',
    ],
    endpoints: [
      { method: 'POST', path: '/api/auth/login', summary: 'Authenticate user and issue JWT token' },
      {
        method: 'GET',
        path: '/api/trains/search/detailed',
        summary: 'Search corridor trains and fares between stations',
      },
      {
        method: 'GET',
        path: '/api/trains/{trainId}/availability',
        summary: 'Fetch coach and seat availability map',
      },
      {
        method: 'POST',
        path: '/api/bookings',
        summary: 'Create booking with pessimistic seat lock',
      },
      {
        method: 'POST',
        path: '/api/payments/demo',
        summary: 'Process simulated payment and confirm PNR',
      },
      {
        method: 'GET',
        path: '/api/pnr/{pnrNumber}',
        summary: 'Look up public PNR reservation status',
      },
      {
        method: 'POST',
        path: '/api/bookings/{id}/cancel',
        summary: 'Cancel booking and trigger FIFO waitlist promotion',
      },
    ],
  },
  {
    id: 'hotel-booking-system',
    index: '02',
    title: 'Hotel Booking System',
    subtitle: 'REST API · 4-Layer Spring Boot Backend',
    year: '2026',
    category: 'Backend REST API',
    shortDescription:
      'A Spring Boot hotel reservation REST API that manages rooms and bookings with database-level date overlap prevention, transactional integrity, and centralized error handling.',
    detailedOverview:
      'Designed and implemented a structured 4-layer Spring Boot backend (Controller, Service, Repository, Entity) backed by Hibernate and Spring Data JPA over MySQL. Separates internal domain entities from external API contracts using DTOs (RoomDTO, BookingDTO, RoomRequest, BookingRequest) and enforces ACID guarantees on reservations with @Transactional and custom JPA overlap queries.',
    techStack: ['Java', 'Spring Boot', 'Hibernate', 'Spring Data JPA', 'MySQL', 'REST API'],
    keyFeatures: [
      'Room management (CRUD endpoints & available room lookup)',
      'Booking creation and cancellation workflows',
      'Guest booking history lookup by guest email',
      'Clean REST API design using Request/Response DTO pattern',
      '4-layer architecture (Controller, Service, Repository, Entity)',
      'Prevention of overlapping bookings via custom JPA date-overlap queries',
      'ACID transaction management using @Transactional',
      'Centralized exception handling via @ControllerAdvice GlobalExceptionHandler',
    ],
    githubUrl: 'https://github.com/manishmanimidipally/Hostel_Booking_System',
    secondaryGithubUrl: {
      label: 'Full-Stack Hackathon Edition (Spring Security + React)',
      url: 'https://github.com/manishmanimidipally/HotelBookingSystem',
    },
    posterImage: hotelBookingPoster,
    posterAlt:
      'Hotel Booking System editorial poster showing architectural hotel illustration, keycard, check-in timeline, and Java Spring Boot Hibernate MySQL stack',
    architectureType: 'hotel-api',
    architectureSummary: [
      'Controller Layer exposes REST resources under /api/v1/rooms and /api/v1/bookings',
      'Service Layer runs date validation, overlap rules, and @Transactional boundaries',
      'Repository Layer uses Spring Data JPA custom queries against MySQL 8',
      'GlobalExceptionHandler (@ControllerAdvice) maps RoomNotFoundException, DateOverlapException, and BookingException into consistent ErrorResponse payloads',
    ],
    packageStructure: [
      'com.hotelreservation.controller (RoomController, BookingController)',
      'com.hotelreservation.service (RoomService, BookingService)',
      'com.hotelreservation.repository (RoomRepository, BookingRepository)',
      'com.hotelreservation.entity (Room, Booking)',
      'com.hotelreservation.dto (RoomDTO, BookingDTO, RoomRequest, BookingRequest)',
      'com.hotelreservation.exception & handler (DateOverlapException, GlobalExceptionHandler)',
    ],
    endpoints: [
      { method: 'POST', path: '/api/v1/rooms', summary: 'Create a new room record' },
      { method: 'GET', path: '/api/v1/rooms/available', summary: 'List currently available rooms' },
      { method: 'POST', path: '/api/v1/bookings', summary: 'Create booking with date-overlap check' },
      {
        method: 'GET',
        path: '/api/v1/bookings/guest/{guestEmail}',
        summary: 'Retrieve guest booking history',
      },
      { method: 'DELETE', path: '/api/v1/bookings/{bookingId}', summary: 'Cancel an existing booking' },
    ],
  },
  {
    id: 'event-management-ticket-booking',
    index: '03',
    title: 'Event Management and Ticket Booking System',
    subtitle: 'Core Java · JDBC & DAO Layered Application',
    year: '2026',
    category: 'Core Java & JDBC',
    shortDescription:
      'A 3-layer Core Java and JDBC application managing users, admins, events, seats, bookings, and payments across 6 foreign-key-linked MySQL tables.',
    detailedOverview:
      'Built to demonstrate solid Core Java fundamentals, Object-Oriented Programming, Collections Framework, and raw JDBC database persistence without heavy frameworks. Uses explicit DAO interfaces and DAOImpl classes with PreparedStatement and ResultSet over a normalized 6-table MySQL schema, backed by Service classes and custom checked/domain exceptions.',
    techStack: ['Core Java', 'JDBC', 'MySQL', 'SQL', 'OOP', 'Collections Framework'],
    keyFeatures: [
      'User registration, login, profile updates, and password management',
      'Event management (create, view, search, update, and delete events)',
      'Seat management with real-time availability checks and status updates',
      'End-to-end ticket booking workflow tied to user and seat records',
      'Booking cancellation with status synchronization',
      'Payment workflow linking payment status and methods to bookings',
      'Strict DAO, DAOImpl, and Service-layer separation with custom exceptions',
    ],
    githubUrl: 'https://github.com/manishmanimidipally/EventManagement_And_TicketBookingSystem',
    posterImage: eventBookingPoster,
    posterAlt:
      'Event Management and Ticket Booking System editorial poster showing venue seating layout, ticket stub, relational database nodes, and Core Java JDBC DAO MySQL stack',
    architectureType: 'event-jdbc',
    architectureSummary: [
      'Model Package defines 6 domain entities: User, Admin, Event, Seat, Booking, Payment',
      'Service Layer (UserService, EventService, BookingService, PaymentService, AdminService) enforces business rules',
      'DAO & DAOImpl Layers execute parameterized SQL via JDBC PreparedStatement and ResultSet',
      'Custom exceptions (SeatNotAvailableException, BookingException, EventNotFoundException, UserNotFoundException) prevent invalid state transitions',
    ],
    packageStructure: [
      'com.eventbooking.model (User, Admin, Event, Seat, Booking, Payment)',
      'com.eventbooking.dao & daoimpl (6 DAO interfaces + JDBC implementations)',
      'com.eventbooking.service (UserService, EventService, BookingService, PaymentService, AdminService)',
      'com.eventbooking.exception (SeatNotAvailableException, BookingException, PaymentException, ...)',
      'com.eventbooking.util (DBConnection, IDGenerator) & database/event_booking.sql',
    ],
  },
  {
    id: 'breast-cancer-prediction-ml',
    index: '04',
    title: 'Breast Cancer Prediction Using Machine Learning',
    subtitle: '3-Level Hierarchical Stacking Ensemble · PCCDA 2026 Paper',
    year: '2025–2026',
    category: 'Machine Learning Research',
    shortDescription:
      'An end-to-end hierarchical stacking ensemble ML pipeline trained on the Wisconsin Breast Cancer Diagnostic Dataset, co-authored and presented at PCCDA 2026 in South Korea.',
    detailedOverview:
      'Developed a 4-stage Python machine learning pipeline using Pandas, NumPy, and Scikit-Learn to classify breast mass FNA biopsy records as Benign or Malignant. Combines StandardScaler and SMOTE class balancing with a 3-level hierarchical stacking ensemble (Logistic Regression, SVM, KNN, and Random Forest base learners feeding Logistic Regression and Gradient Boosting meta-learners), verified with 5-fold cross-validation.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'SMOTE', 'Streamlit'],
    keyFeatures: [
      'Data cleaning and standardization across 30 FNA biopsy features (569 records)',
      'Feature engineering and SMOTE class balancing for training stability',
      '3-level hierarchical stacking model development (4 base + 2 meta-learners)',
      'Hyperparameter tuning across linear, distance-based, and tree models',
      '5-fold cross-validation achieving 97.5% accuracy and 0.99 ROC-AUC',
      'Streamlit diagnostic interface supporting sample testing and top-6 predictor manual entry',
    ],
    githubUrl:
      'https://github.com/manishmanimidipally/Breast-Cancer-Prediction-Using-Machine-Learning',
    posterImage: breastCancerPoster,
    posterAlt:
      'Breast Cancer Prediction Using Machine Learning research poster showing hierarchical stacking diagram, ROC-AUC curve, and PCCDA 2026 metrics',
    achievement:
      'Co-authored and presented at PCCDA 2026, Sejong University, South Korea (June 2026).',
    architectureType: 'breast-cancer-ml',
    architectureSummary: [
      'Input & Preprocessing: 30 FNA features scaled via StandardScaler and balanced with SMOTE',
      'Level 1 Base Learners: Logistic Regression, SVM, KNN, and Random Forest (5-fold out-of-fold predictions)',
      'Level 2 Meta-Learners: Logistic Regression and Gradient Boosting trained on Level-1 outputs',
      'Level 3 Final Ensemble: Averaged meta-learner probabilities with 1.7% train-test gap and zero benign false positives',
    ],
    packageStructure: [
      'major project/model.ipynb — Exploratory analysis, tuning, and cross-validation',
      'major project/export_model.py — HierarchicalStackingModel class & training pipeline',
      'major project/app.py — Streamlit clinical support web interface',
      'major project/test_model.py — 7-case validation suite (per-class, edge cases, 5-fold CV)',
      'major project/data.csv & model.joblib — Wisconsin dataset (569 records) & serialized model',
    ],
    metrics: [
      { label: '5-Fold CV Accuracy', value: '97.5%' },
      { label: 'ROC-AUC Score', value: '0.99' },
      { label: 'Train–Test Gap', value: '1.7%' },
      { label: 'Benign False Positives', value: '0 / 357' },
    ],
  },
];

export const INTERNSHIP_EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Java Full Stack Trainee',
    company: 'Codegnan',
    duration: 'July 2026 – December 2026',
    badgeLabel: 'Training',
    highlights: [
      'Completed Java Full Stack Development training covering frontend and backend development.',
      'Gained practical knowledge of building full-stack web applications.',
      'Worked with Java, Spring Boot, React.js, SQL, and MySQL.',
      'Learned REST API development, database connectivity, and frontend-backend integration.',
      'Practiced Java programming, object-oriented programming, and application development through hands-on implementations.',
    ],
  },
  {
    role: 'Data Science Intern (Python)',
    company: 'SkillAudit.ai',
    location: 'Remote',
    duration: 'July 2026 (1 Month)',
    badgeLabel: 'Internship',
    highlights: [
      'Completed 4 guided end-to-end mini-projects within a 1-month intensive internship track.',
      'Authored Python scripts using Pandas and Scikit-Learn for data cleaning, exploratory data analysis, and feature engineering.',
      'Trained, evaluated, and compared supervised machine learning models across both regression and classification tasks.',
    ],
    miniProjects: [
      {
        title: 'Titanic Exploratory Data Analysis',
        category: 'EDA',
        detail: 'Survival feature exploration, missing-value imputation, and demographic visualization.',
      },
      {
        title: 'Employee Salary Prediction',
        category: 'Regression',
        detail: 'Feature encoding, scaling, and regression modeling with an interactive predictor app.',
      },
      {
        title: 'Credit Card Fraud Detection',
        category: 'Classification',
        detail: 'Imbalanced transaction classification evaluated with precision, recall, and ROC-AUC.',
      },
      {
        title: 'First End-to-End ML Model',
        category: 'Pipeline',
        detail: 'Complete workflow from raw dataset cleaning through train-test evaluation.',
      },
    ],
    repoUrl: 'https://github.com/manishmanimidipally/Data_Science_Projects',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
    institution: 'CMR College of Engineering & Technology',
    location: 'Hyderabad, Telangana',
    period: 'Jul 2023 – May 2026',
    grade: 'CGPA: 8.02 / 10',
    note: 'Core coursework in Java, OOP, DBMS, Data Structures & Algorithms, and Machine Learning.',
  },
  {
    degree: 'Diploma in Engineering',
    field: 'Computer Science and Engineering',
    institution: 'Kshatriya College of Engineering',
    location: 'Nizamabad, Telangana',
    period: 'Jun 2020 – May 2023',
    note: 'Built foundational programming, SQL, and computer science systems knowledge.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    field: 'General Studies',
    institution: 'Goutham High School, Korutla',
    location: 'Jagitial, Telangana',
    period: 'Mar 2015 – Apr 2020',
  },
];

export const CERTIFICATIONS_AND_ACHIEVEMENTS: CertificationItem[] = [
  {
    title: 'Certificate of Presentation — PCCDA 2026',
    issuer: 'Sejong University, South Korea',
    date: 'June 2026',
    detail:
      'Co-authored and presented the research paper on Breast Cancer Prediction using a 3-Level Hierarchical Stacking Ensemble at the 6th International Conference on Paradigms of Communication, Computing and Data Analytics.',
    highlight: true,
  },
  {
    title: 'Core Java with JDBC and MySQL',
    issuer: 'Codegnan, Hyderabad',
    date: '2026',
    detail:
      'Hands-on backend training covering Core Java, OOP, Collections, Exception Handling, JDBC, and MySQL database integration.',
  },
  {
    title: '100 Days of Python Bootcamp',
    issuer: 'Udemy',
    date: 'Completed',
    detail:
      'Comprehensive Python programming track spanning scripting, object-oriented design, data processing, and web foundations.',
  },
  {
    title: 'AI Foundation & AI Advanced Certifications',
    issuer: 'Hexart Institute',
    date: 'July 2025',
    detail:
      'Covered foundational and advanced concepts in Machine Learning, Deep Learning, and AI Robotics.',
  },
  {
    title: '70+ DSA Problems Solved',
    issuer: 'LeetCode (Java & Python)',
    date: 'Ongoing',
    detail:
      'Consistent practice in arrays, strings, hash maps, linked lists, recursion, queues, and algorithmic problem solving.',
  },
];

// Fallback verified repository snapshot in case GitHub public API is rate-limited or offline
export const FALLBACK_GITHUB_PROFILE = {
  public_repos: 30,
  followers: 2,
};

export const SELECTED_REPOS_FALLBACK: GitHubRepoSummary[] = [
  {
    name: 'Train_Reservation_System',
    description:
      'Full-stack train reservation platform (RailConnect / RailNova) built with Java 21, Spring Boot 3.2, JWT, MySQL 8, and React 18 with pessimistic seat locking and live AWS Amplify demo.',
    language: 'Java',
    html_url: 'https://github.com/manishmanimidipally/Train_Reservation_System',
    homepage: 'https://main.d186qjgtzuwasg.amplifyapp.com/',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-09T04:00:00Z',
  },
  {
    name: 'Interview-Preparation_Application',
    description:
      'InterviewPilot AI — company-specific interview preparation platform in React 18, Vite, Tailwind CSS, and Recharts with coding runner and mock interviews.',
    language: 'JavaScript',
    html_url: 'https://github.com/manishmanimidipally/Interview-Preparation_Application',
    homepage: 'https://interview-preparation-topaz-psi.vercel.app/',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-11-15T00:00:00Z',
  },
  {
    name: 'Manish_Portfolio',
    description:
      'Developer portfolio built with React 18, TypeScript, Tailwind CSS, and Framer Motion showcasing backend, full-stack, and ML engineering work.',
    language: 'TypeScript',
    html_url: 'https://github.com/manishmanimidipally/Manish_Portfolio',
    homepage: 'https://manish-portfolio-sigma-nine.vercel.app/',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-08T00:00:00Z',
  },
  {
    name: 'Hostel_Booking_System',
    description:
      'Hotel Booking System REST API built with Java, Spring Boot, Hibernate, Spring Data JPA, and MySQL with date-overlap prevention.',
    language: 'Java',
    html_url: 'https://github.com/manishmanimidipally/Hostel_Booking_System',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-07T13:12:19Z',
  },
  {
    name: 'HotelBookingSystem',
    description:
      'Full-stack hackathon hotel discovery and booking app using Spring Boot 3, Spring Security JWT, MySQL, JavaMailSender, and React.',
    language: 'Java',
    html_url: 'https://github.com/manishmanimidipally/HotelBookingSystem',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-16T18:29:42Z',
  },
  {
    name: 'EventManagement_And_TicketBookingSystem',
    description:
      'Core Java & JDBC layered application with DAO pattern, service classes, custom exceptions, and 6-table MySQL schema.',
    language: 'Java',
    html_url: 'https://github.com/manishmanimidipally/EventManagement_And_TicketBookingSystem',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-30T17:03:28Z',
  },
  {
    name: 'Breast-Cancer-Prediction-Using-Machine-Learning',
    description:
      '3-level hierarchical stacking ensemble ML pipeline and Streamlit diagnostic app; research presented at PCCDA 2026.',
    language: 'Jupyter Notebook',
    html_url:
      'https://github.com/manishmanimidipally/Breast-Cancer-Prediction-Using-Machine-Learning',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-06-19T04:30:34Z',
  },
  {
    name: 'DSA',
    description:
      'Java implementations of Data Structures & Algorithms problems across arrays, hash maps, linked lists, queues, and recursion.',
    language: 'Java',
    html_url: 'https://github.com/manishmanimidipally/DSA',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-28T09:33:45Z',
  },
  {
    name: 'Data_Science_Projects',
    description:
      'SkillAudit.ai internship notebooks & apps: Titanic EDA, Employee Salary Prediction, Credit Card Fraud Detection, and ML pipeline.',
    language: 'Jupyter Notebook',
    html_url: 'https://github.com/manishmanimidipally/Data_Science_Projects',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-07-26T13:17:01Z',
  },
];
