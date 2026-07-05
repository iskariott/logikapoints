const fs = require('fs');
const path = require('path');

const folder = './';

const jsonFiles = [];

for (const file of fs.readdirSync(folder)) {
    if (!file.endsWith('.json')) continue;

    const filePath = path.join(folder, file);
    const content = fs.readFileSync(filePath, 'utf8').trim();

    if (!content) {
        console.log(`${file} - порожній, пропускаємо`);
        continue;
    }

    jsonFiles.push(JSON.parse(content));
}

// Перетворення % у бали (2-8)
function percentageToGrade(percentage) {
    return Math.round(2 + (percentage / 100) * 6);
}

const lessons = {};

// Проходимо по всіх файлах
for (const data of jsonFiles) {
    // Проходимо по всіх учнях у файлі
    for (const student of data) {
        if (!student.lessonResult) continue;

        const lessonCode = student.lessonResult.lessonName.split(' ')[0];

        if (!lessons[lessonCode]) {
            lessons[lessonCode] = [];
        }

        lessons[lessonCode].push({
            name: student.studentFullName,
            grade: percentageToGrade(student.lessonResult.percentage),
        });
    }
}

// Вивід
Object.keys(lessons)
    .sort((a, b) => a.localeCompare(b, 'uk'))
    .forEach((lessonCode) => {
        console.log(lessonCode);

        lessons[lessonCode]
            .sort((a, b) => a.name.localeCompare(b.name, 'uk'))
            .forEach((student) => {
                console.log(`${student.name}: ${student.grade}`);
            });

        console.log();
    });
