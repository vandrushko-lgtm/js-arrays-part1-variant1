// 1. Початкова база студентів
let students = [
  { id: 1, name: "Іван Петренко", age: 20, grade: 85.5, faculty: "IT" },
  { id: 2, name: "Олена Коваленко", age: 19, grade: 92.0, faculty: "Економіка" },
  { id: 3, name: "Максим Сидоренко", age: 21, grade: 74.5, faculty: "IT" },
  { id: 4, name: "Анна Мельник", age: 20, grade: 96.0, faculty: "Математика" },
];

const output = document.getElementById('output');

// Функція друку на екран
const print = (text, clear = false) => {
  if (clear) output.textContent = '';
  output.textContent += `${text}\n`;
  output.scrollTop = output.scrollHeight;
};

// Функція виводу списку студентів
const displayStudents = (list, title) => {
  print(`\n--- ${title} ---`, true);
  if (list.length === 0) {
    print("Список порожній або нікого не знайдено.");
    return;
  }
  list.forEach(s => {
    print(`[ID:${s.id}] ${s.name} | Вік: ${s.age} | Бал: ${s.grade} | Фак-т: ${s.faculty}`);
  });
};

// Показуємо всіх при старті
displayStudents(students, "Всі студенти");

// ==========================================
// 1. ДОДАВАННЯ СТУДЕНТА (з валідацією)
// ==========================================
document.getElementById('addBtn').addEventListener('click', () => {
  const name = document.getElementById('newName').value.trim();
  const age = parseInt(document.getElementById('newAge').value);
  const grade = parseFloat(document.getElementById('newGrade').value);
  const faculty = document.getElementById('newFaculty').value.trim();

  // Валідація крайніх випадків
  if (!name || !faculty) return print("\nПомилка: Заповніть ім'я та факультет!");
  if (isNaN(age) || age < 16 || age > 100) return print("\nПомилка: Некоректний вік (16-100)!");
  if (isNaN(grade) || grade < 0 || grade > 100) return print("\nПомилка: Некоректний бал (0-100)!");

  // Створення об'єкта
  const newStudent = {
    id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1, // Генеруємо новий ID
    name, age, grade, faculty
  };

  students.push(newStudent); // Додаємо в масив
  
  // Очищаємо форму
  document.getElementById('newName').value = '';
  document.getElementById('newAge').value = '';
  document.getElementById('newGrade').value = '';
  document.getElementById('newFaculty').value = '';

  displayStudents(students, "Оновлений список студентів");
  print(`✅ Студента "${name}" успішно додано!`);
});

// ==========================================
// 2. ПОШУК (метод find)
// ==========================================
document.getElementById('searchBtn').addEventListener('click', () => {
  const term = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!term) return print("\nВведіть ім'я для пошуку.");

  // find() повертає ПЕРШИЙ знайдений об'єкт, або undefined
  const found = students.find(s => s.name.toLowerCase().includes(term));
  
  print(`\n--- 🔍 Результат пошуку: "${term}" ---`, true);
  if (found) {
    print(`Знайдено: [ID:${found.id}] ${found.name} (Бал: ${found.grade}, Фак-т: ${found.faculty})`);
  } else {
    print(`Студента з таким іменем не знайдено.`);
  }
});

// ==========================================
// 3. ФІЛЬТРАЦІЯ (метод filter)
// ==========================================
document.getElementById('filterBtn').addEventListener('click', () => {
  // filter() повертає новий масив
  const topStudents = students.filter(s => s.grade > 80);
  displayStudents(topStudents, "Студенти з балом > 80");
});

// ==========================================
// 4. СОРТУВАННЯ (метод sort)
// ==========================================
document.getElementById('sortBtn').addEventListener('click', () => {
  // sort() змінює оригінал, тому робимо копію через spread operator [...]
  const sorted = [...students].sort((a, b) => b.grade - a.grade); // За спаданням
  displayStudents(sorted, "Відсортовано за балом (від найвищого)");
});

// Всі студенти
document.getElementById('showAllBtn').addEventListener('click', () => displayStudents(students, "Всі студенти"));

// ==========================================
// 5. СТАТИСТИКА (метод reduce)
// ==========================================
document.getElementById('statsBtn').addEventListener('click', () => {
  print(`\n--- 📊 АНАЛІТИКА ТА СТАТИСТИКА ---`, true);
  
  if(students.length === 0) return print("Немає даних для аналізу.");

  // Середній бал (reduce)
  const totalGrade = students.reduce((sum, s) => sum + s.grade, 0);
  const avgGrade = (totalGrade / students.length).toFixed(1);
  print(`📈 Середній бал по системі: ${avgGrade}`);

  // Найкращий студент (reduce)
  const bestStudent = students.reduce((best, s) => (s.grade > best.grade ? s : best), students[0]);
  print(`🏆 Найкращий студент: ${bestStudent.name} (${bestStudent.grade})`);

  // Розподіл за факультетами (reduce)
  const facultyDist = students.reduce((acc, s) => {
    acc[s.faculty] = (acc[s.faculty] || 0) + 1;
    return acc;
  }, {});
  
  print(`🏫 Розподіл по факультетах:`);
  Object.entries(facultyDist).forEach(([faculty, count]) => {
    print(`  - ${faculty}: ${count} осіб`);
  });
});