// Course data structure
const coursesData = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        description: "Learn HTML, CSS, and JavaScript basics to build modern websites",
        icon: "fas fa-code",
        difficulty: "beginner",
        duration: "8 weeks",
        progress: 0,
        lessons: [
            {
                id: 1,
                title: "Introduction to HTML",
                content: `
                    <h3>HTML Basics</h3>
                    <p>HTML (HyperText Markup Language) is the standard markup language for creating web pages.</p>
                    <h4>Key Concepts:</h4>
                    <ul>
                        <li>Elements and Tags</li>
                        <li>Attributes</li>
                        <li>Document Structure</li>
                        <li>Semantic HTML</li>
                    </ul>
                    <h4>Example:</h4>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hello World!&lt;/h1&gt;
    &lt;p&gt;This is my first HTML page.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                `,
                completed: false
            },
            {
                id: 2,
                title: "CSS Styling",
                content: `
                    <h3>CSS Fundamentals</h3>
                    <p>CSS (Cascading Style Sheets) is used to style and layout web pages.</p>
                    <h4>Key Topics:</h4>
                    <ul>
                        <li>Selectors</li>
                        <li>Properties and Values</li>
                        <li>Box Model</li>
                        <li>Flexbox and Grid</li>
                    </ul>
                    <h4>Example:</h4>
                    <pre><code>body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
}

.header {
    background-color: #333;
    color: white;
    padding: 1rem;
}</code></pre>
                `,
                completed: false
            },
            {
                id: 3,
                title: "JavaScript Basics",
                content: `
                    <h3>JavaScript Programming</h3>
                    <p>JavaScript adds interactivity and dynamic behavior to web pages.</p>
                    <h4>Core Concepts:</h4>
                    <ul>
                        <li>Variables and Data Types</li>
                        <li>Functions</li>
                        <li>DOM Manipulation</li>
                        <li>Event Handling</li>
                    </ul>
                    <h4>Example:</h4>
                    <pre><code>function greetUser  (name) {
    return "Hello, " + name + "!";
}

document.getElementById("button").addEventListener("click", function() {
    alert(greetUser  ("Student"));
});</code></pre>
                `,
                completed: false
            }
        ]
    },
    {
        id: 2,
        title: "Database Management",
        description: "Master SQL and database design principles for data management",
        icon: "fas fa-database",
        difficulty: "intermediate",
        duration: "10 weeks",
        progress: 0,
        lessons: [
            {
                id: 1,
                title: "Database Fundamentals",
                content: `
                    <h3>Introduction to Databases</h3>
                    <p>Learn the basics of database systems and relational database concepts.</p>
                    <h4>Key Topics:</h4>
                    <ul>
                        <li>What is a Database?</li>
                        <li>RDBMS vs NoSQL</li>
                        <li>Tables, Rows, and Columns</li>
                        <li>Primary and Foreign Keys</li>
                    </ul>
                `,
                completed: false
            },
            {
                id: 2,
                title: "SQL Queries",
                content: `
                    <h3>SQL Query Language</h3>
                    <p>Learn to write SQL queries to retrieve and manipulate data.</p>
                    <h4>SQL Commands:</h4>
                    <ul>
                        <li>SELECT statements</li>
                        <li>WHERE clauses</li>
                        <li>JOIN operations</li>
                        <li>GROUP BY and ORDER BY</li>
                    </ul>
                    <h4>Example:</h4>
                    <pre><code>SELECT customers.name, orders.total
FROM customers
JOIN orders ON customers.id = orders.customer_id
WHERE orders.date >= '2024-01-01'
ORDER BY orders.total DESC;</code></pre>
                `,
                completed: false
            }
        ]
    },
    {
        id: 3,
        title: "Network Security",
        description: "Learn cybersecurity fundamentals and network protection strategies",
        icon: "fas fa-shield-alt",
        difficulty: "advanced",
        duration: "12 weeks",
        progress: 0,
        lessons: [
            {
                id: 1,
                title: "Security Fundamentals",
                content: `
                    <h3>Cybersecurity Basics</h3>
                    <p>Understanding the fundamentals of information security.</p>
                    <h4>Core Principles:</h4>
                    <ul>
                        <li>Confidentiality</li>
                        <li>Integrity</li>
                        <li>Availability</li>
                        <li>Authentication</li>
                    </ul>
                `,
                completed: false
            },
            {
                id: 2,
                title: "Network Threats",
                content: `
                    <h3>Common Network Threats</h3>
                    <p>Identify and understand various types of network security threats.</p>
                    <h4>Threat Types:</h4>
                    <ul>
                        <li>Malware</li>
                        <li>Phishing</li>
                        <li>DDoS Attacks</li>
                        <li>Man-in-the-Middle</li>
                    </ul>
                `,
                completed: false
            }
        ]
    },
    {
        id: 4,
        title: "Cloud Computing",
        description: "Explore cloud platforms, services, and deployment strategies",
        icon: "fas fa-cloud",
        difficulty: "intermediate",
        duration: "9 weeks",
        progress: 0,
        lessons: [
            {
                id: 1,
                title: "Cloud Fundamentals",
                content: `
                    <h3>Introduction to Cloud Computing</h3>
                    <p>Understanding cloud computing concepts and service models.</p>
                    <h4>Service Models:</h4>
                    <ul>
                        <li>IaaS (Infrastructure as a Service)</li>
                        <li>PaaS (Platform as a Service)</li>
                        <li>SaaS (Software as a Service)</li>
                    </ul>
                `,
                completed: false
            }
        ]
    },
    {
        id: 5,
        title: "Mobile App Development",
        description: "Build mobile applications for iOS and Android platforms",
        icon: "fas fa-mobile-alt",
        difficulty: "intermediate",
        duration: "11 weeks",
        progress: 0,
        lessons: [
            {
                id: 1,
                title: "Mobile Development Basics",
                content: `
                    <h3>Getting Started with Mobile Development</h3>
                    <p>Learn the fundamentals of mobile app development.</p>
                    <h4>Development Approaches:</h4>
                    <ul>
                        <li>Native Development</li>
                        <li>Cross-Platform Development</li>
                        <li>Hybrid Apps</li>
                        <li>Progressive Web Apps</li>
                    </ul>
                `,
                completed: false
            }
        ]
    },
    {
        id: 6,
        title: "Data Science & Analytics",
        description: "Learn data analysis, visualization, and machine learning basics",
        icon: "fas fa-chart-bar",
        difficulty: "advanced",
        duration: "14 weeks",
        progress: 0,
        lessons: [
            {
                id: 1,
                title: "Data Science Introduction",
                content: `
                    <h3>What is Data Science?</h3>
                    <p>Understanding the field of data science and its applications.</p>
                    <h4>Key Areas:</h4>
                    <ul>
                        <li>Data Collection</li>
                        <li>Data Cleaning</li>
                        <li>Data Analysis</li>
                        <li>Data Visualization</li>
                        <li>Machine Learning</li>
                    </ul>
                `,
                completed: false
            }
        ]
    }
];

