document.addEventListener('DOMContentLoaded', function () {

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm){
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const alertDiv = document.getElementById('newsletterAlert');

      if (!emailInput.value || !/^\S+@\S+\.\S+$/.test(emailInput.value)) {
        alertDiv.innerHTML = '<div class="alert alert-danger">Please enter a valid email.</div>';
        return;
      }

      alertDiv.innerHTML = '<div class="alert alert-success">Thanks! You are subscribed.</div>';
      emailInput.value = '';
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm){
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let valid = true;

      if (!name.value || name.value.trim().length < 2) {
        name.classList.add('is-invalid');
        valid = false;
      } else {
        name.classList.remove('is-invalid');
        name.classList.add('is-valid');
      }

      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!email.value || !emailRegex.test(email.value)) {
        email.classList.add('is-invalid');
        valid = false;
      } else {
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
      }

      if (!message.value || message.value.trim().length < 10) {
        message.classList.add('is-invalid');
        valid = false;
      } else {
        message.classList.remove('is-invalid');
        message.classList.add('is-valid');
      }

      const resultDiv = document.getElementById('formResult');
      if (!valid) {
        resultDiv.innerHTML = '<div class="alert alert-danger">Please fix the errors in the form.</div>';
        return;
      }

      resultDiv.innerHTML = '<div class="alert alert-success">Message sent. Thank you!</div>';
      contactForm.reset();
      [name, email, message].forEach(el => { el.classList.remove('is-valid'); });
    });
  }

  $(document).on('click', '.gallery-item img', function () {
    const src = $(this).data('src') || $(this).attr('src');
    const caption = $(this).data('caption') || '';
    $('#modalImage').attr('src', src);
    $('#modalCaption').text(caption);
  });

  $(document).ready(function () {
    $('main').css('display', 'none').fadeIn(600);
  });

});