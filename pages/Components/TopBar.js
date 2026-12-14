function TopBar(){
  return (`
    <section class="top-bar">
      <button id='openning-setting'><i class="fa-solid fa-gear"></i></button>
      <button id='openning-profile'><i class="fa-solid fa-circle-user"></i></button>
      <button id='openning-add-task'><i class="fa-solid fa-circle-plus"></i></button>
      <div id='date-now-show'></div>
      
    </section>
  `);
}
export default TopBar;