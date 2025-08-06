document.getElementById("currentDate").textContent = new Date().toDateString();
const modal = document.getElementById("modal");
const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const form = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");
const totalWorkouts = document.getElementById("totalWorkouts");
const totalDuration = document.getElementById("totalDuration");
const totalCalories = document.getElementById("totalCalories");

let workouts = [];

function renderWorkouts() {
    workoutList.innerHTML = "";

    workouts.forEach((workout) => {
        const card = document.createElement("div");
        card.className = "bg-white p-4 rounded shadow";

        card.innerHTML = `
            <h3 class="text-lg font-semibold">${workout.exercise}</h3>
            <p>Type: ${workout.type}</p>
            <p>Duration: ${workout.duration} mins</p>
            <p>Calories: ${workout.calories} kcal</p> `;

        workoutList.appendChild(card);
    });
};

function updateSummary() {
    const total = workouts.length;
    const time = workouts.reduce((acc, w) => acc + w.duration, 0);
    const cal = workouts.reduce((acc, w) => acc + w.calories, 0);

    totalWorkouts.textContent = total;
    totalDuration.textContent = time;
    totalCalories.textContent = cal;
};

const openModal = () => {
    modal.classList.remove('hidden');  
};
const closeModal = () => {
    modal.classList.add('hidden');
};
addBtn.addEventListener('click', openModal);
cancelBtn.addEventListener('click', closeModal);

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const newWorkout = {
        id: Date.now(),
        exercise: form.exercise.value,
        type: form.type.value,
        duration: Number(form.duration.value),
        calories: Number(form.calories.value),
    };

    workouts.push(newWorkout);
    form.reset();
    
    
    renderWorkouts();
    updateSummary();
});

renderWorkouts();
updateSummary();
