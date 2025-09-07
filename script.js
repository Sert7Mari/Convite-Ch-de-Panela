
const form = document.getElementById('rsvpForm');
  const submitBtn = document.getElementById('submitBtn');
  const successMessage = document.getElementById('successMessage');
  const nomeInput = form.nome;
  const convidadosInput = form.convidados;
  const presencaSelect = form.presenca;
  function validateForm() {
    let valid = true;
    if (!nomeInput.value.trim()) {
      valid = false;
      nomeInput.nextElementSibling.style.display = 'block';
    } else {
      nomeInput.nextElementSibling.style.display = 'none';
    }
    const convidadosVal = parseInt(convidadosInput.value, 10);
    if (!convidadosInput.value || convidadosVal < 1 || convidadosVal > 10) {
      valid = false;
      convidadosInput.nextElementSibling.style.display = 'block';
    } else {
      convidadosInput.nextElementSibling.style.display = 'none';
    }
    if (!presencaSelect.value) {
      valid = false;
      presencaSelect.nextElementSibling.style.display = 'block';
    } else {
      presencaSelect.nextElementSibling.style.display = 'none';
    }
    submitBtn.disabled = !valid;
  }
  form.addEventListener('input', validateForm);
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    form.style.display = 'none';
    successMessage.style.display = 'block';
  });
          // Smooth scroll to sections
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // RSVP Form Submission (Simple alert for demo)
        document.getElementById('rsvpForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigado por confirmar sua presença!');
        });

        // Bolinhas interactive (optional tooltip or effect)
        document.querySelectorAll('.bolinha').forEach(bolinha => {
            bolinha.addEventListener('click', function() {
                alert(this.title);
            });
        });
// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth',
    });
  });
  });