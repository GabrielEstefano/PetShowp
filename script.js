'use strict';

(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const toggle    = document.getElementById('navToggle');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  toggle.addEventListener('click', function () {
    navbar.classList.toggle('open');
    toggle.textContent = navbar.classList.contains('open') ? '✕' : '☰';
  });

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      navbar.classList.remove('open');
      toggle.textContent = '☰';
    });
  });
})();


(function initScrollAnimations() {
 
  const targets = document.querySelectorAll(
    '.service-card, .stat-card, .dep-card, .sobre-text, .contato-info, .contato-form-wrap, .info-item'
  );

  targets.forEach(function (el) {
    el.classList.add('fade-in');
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {

        const siblings = Array.from(entry.target.parentElement.children);
        const index    = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (index * 80) + 'ms';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (el) { observer.observe(el); });
})();


(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800; // ms
    const step     = 16;   // ~60fps
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString('pt-BR');
    }, step);
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (el) { observer.observe(el); });
})();


/* ──────────────────────────────────────────────────────────────────────
   4. FORM VALIDATION — validação do formulário de contato
   ────────────────────────────────────────────────────────────────────── */
(function initForm() {
  const form       = document.getElementById('contatoForm');
  const submitBtn  = document.getElementById('submitBtn');
  const successBox = document.getElementById('formSuccess');

  if (!form) return;

  /* Campos e suas regras */
  const fields = [
    {
      id      : 'nome',
      errorId : 'erro-nome',
      label   : 'Nome completo',
      validate: function (v) {
        if (!v) return 'O nome é obrigatório.';
        if (v.trim().length < 3) return 'Informe um nome com ao menos 3 caracteres.';
        return null;
      }
    },
    {
      id      : 'pet',
      errorId : 'erro-pet',
      label   : 'Nome do pet',
      validate: function (v) {
        if (!v) return 'O nome do pet é obrigatório.';
        return null;
      }
    },
    {
      id      : 'email',
      errorId : 'erro-email',
      label   : 'E-mail',
      validate: function (v) {
        if (!v) return 'O e-mail é obrigatório.';
        // Expressão regular de validação de e-mail
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(v)) return 'Informe um e-mail válido (ex: nome@email.com).';
        return null;
      }
    },
    {
      id      : 'servico',
      errorId : 'erro-servico',
      label   : 'Serviço',
      validate: function (v) {
        if (!v) return 'Selecione um serviço.';
        return null;
      }
    },
    {
      id      : 'mensagem',
      errorId : 'erro-mensagem',
      label   : 'Mensagem',
      validate: function (v) {
        if (!v) return 'A mensagem é obrigatória.';
        if (v.trim().length < 10) return 'A mensagem deve ter ao menos 10 caracteres.';
        return null;
      }
    }
  ];

  /* Exibe ou limpa o erro de um campo */
  function setError(field, message) {
    const input = document.getElementById(field.id);
    const errorEl = document.getElementById(field.errorId);
    if (message) {
      input.classList.add('error');
      errorEl.textContent = message;
    } else {
      input.classList.remove('error');
      errorEl.textContent = '';
    }
  }

  /* Valida um campo individual ao perder o foco */
  fields.forEach(function (field) {
    const input = document.getElementById(field.id);
    if (!input) return;

    input.addEventListener('blur', function () {
      const error = field.validate(input.value.trim());
      setError(field, error);
    });

    // Remove erro ao começar a digitar
    input.addEventListener('input', function () {
      if (input.classList.contains('error')) {
        setError(field, null);
      }
    });
  });

  /* Valida todos os campos e retorna se o formulário é válido */
  function validateAll() {
    let isValid = true;
    fields.forEach(function (field) {
      const input = document.getElementById(field.id);
      const error = field.validate(input ? input.value.trim() : '');
      setError(field, error);
      if (error) isValid = false;
    });
    return isValid;
  }

  /* Submit */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateAll()) {
      // Foca no primeiro campo com erro
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    // Simula envio (loading)
    submitBtn.disabled     = true;
    submitBtn.textContent  = 'Enviando…';

    setTimeout(function () {
      // Sucesso simulado
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        el.value = '';
        el.classList.remove('error');
      });
      fields.forEach(function (f) { setError(f, null); });

      submitBtn.style.display = 'none';
      successBox.classList.add('visible');

      // Reseta após 6 segundos
      setTimeout(function () {
        submitBtn.style.display = '';
        submitBtn.disabled      = false;
        submitBtn.textContent   = 'Enviar mensagem 🐾';
        successBox.classList.remove('visible');
      }, 6000);

    }, 1200);
  });
})();