let currentCourse = null;
let currentLessonIndex = 0;

// ======================
// Initialization
// ======================
document.addEventListener('DOMContentLoaded', function() {
    loadProgressFromStorage();
    loadCourses();
    loadProgress();
    setupEventListeners();
    setupThumbnailPreview();
});

// ======================
// Load Courses
// ======================
function loadCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    coursesData.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

// ======================
// Create Course Card
// ======================
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.setAttribute('role', 'listitem');
    card.tabIndex = 0;
    card.addEventListener('click', () => openCourse(course.id));
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openCourse(course.id);
        }
    });

    const completedLessons = course.lessons.filter(lesson => lesson.completed).length;
    const progressPercentage = (completedLessons / course.lessons.length) * 100 || 0;

    card.innerHTML = `
        <div class="course-icon" aria-hidden="true">
            <i class="${course.icon}"></i>
        </div>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-meta">
            <span class="difficulty ${course.difficulty}">${course.difficulty}</span>
            <span class="duration">${course.duration}</span>
        </div>
        <div class="course-progress" aria-label="Course progress">
            <div class="progress-bar" style="width: ${progressPercentage}%"></div>
        </div>
        <div class="course-actions">
            <button class="btn btn-primary" type="button" aria-label="${progressPercentage > 0 ? 'Continue' : 'Start'} course ${course.title}">${progressPercentage > 0 ? 'Continue' : 'Start Course'}</button>
            <button class="btn btn-secondary" type="button" aria-label="Preview course ${course.title}">Preview</button>
            <button class="btn btn-warning" type="button" aria-label="Edit course ${course.title}">Edit</button>
        </div>
    `;

    const [startBtn, previewBtn, editBtn] = card.querySelectorAll('button');

    startBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        startCourse(course.id);
    });

    previewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        previewCourse(course.id);
    });

    editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        editCourse(course.id);
    });

    return card;
}

