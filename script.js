const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const workoutButtons = document.querySelectorAll('.day-btn');
const dayMessage = document.querySelector('.day-message');
const calculateBtn = document.getElementById('calculateBtn');
const heightInput = document.getElementById('heightInput');
const weightInput = document.getElementById('weightInput');
const bmiResult = document.getElementById('bmiResult');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('show');
  });
}

if (workoutButtons.length && dayMessage) {
  workoutButtons.forEach((button) => {
    button.addEventListener('click', () => {
      workoutButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const day = button.dataset.day;
      dayMessage.textContent = `${day} workout: Focus on strength, mobility, and recovery for a better week.`;
    });
  });
}

// Exercise filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const exerciseCards = document.querySelectorAll('.exercise-card');

if (filterBtns.length && exerciseCards.length) {
  function setActiveFilter(btn) {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function filterGroup(group) {
    exerciseCards.forEach(card => {
      const g = card.dataset.group;
      if (group === 'all' || g === group) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.filter;
      setActiveFilter(btn);
      filterGroup(group);
    });
  });
}

if (calculateBtn && heightInput && weightInput && bmiResult) {
  const clearBtn = document.getElementById('clearBtn');

  function showBmiResult(bmi, rounded) {
    let message = '';
    bmiResult.classList.remove('good', 'warn', 'bad');
    if (bmi < 18.5) {
      message = 'Underweight — focus on calorie surplus and strength work.';
      bmiResult.classList.add('warn');
    } else if (bmi < 25) {
      message = 'Normal weight — maintain balanced training & nutrition.';
      bmiResult.classList.add('good');
    } else if (bmi < 30) {
      message = 'Overweight — combine cardio and strength while reviewing nutrition.';
      bmiResult.classList.add('warn');
    } else {
      message = 'Obese — consult a professional to create a safe gradual plan.';
      bmiResult.classList.add('bad');
    }

    bmiResult.textContent = `BMI: ${rounded} — ${message}`;
    bmiResult.animate(
      [
        { transform: 'translateY(6px)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 }
      ],
      { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }
    );
  }

  calculateBtn.addEventListener('click', () => {
    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);
    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
      bmiResult.textContent = 'Please enter valid height and weight values.';
      bmiResult.classList.remove('good', 'warn', 'bad');
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const rounded = bmi.toFixed(1);
    showBmiResult(bmi, rounded);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      heightInput.value = '';
      weightInput.value = '';
      bmiResult.textContent = '';
      bmiResult.classList.remove('good', 'warn', 'bad');
    });
  }
}
