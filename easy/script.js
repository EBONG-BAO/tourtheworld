// Testimonials Carousel Logic
document.addEventListener('DOMContentLoaded', () => {
  const testimonials = document.querySelectorAll('.testimonial');
  const prevBtn = document.querySelector('.testimonial-controls .prev');
  const nextBtn = document.querySelector('.testimonial-controls .next');
  let currentIdx = 0;

  function showTestimonial(idx) {
    testimonials.forEach((t, i) => t.classList.toggle('active', i === idx));
  }
  prevBtn.addEventListener('click', () => {
    currentIdx = (currentIdx === 0) ? testimonials.length - 1 : currentIdx - 1;
    showTestimonial(currentIdx);
  });
  nextBtn.addEventListener('click', () => {
    currentIdx = (currentIdx === testimonials.length - 1) ? 0 : currentIdx + 1;
    showTestimonial(currentIdx);
  });
  showTestimonial(currentIdx);

  // Newsletter Form Logic
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for subscribing! You will get exclusive deals soon.');
    newsletterForm.reset();
  });
});

// Destination Filters Logic
document.addEventListener('DOMContentLoaded', () => {
  // Testimonials Carousel Logic (existing)
  const testimonials = document.querySelectorAll('.testimonial');
  const prevBtn = document.querySelector('.testimonial-controls .prev');
  const nextBtn = document.querySelector('.testimonial-controls .next');
  let currentIdx = 0;

  function showTestimonial(idx) {
    if (!testimonials.length) return;
    testimonials.forEach((t, i) => t.classList.toggle('active', i === idx));
  }
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentIdx = (currentIdx === 0) ? testimonials.length - 1 : currentIdx - 1;
      showTestimonial(currentIdx);
    });
    nextBtn.addEventListener('click', () => {
      currentIdx = (currentIdx === testimonials.length - 1) ? 0 : currentIdx + 1;
      showTestimonial(currentIdx);
    });
    showTestimonial(currentIdx);
  }

  // Newsletter Form Logic (existing)
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for subscribing! You will get exclusive deals soon.');
      newsletterForm.reset();
    });
  }

  // Destination Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destinationCards = document.querySelectorAll('.destination-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      destinationCards.forEach(card => {
        if (filter === 'all') {
          card.style.display = '';
        } else {
          const types = card.getAttribute('data-type').split(',');
          card.style.display = types.map(t => t.trim()).includes(filter) ? '' : 'none';
        }
      });
    });
  });
});