// ======================
// Load Progress Dashboard
// ======================
function loadProgress() {
    const progressDashboard = document.getElementById('progressDashboard');

    const totalCourses = coursesData.length;
    const completedCourses = coursesData.filter(course => course.lessons.length > 0 && course.lessons.every(lesson => lesson.completed)).length;
    const totalLessons = coursesData.reduce((sum, course) => sum + course.lessons.length, 0);
    const completedLessons = coursesData.reduce((sum, course) => sum + course.lessons.filter(lesson => lesson.completed).length, 0);
    const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    progressDashboard.innerHTML = `
        <div class="progress-card" role="region" aria-label="Courses Completed">
            <i class="fas fa-graduation-cap" aria-hidden="true"></i>
            <h3>Courses Completed</h3>
            <div class="progress-number">${completedCourses}</div>
            <p>out of ${totalCourses} courses</p>
        </div>
        <div class="progress-card" role="region" aria-label="Lessons Completed">
            <i class="fas fa-book-open" aria-hidden="true"></i>
            <h3>Lessons Completed</h3>
            <div class="progress-number">${completedLessons}</div>
            <p>out of ${totalLessons} lessons</p>
        </div>
        <div class="progress-card" role="region" aria-label="Overall Progress">
            <i class="fas fa-chart-line" aria-hidden="true"></i>
            <h3>Overall Progress</h3>
            <div class="progress-number">${overallProgress}%</div>
            <p>completion rate</p>
        </div>
        <div class="progress-card" role="region" aria-label="Achievements">
            <i class="fas fa-trophy" aria-hidden="true"></i>
            <h3>Achievements</h3>
            <div class="progress-number">${Math.floor(completedLessons / 5)}</div>
            <p>badges earned</p>
        </div>
    `;
}

// ======================
// Event Listeners Setup
// ======================
function setupEventListeners() {
    const modal = document.getElementById('courseModal');
    const closeBtn = document.querySelector('.close');

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        modal.setAttribute('hidden', '');
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
            modal.setAttribute('hidden', '');
        }
    });

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            modal.setAttribute('hidden', '');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToSection(this.getAttribute('href').substring(1));
        });
    });

    // Handle Add Course Form Submission
    const courseForm = document.getElementById('courseForm');
    courseForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const newCourse = {
            id: coursesData.length ? coursesData[coursesData.length - 1].id + 1 : 1,
            title: document.getElementById('title').value.trim(),
            code: document.getElementById('code').value.trim(),
            description: document.getElementById('short_description').value.trim(),
            icon: 'fas fa-book',
            difficulty: 'beginner',
            duration: document.getElementById('duration').value.trim() + ' hours',
            progress: 0,
            lessons: [],
            category: document.getElementById('category').value.trim(),
            level: document.getElementById('level').value.trim(),
            thumbnail_url: document.getElementById('thumbnail').value.trim() || ''
        };

        coursesData.push(newCourse);
        saveProgress();
        loadCourses();
        courseForm.reset();
        document.getElementById('thumbnailPreview').style.display = 'none';
        showNotification('Course added successfully!', 'success');
    });
}

