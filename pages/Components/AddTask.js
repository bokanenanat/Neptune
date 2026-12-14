function AddTask(newTask) {
  return `
    <section class='section-add-task' id='section-add-task'>
      <input id='import-name-task' type='text' placeholder='task name ...'>
      <input id='import-self-task' type='text' placeholder='task ...'>
      <section>
        <input id='import-date-task' type='number' placeholder='hour ...'>
        <input id='import-date-task-day' type='number' placeholder='day ...'>
      </section>
      <select name="city" id="import-type-task">
        <option value="" id="count-placeholder">kind of activity...</option>
<option value="athletic">Athletic⚽️</option>
<option value="study">Study📚</option>
<option value="school">school👩‍🎓</option>
<option value="work">work👨‍💼</option>
<option value="artistic">artistic🎭</option>
<option value="entertainment">entertainment🎮</option>
<option value="cooking">cooking🍳</option>
<option value="finance">finance💰</option>
<option value="health">health🏥</option>
<option value="travel">travel✈️</option>
<option value="shopping">shopping🛒</option>
<option value="chores">chores🧹</option>
<option value="social">social👥</option>
<option value="religious">religious🕌</option>
<option value="digital">digital💻</option>
      </select>
      <button class="confirm-creat-task" id='confirm-creat-task'>creat</button>
    </section>
  `;
}
export default AddTask;
