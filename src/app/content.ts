export const SECTIONS = ['university', 'school', 'journey', 'skills', 'interests', 'achievements', 'creativeTitle', 'futureTitle', 'contact', 'privacy'] as const;

export const INTERESTS = [
    ['gameTitle', 'gameDetail'],
    ['graphicsTitle', 'graphicsDetail'],
    ['mlTitle', 'mlDetail'],
    ['radioTitle', 'radioDetail'],
    ['bioTitle', 'bioDetail'],
] as const;
export const TECHNOLOGIES = ['Python', 'C++', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Angular', 'Django', 'PostgreSQL'];
export const GITHUB = 'https://github.com/MirasRakhmetolla';
export const COURSES = [
    ['2024–2025', 'fall', 'completed', [
        'Calculus I', 'English (Intermediate B1)', 'History of Kazakhstan',
        'Information and Communication Technologies', 'Linear Algebra for Engineers', 'Programming Principles I',
    ]],
    ['2024–2025', 'spring', 'completed', [
        'Calculus II', 'Discrete Structures', 'English (Intermediate B1)',
        'Socio-political Knowledge Module', 'Programming Principles II',
    ]],
    ['2025–2026', 'fall', 'completed', [
        'Algorithms and Data Structures', 'Databases', 'Physical Education', 'Physics I', 'Russian Language', 'Statistics',
    ]],
    ['2025–2026', 'spring', 'completed', [
        'Object Modeling using Polygon Surface', 'Object-Oriented Programming and Design',
        'Operating Systems and System Programming', 'Physical Education', 'Professional Kazakh Language (C2)', 'Web Development',
    ]],
    ['2026–2027', 'fall', 'ongoing', [
        'Computer Architecture', 'Differential Equations', 'Foundations of Electrical Engineering I',
        'Introduction to Machine Learning', 'Philosophy', 'Software Engineering',
    ]],
] as const;
