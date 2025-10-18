// تسجيل الخروج
document.getElementById('logout')?.addEventListener('click', () => {
  alert('تم تسجيل الخروج بنجاح!');
  window.location.href = 'login.html';
});

// ======= اختبارات تفاعلية =======
const tests = {
  html: [
    { q: "وسم الفقرة في HTML هو؟", options: ["<h1>", "<p>", "<div>", "<span>"], answer: 1 },
    { q: "وسم الصور في HTML؟", options: ["<img>", "<src>", "<picture>", "<image>"], answer: 0 }
  ],
  css: [
    { q: "خاصية تغيير لون الخلفية في CSS؟", options: ["color", "background-color", "bg", "background"], answer: 1 }
  ],
  js: [
    { q: "كيف نكتب تعليق في JavaScript؟", options: ["// تعليق", "<!-- -->", "# تعليق", "/* */"], answer: 0 }
  ]
};

function startTest(course) {
  const container = document.getElementById('quiz-container');
  const questionsDiv = document.getElementById('quiz-questions');
  const result = document.getElementById('quiz-result');
  container.style.display = 'block';
  questionsDiv.innerHTML = '';
  result.textContent = '';
  document.getElementById('quiz-title').textContent = "اختبار: " + course.toUpperCase();

  tests[course]?.forEach((item, idx) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'question';
    qDiv.innerHTML = `<p>${idx+1}. ${item.q}</p>` +
      item.options.map((opt, i) => `<label><input type="radio" name="q${idx}" value="${i}"> ${opt}</label>`).join('<br>');
    questionsDiv.appendChild(qDiv);
  });
}

function submitQuiz() {
  let score = 0;
  document.querySelectorAll('#quiz-questions .question').forEach((q, idx) => {
    const selected = q.querySelector('input:checked');
    if (selected && parseInt(selected.value) === tests[selected.name.replace('q','')][idx]?.answer) score++;
  });
  document.getElementById('quiz-result').textContent = `نتيجتك: ${score} / ${document.querySelectorAll('#quiz-questions .question').length}`;
}

// ======= مساعد AI تفاعلي =======
const aiBtn = document.createElement('button');
aiBtn.textContent = "مساعد AI";
aiBtn.className = "btn";
aiBtn.style.position = "fixed";
aiBtn.style.bottom = "20px";
aiBtn.style.left = "20px";
document.body.appendChild(aiBtn);

aiBtn.addEventListener('click', async () => {
  const question = prompt("اسأل مساعد AI أي سؤال برمجي:");
  if (question) {
    alert(`رد المساعد AI: ${question} → مثال: ${question.length * 2} حرف`); // نموذج تجريبي
  }
});
