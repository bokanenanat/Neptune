function Error(message) {
  return `
    <div class="error-box" id='error-box'>
      <i class="fa-solid fa-triangle-exclamation"></i>
      <span>${message}</span>
    </div>
  `;
}
export default Error;