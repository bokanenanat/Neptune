function Profile() {
  return (`
    <section class='section-profile' id='section-profile'>
      <section class='user-info'>
        <div id='user-avatar'></div>
        <h1 id='user-name'></h1>
      </section>
      <section class='change-info'>
        <button id='choose-avatar'><i class="fa-solid fa-image"></i></button>
        <input type="file" id="avatar-file" accept="image/*" hidden>
        <input id='enter-name' type='text' placeholder='your name ...'>
        <button id='confirm-name'><i class="fa-solid fa-check"></i></button>
      </section>
      <section class='user-data'>
        <div><i class="fa-solid fa-heart red"></i></div>
        <div><i class="fa-solid fa-thumbs-up green"></i></div>
        <div><i class="fa-solid fa-comment blue"></i></div>
        <div><i class='fa-solid fa-eye white'></i></div>
        <div><i class="fa-solid fa-thumbs-down red"></i></div>
        <div><i class="fa-solid fa-share-nodes white"></i></div>
      </section>
    </section>
  `);
}
export default Profile;