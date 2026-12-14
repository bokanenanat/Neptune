//Header.js
function Header(title,description) {
    return `
    
      <div class="header">
        <section class='name-project'>
          <h1>✦ ${title} ✦</h1>
        </section>
        <section class='section-gear'>
            <i class='fa-solid fa-gear gear-icon'></i>
            <i class='fa-solid fa-gear gear-icon' style='animation:gear-B 9s infinite cubic-bezier(0.25, 1, 0.5, 1)'></i>
        </section>
        <section class='section-solar'>
          <div class="solar-system">
        <a class="sun" href='pages/home.html'>login</a>
        <div class="orbit orbit-1"><div class="planet"></div></div>
        <div class="orbit orbit-2"><div class="planet"></div></div>
        <div class="orbit orbit-3"><div class="planet"></div></div>
        <div class="orbit orbit-4"><div class="planet"></div></div>
        <div class="orbit orbit-5"><div class="planet"></div></div>
        <div class="orbit orbit-6"><div class="planet"></div></div>
          </div>
        </section>
    </div>
    `;
}
export default Header;