// ======================
// Scroll to Section
// ======================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
}

// ======================
// Open Course Modal
// ======================
function openCourse(courseId) {
    currentCourse = coursesData.find(course => course.id === courseId);
    if (!currentCourse) return;

    currentLessonIndex = 0;
    showCourseModal();
}

function startCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    currentLessonIndex = course.lessons.findIndex(lesson => !lesson.completed);
    if (currentLessonIndex < 0) currentLessonIndex = 0;
    currentCourse = course;
    showCourseModal();
}

function previewCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const modal = document.getElementById('courseModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2 id="modalTitle">${course.title}</h2>
        <p id="modalDesc">${course.description}</p>
        <div class="course-meta">
            <span class="difficulty ${course.difficulty}">${course.difficulty}</span>
            <span class="duration">${course.duration}</span>
        </div>
        <h3>Course Outline:</h3>
        <ul>
            ${course.lessons.map(lesson => `<li>${lesson.title} ${lesson.completed ? '<i class="fas fa-check" style="color: green;"></i>' : ''}</li>`).join('')}
        </ul>
        <div class="lesson-nav">
            <button class="btn btn-primary" onclick="startCourse(${course.id})">Start Course</button>
        </div>
    `;
    modal.removeAttribute('hidden');
    modal.classList.add('show');
}

// ======================
// Show Course Modal with Lesson
// ======================
function showCourseModal() {
    if (!currentCourse) return;

    const modal = document.getElementById('courseModal');
    const modalBody = document.getElementById('modalBody');
    const lesson = currentCourse.lessons[currentLessonIndex];

    modalBody.innerHTML = `
        <h2 id="modalTitle">${currentCourse.title}</h2>
        <div class="lesson-progress" aria-live="polite">
            Lesson ${currentLessonIndex + 1} of ${currentCourse.lessons.length}
        </div>
        <div class="lesson-content">
            <h3>${lesson.title}</h3>
            ${lesson.content}
        </div>
        <div class="lesson-nav">
                    <button class="btn btn-secondary" onclick="previousLesson()" ${currentLessonIndex === 0 ? 'disabled' : ''} aria-label="Previous lesson">
                <i class="fas fa-arrow-left" aria-hidden="true"></i> Previous
            </button>
            <button class="btn btn-primary" onclick="completeLesson()" aria-label="${lesson.completed ? 'Mark lesson as incomplete' : 'Mark lesson as complete'}">
                ${lesson.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
            </button>
            <button class="btn btn-secondary" onclick="nextLesson()" ${currentLessonIndex === currentCourse.lessons.length - 1 ? 'disabled' : ''} aria-label="Next lesson">
                Next <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
        </div>
    `;
    modal.removeAttribute('hidden');
    modal.classList.add('show');
}

// ======================
// Lesson Navigation
// ======================
function previousLesson() {
    if (currentLessonIndex > 0) {
        currentLessonIndex--;
        showCourseModal();
    }
}

function nextLesson() {
    if (currentLessonIndex < currentCourse.lessons.length - 1) {
        currentLessonIndex++;
        showCourseModal();
    }
}

function completeLesson() {
    if (!currentCourse) return;
    const lesson = currentCourse.lessons[currentLessonIndex];
    lesson.completed = !lesson.completed;
    saveProgress();
    loadCourses();
    loadProgress();
    showCourseModal();

    if (lesson.completed) {
        showNotification('Lesson completed! Great job!', 'success');
        if (currentCourse.lessons.every(l => l.completed)) {
            setTimeout(() => showNotification('🎉 Congratulations! You completed the entire course!', 'success'), 1000);
        }
    }
}

// ======================
// Save & Load Progress
// ======================
function saveProgress() {
    try {
        localStorage.setItem('itCoursesProgress', JSON.stringify(coursesData));
    } catch (e) {
        console.error('Error saving progress:', e);
    }
}

function loadProgressFromStorage() {
    const saved = localStorage.getItem('itCoursesProgress');
    if (saved) {
        try {
            const savedData = JSON.parse(saved);
            savedData.forEach(savedCourse => {
                const course = coursesData.find(c => c.id === savedCourse.id);
                if (course) {
                    course.lessons.forEach((lesson, index) => {
                        if (savedCourse.lessons && savedCourse.lessons[index]) {
                            lesson.completed = savedCourse.lessons[index].completed;
                        }
                    });
                }
            });
        } catch (e) {
            console.error('Error loading progress:', e);
        }
    }
}

// ======================
// Notifications
// ======================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : '#cce7ff'};
        color: ${type === 'success' ? '#155724' : '#004085'};
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease forwards;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        notification.addEventListener('animationend', () => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        });
    }, 3000);
}

// ======================
// Thumbnail Preview Setup
// ======================
function setupThumbnailPreview() {
    const thumbnailInput = document.getElementById('thumbnail');
    const thumbnailPreview = document.getElementById('thumbnailPreview');

    if (!thumbnailInput || !thumbnailPreview) return;

    thumbnailInput.addEventListener('input', () => {
        const url = thumbnailInput.value.trim();
        if (url) {
            thumbnailPreview.src = url;
            thumbnailPreview.style.display = 'block';
        } else {
            thumbnailPreview.style.display = 'none';
            thumbnailPreview.src = '';
        }
    });
}

// ======================
// Edit Course Feature
// ======================
function editCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const modal = document.getElementById('courseModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h3>Edit Course: ${course.title}</h3>
        <div class="form-group">
            <label for="editTitle">Title</label>
            <input type="text" id="editTitle" value="${course.title}">
        </div>
        <div class="form-group">
            <label for="editCode">Code</label>
            <input type="text" id="editCode" value="${course.code || ''}">
        </div>
        <div class="form-group">
            <label for="editDescription">Description</label>
            <textarea id="editDescription">${course.description}</textarea>
        </div>
        <div class="form-group">
            <label for="editCategory">Category</label>
            <input type="text" id="editCategory" value="${course.category || ''}">
        </div>
        <div class="form-group">
            <label for="editLevel">Level</label>
            <input type="text" id="editLevel" value="${course.level || ''}">
        </div>
        <div class="form-group">
            <label for="editDuration">Duration (hours)</label>
            <input type="number" id="editDuration" value="${parseInt(course.duration) || ''}">
        </div>
        <div class="form-group">
            <label for="editThumbnail">Thumbnail URL</label>
            <input type="url" id="editThumbnail" value="${course.thumbnail_url || ''}">
        </div>
        <button class="btn btn-success" onclick="saveCourseEdits(${course.id})">Save Changes</button>
    `;

    modal.removeAttribute('hidden');
    modal.classList.add('show');
}

function saveCourseEdits(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    course.title = document.getElementById('editTitle').value.trim();
    course.code = document.getElementById('editCode').value.trim();
    course.description = document.getElementById('editDescription').value.trim();
    course.category = document.getElementById('editCategory').value.trim();
    course.level = document.getElementById('editLevel').value.trim();
    course.duration = document.getElementById('editDuration').value.trim() + ' hours';
    course.thumbnail_url = document.getElementById('editThumbnail').value.trim();

    saveProgress();
    loadCourses();

    const modal = document.getElementById('courseModal');
    modal.classList.remove('show');
    modal.setAttribute('hidden', '');
    showNotification('Course updated successfully!', 'success');
}